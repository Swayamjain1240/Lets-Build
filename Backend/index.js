
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import dns from "dns";
import cors from "cors";

import authRoute from "./routes/authRoute.js";
import userRoute from "./routes/userRoute.js";
import projectRoute from "./routes/projectRoute.js";
import recruitmentRoute from "./routes/recruitmentRoute.js";
import teamRouter from "./routes/teamRouter.js";
import requestRouter from "./routes/requestRoute.js";
import recommendationRouter from "./routes/recommendationRouter.js";
import notificationRoutes from "./routes/notificationRoute.js";
import reportRoutes from "./routes/reportRoute.js";
import communicationRoutes from "./routes/communicationRoute.js";

import connectDB from "./config/db.js";
import { initSocket } from "./sockets/socket.js";
import { verifySmtpConnection } from "./services/emailService.js";

dotenv.config();

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const PORT = process.env.PORT || 5000;

const trustProxyHops = Number(
  process.env.TRUST_PROXY_HOPS || 0
);

if (
  !Number.isInteger(trustProxyHops) ||
  trustProxyHops < 0
) {
  throw new Error("Invalid TRUST_PROXY_HOPS configuration.");
}

app.set("trust proxy", trustProxyHops);

app.use(express.json());
app.use(cookieParser());

const CLIENT_URL =
  process.env.CLIENT_URL ||
  "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  }),
);

app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/projects", projectRoute);
app.use("/api/recruitments", recruitmentRoute);
app.use("/api/requests", requestRouter);
app.use("/api/team", teamRouter);
app.use("/api/recommendations", recommendationRouter);
app.use("/api/notifications", notificationRoutes);
app.use("/api/communication", communicationRoutes);
app.use("/api/reports", reportRoutes);

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode =
    Number.isInteger(err.statusCode) &&
    err.statusCode >= 400 &&
    err.statusCode <= 599
      ? err.statusCode
      : 500;

  const response = {
    success: false,
    message:
      statusCode >= 500
        ? "Internal server error."
        : err.message || "Request failed.",
  };

  if (typeof err.code === "string") {
    response.code = err.code;
  }

  return res.status(statusCode).json(response);
});

const checkSmtpConnection = async () => {
  try {
    await verifySmtpConnection();

    console.info(
      "[SMTP] Connection and authentication verified."
    );
  } catch (error) {
    console.error(
      "[SMTP] Connection check failed:",
      {
        code: error?.code || "UNKNOWN",
        command: error?.command || null,
        responseCode:
          Number.isInteger(error?.responseCode)
            ? error.responseCode
            : null,
        message:
          typeof error?.message === "string"
            ? error.message.slice(0, 400)
            : "Unknown SMTP connection error",
      }
    );
  }
};

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
  });

  initSocket(server);

  void checkSmtpConnection();
};

startServer().catch((error) => {
  console.error(
    "Server startup failed:",
    error.message
  );

  process.exit(1);
});
