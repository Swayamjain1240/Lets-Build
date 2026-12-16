import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User from "../model/userModel.js";
import Conversation from "../model/conversationModel.js";

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin:
        process.env.CLIENT_URL ||
        "https://lets-build-frontend-27j5.onrender.com",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    const token = socket.handshake.auth?.token;

    if (typeof token !== "string" || !token.trim()) {
      const error = new Error("Authentication required");
      error.data = { code: "UNAUTHORIZED" };
      return next(error);
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      const error = new Error("Invalid or expired token");
      error.data = { code: "INVALID_TOKEN" };
      return next(error);
    }

    if (!decoded?.id || !mongoose.isValidObjectId(decoded.id)) {
      const error = new Error("Invalid token payload");
      error.data = { code: "INVALID_TOKEN_PAYLOAD" };
      return next(error);
    }

    try {
      const user = await User.findById(decoded.id).select(
        "_id isEmailVerified",
      );

      if (!user) {
        const error = new Error("User account not found");
        error.data = { code: "USER_NOT_FOUND" };
        return next(error);
      }

      if (user.isEmailVerified === false) {
        const error = new Error(
          "Please verify your email address before connecting.",
        );

        error.data = { code: "EMAIL_NOT_VERIFIED" };
        return next(error);
      }

      socket.userId = user._id.toString();

      return next();
    } catch {
      const error = new Error("Unable to authenticate your connection.");

      error.data = { code: "AUTHENTICATION_SERVICE_UNAVAILABLE" };

      return next(error);
    }
  });

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.userId);

    socket.join(socket.userId);

    socket.on("conversation:join", async (conversationId) => {
      try {
        if (!mongoose.isValidObjectId(conversationId)) {
          return;
        }

        const conversation = await Conversation.findById(conversationId);

        if (!conversation) {
          return;
        }

        const isParticipant = conversation.participants.some(
          (participant) => participant.toString() === socket.userId,
        );

        if (!isParticipant) {
          return;
        }

        const room = `conversation:${conversationId}`;

        socket.join(room);

        console.log(`${socket.userId} joined ${room}`);
      } catch (error) {
        console.error("Socket join error:", error.message);
      }
    });

    socket.on("conversation:leave", (conversationId) => {
      if (!conversationId) {
        return;
      }

      socket.leave(`conversation:${conversationId}`);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.userId);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io has not been initialized!");
  }

  return io;
};

export default {
  initSocket,
  getIO,
};
