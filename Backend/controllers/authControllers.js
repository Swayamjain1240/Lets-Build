import * as authService from "../services/authServices.js";

export const signup = async (req, res, next) => {
  try {
    const data = await authService.registerUser(req.body ?? {});

    return res.status(201).json({
      success: true,
      message: "Registration created. Please verify your email address.",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body ?? {};

    const data = await authService.verifyEmailToken(token);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const resendVerification = async (req, res, next) => {
  try {
    const { email } = req.body ?? {};

    const data = await authService.resendVerificationEmail(email);

    return res.status(200).json({
      success: true,
      message:
        "If a pending registration exists for this email, verification instructions will be sent.",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const data = await authService.authenticateUser(req.body ?? {});

    return res.status(200).json({
      success: true,
      message: "Logged in successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Logged out successfully.",
    });
  } catch (error) {
    next(error);
  }
};
