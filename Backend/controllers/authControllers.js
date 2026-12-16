import * as authService from "../services/authServices.js";

export const signup = async (req, res, next) => {
  try {
    const data = await authService.registerUser(req.body ?? {});

    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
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
