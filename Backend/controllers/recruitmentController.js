import * as recruitmentService from "../services/recruitmentService.js";

export const createRecruitment = async (req, res, next) => {
  try {
    const { projectId, project, title, publicSummary } = req.body;

    if (!(projectId || project) || !title || !publicSummary) {
      const error = new Error(
        "Please provide project, title, and publicSummary",
      );

      error.statusCode = 400;
      throw error;
    }

    const recruitment = await recruitmentService.createRecruitmentPost(
      req.user._id,
      req.body,
    );

    res.status(201).json({
      success: true,
      message: "Recruitment post created successfully",
      data: recruitment,
    });
  } catch (error) {
    next(error);
  }
};

export const getRecruitments = async (req, res, next) => {
  try {
    const recruitments = await recruitmentService.getPublicRecruitments(
      req.query,
    );

    res.status(200).json({
      success: true,
      count: recruitments.length,
      data: recruitments,
    });
  } catch (error) {
    next(error);
  }
};

export const getRecruitmentDetails = async (req, res, next) => {
  try {
    const recruitment = await recruitmentService.getRecruitmentById(
      req.params.id,
      req.user._id,
    );

    res.status(200).json({
      success: true,
      data: recruitment,
    });
  } catch (error) {
    next(error);
  }
};

export const updateRecruitment = async (req, res, next) => {
  try {
    const recruitment = await recruitmentService.updateRecruitmentPost(
      req.params.id,
      req.user._id,
      req.body,
    );

    res.status(200).json({
      success: true,
      message: "Recruitment updated successfully",
      data: recruitment,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteRecruitment = async (req, res, next) => {
  try {
    await recruitmentService.deleteRecruitmentPost(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Recruitment deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
