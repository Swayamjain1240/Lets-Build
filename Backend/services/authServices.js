import validator from "validator";

import User from "../model/userModel.js";
import generateToken from "../utils/generateToken.js";
import { validateSignupInput } from "../utils/validateSignup.js";
import {
  generateEmailVerificationToken,
  hashEmailVerificationToken,
} from "../utils/emailVerificationToken.js";
import { sendVerificationEmail } from "./emailService.js";

const createAuthError = (message, statusCode, code) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  return error;
};

const invalidCredentialsError = () =>
  createAuthError("Invalid email or password.", 401, "INVALID_CREDENTIALS");

const getMailErrorDetails = (error) => ({
  code: typeof error?.code === "string" ? error.code : "UNKNOWN",
  command: typeof error?.command === "string" ? error.command : null,
  responseCode: Number.isInteger(error?.responseCode)
    ? error.responseCode
    : null,
  message:
    typeof error?.message === "string"
      ? error.message.slice(0, 400)
      : "Unknown email transport error",
});

const sendVerification = async ({ user, token, tokenHash }) => {
  try {
    await sendVerificationEmail({
      to: user.email,
      name: user.name,
      token,
    });
  } catch (error) {
    console.error(
      "[SMTP] Verification email delivery failed:",
      getMailErrorDetails(error),
    );

    try {
      await User.updateOne(
        {
          _id: user._id,
          emailVerificationTokenHash: tokenHash,
        },
        {
          $unset: {
            emailVerificationTokenHash: 1,
            emailVerificationExpiresAt: 1,
            emailVerificationSentAt: 1,
          },
        },
      );
    } catch (cleanupError) {
      console.error(
        "[EMAIL] Failed to reset pending verification state:",
        getMailErrorDetails(cleanupError),
      );
    }

    throw createAuthError(
      "Your registration is saved, but we could not send the verification email. Please try resending it.",
      503,
      "VERIFICATION_EMAIL_DELIVERY_FAILED",
    );
  }
};

export const registerUser = async (input) => {
  const { name, email, password } = validateSignupInput(input);

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    if (existingUser.isEmailVerified === false) {
      throw createAuthError(
        "An account is already awaiting email verification. Please resend the verification email.",
        409,
        "EMAIL_VERIFICATION_PENDING",
      );
    }

    throw createAuthError(
      "User with this email already exists.",
      409,
      "EMAIL_ALREADY_REGISTERED",
    );
  }

  const { token, tokenHash, expiresAt } = generateEmailVerificationToken();

  let user;

  try {
    user = await User.create({
      name,
      email,
      password,
      isEmailVerified: false,
      emailVerificationTokenHash: tokenHash,
      emailVerificationExpiresAt: expiresAt,
      emailVerificationSentAt: new Date(),
    });
  } catch (error) {
    if (error.code === 11000) {
      throw createAuthError(
        "User with this email already exists.",
        409,
        "EMAIL_ALREADY_REGISTERED",
      );
    }

    throw error;
  }

  await sendVerification({
    user,
    token,
    tokenHash,
  });

  return {
    email: user.email,
    verificationRequired: true,
  };
};

export const verifyEmailToken = async (rawToken) => {
  const tokenHash = hashEmailVerificationToken(rawToken);

  if (!tokenHash) {
    throw createAuthError(
      "Invalid or expired verification link.",
      400,
      "INVALID_VERIFICATION_TOKEN",
    );
  }

  const user = await User.findOneAndUpdate(
    {
      isEmailVerified: false,
      emailVerificationTokenHash: tokenHash,
      emailVerificationExpiresAt: {
        $gt: new Date(),
      },
    },
    {
      $set: {
        isEmailVerified: true,
      },
      $unset: {
        emailVerificationTokenHash: 1,
        emailVerificationExpiresAt: 1,
        emailVerificationSentAt: 1,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!user) {
    throw createAuthError(
      "This verification link is invalid, expired or already used.",
      400,
      "INVALID_VERIFICATION_TOKEN",
    );
  }

  const token = generateToken(user._id);

  const safeUser = await User.findById(user._id).populate(
    "skills",
    "name displayName",
  );

  return {
    user: safeUser,
    token,
  };
};

export const resendVerificationEmail = async (email) => {
  if (
    typeof email !== "string" ||
    !validator.isEmail(email.trim().toLowerCase(), {
      allow_display_name: false,
      allow_utf8_local_part: true,
      require_tld: true,
      allow_ip_domain: false,
      allow_underscores: false,
    })
  ) {
    throw createAuthError(
      "Please provide a valid email address.",
      400,
      "INVALID_EMAIL",
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const pendingUser = await User.findOne({
    email: normalizedEmail,
    isEmailVerified: false,
  }).select("name email");

  if (!pendingUser) {
    return {
      accepted: true,
    };
  }

  const now = new Date();
  const cooldownThreshold = new Date(now.getTime() - 60 * 1000);

  const { token, tokenHash, expiresAt } = generateEmailVerificationToken();

  const updatedUser = await User.findOneAndUpdate(
    {
      _id: pendingUser._id,
      isEmailVerified: false,
      $or: [
        {
          emailVerificationSentAt: {
            $exists: false,
          },
        },
        {
          emailVerificationSentAt: {
            $lte: cooldownThreshold,
          },
        },
      ],
    },
    {
      $set: {
        emailVerificationTokenHash: tokenHash,
        emailVerificationExpiresAt: expiresAt,
        emailVerificationSentAt: now,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updatedUser) {
    return {
      accepted: true,
    };
  }

  await sendVerification({
    user: updatedUser,
    token,
    tokenHash,
  });

  return {
    accepted: true,
  };
};

export const authenticateUser = async ({ email, password }) => {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw invalidCredentialsError();
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!user) {
    throw invalidCredentialsError();
  }

  const passwordMatches = await user.matchPassword(password);

  if (!passwordMatches) {
    throw invalidCredentialsError();
  }

  if (user.isEmailVerified === false) {
    throw createAuthError(
      "Please verify your email address before logging in.",
      403,
      "EMAIL_NOT_VERIFIED",
    );
  }

  const token = generateToken(user._id);

  const safeUser = await User.findById(user._id).populate(
    "skills",
    "name displayName",
  );

  return {
    user: safeUser,
    token,
  };
};
