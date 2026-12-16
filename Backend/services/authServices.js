import User from "../model/userModel.js";
import generateToken from "../utils/generateToken.js";
import { validateSignupInput } from "../utils/validateSignup.js";

const createAuthError = (message, statusCode, code) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  return error;
};

const invalidCredentialsError = () =>
  createAuthError("Invalid email or password.", 401, "INVALID_CREDENTIALS");

export const registerUser = async (input) => {
  const { name, email, password } = validateSignupInput(input);

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw createAuthError(
      "User with this email already exists.",
      409,
      "EMAIL_ALREADY_REGISTERED",
    );
  }

  let user;

  try {
    user = await User.create({
      name,
      email,
      password,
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
