import mongoose from "mongoose";

import Recruitment from "../model/recruitmentModel.js";
import Project from "../model/projectModel.js";

import { normalizeAndGetSkillIds } from "../utils/normalizeSkill.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getId = (value) => {
  if (!value) return "";

  const actualValue = value.user || value;

  return String(actualValue._id || actualValue.id || actualValue);
};

const validateObjectId = (id, label = "ID") => {
  if (!mongoose.isValidObjectId(id)) {
    throw createError(`Invalid ${label}`, 400);
  }
};

const getRecruitmentSkills = async (skills) => {
  if (typeof skills === "string") {
    skills = skills.split(",");
  }

  if (!Array.isArray(skills)) {
    throw createError(
      "Required skills must be an array or comma-separated string.",
      400,
    );
  }

  const cleanSkills = skills
    .filter((skill) => typeof skill === "string")
    .map((skill) => skill.trim())
    .filter(Boolean);

  return normalizeAndGetSkillIds(cleanSkills);
};

const populateRecruitment = (query) => {
  return query
    .populate({
      path: "project",
      select: "title status owner",
      populate: {
        path: "owner",
        select: "name profilePicture",
      },
    })
    .populate("requiredSkills", "name displayName");
};

const findOwnedProject = async (projectId, userId) => {
  validateObjectId(projectId, "project ID");

  const project = await Project.findById(projectId);

  if (!project) {
    throw createError("Project not found", 404);
  }

  if (getId(project.owner) !== getId(userId)) {
    throw createError(
      "Only project owners can manage recruitment listings.",
      403,
    );
  }

  return project;
};

const findOwnedRecruitment = async (recruitmentId, userId) => {
  validateObjectId(recruitmentId, "recruitment ID");

  const recruitment = await Recruitment.findById(recruitmentId);

  if (!recruitment) {
    throw createError("Recruitment not found", 404);
  }

  const project = await Project.findById(recruitment.project);

  if (!project) {
    throw createError(
      "The project associated with this recruitment no longer exists.",
      404,
    );
  }

  if (getId(project.owner) !== getId(userId)) {
    throw createError(
      "Only the project owner can manage this recruitment.",
      403,
    );
  }

  return { recruitment, project };
};

export const createRecruitmentPost = async (userId, postData) => {
  const {
    projectId,
    project: projectField,
    title,
    publicSummary,
    requiredSkills,
    isOpen,
  } = postData;

  const selectedProjectId = projectId || projectField;

  const selectedProject = await findOwnedProject(selectedProjectId, userId);

  const cleanTitle = typeof title === "string" ? title.trim() : "";

  const cleanSummary =
    typeof publicSummary === "string" ? publicSummary.trim() : "";

  if (!cleanTitle) {
    throw createError("Recruitment title is required.", 400);
  }

  if (cleanTitle.length > 120) {
    throw createError("Recruitment title cannot exceed 120 characters.", 400);
  }

  if (!cleanSummary) {
    throw createError("Public summary is required.", 400);
  }

  if (cleanSummary.length > 300) {
    throw createError("Public summary cannot exceed 300 characters.", 400);
  }

  // Keep the previous project-skill behavior for older clients
  // that do not send a requiredSkills field.
  const normalizedSkills =
    requiredSkills === undefined
      ? selectedProject.requiredSkills
      : await getRecruitmentSkills(requiredSkills);

  const recruitment = await Recruitment.create({
    project: selectedProject._id,
    title: cleanTitle,
    publicSummary: cleanSummary,
    requiredSkills: normalizedSkills,
    isOpen: typeof isOpen === "boolean" ? isOpen : true,
  });

  return populateRecruitment(Recruitment.findById(recruitment._id));
};

export const getPublicRecruitments = async (query = {}) => {
  const filter = {
    isOpen: true,
  };

  return populateRecruitment(Recruitment.find(filter)).sort({
    createdAt: -1,
  });
};

export const getRecruitmentById = async (recruitmentId, userId) => {
  validateObjectId(recruitmentId, "recruitment ID");

  const recruitment = await populateRecruitment(
    Recruitment.findById(recruitmentId),
  );

  if (!recruitment) {
    throw createError("Recruitment not found", 404);
  }

  const isOwner = getId(recruitment.project?.owner) === getId(userId);

  // Closed opportunities are visible only to their owner.
  if (!recruitment.isOpen && !isOwner) {
    throw createError("Recruitment not found", 404);
  }

  return recruitment;
};

export const updateRecruitmentPost = async (
  recruitmentId,
  userId,
  updateData,
) => {
  const { recruitment, project: currentProject } = await findOwnedRecruitment(
    recruitmentId,
    userId,
  );

  const {
    projectId,
    project: projectField,
    title,
    publicSummary,
    requiredSkills,
    isOpen,
  } = updateData;

  const selectedProjectId = projectId || projectField;

  // A recruitment can only be moved to another project
  // owned by the same authenticated user.
  if (
    selectedProjectId &&
    getId(selectedProjectId) !== getId(currentProject._id)
  ) {
    const selectedProject = await findOwnedProject(selectedProjectId, userId);

    recruitment.project = selectedProject._id;
  }

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      throw createError("Recruitment title is required.", 400);
    }

    const cleanTitle = title.trim();

    if (cleanTitle.length > 120) {
      throw createError("Recruitment title cannot exceed 120 characters.", 400);
    }

    recruitment.title = cleanTitle;
  }

  if (publicSummary !== undefined) {
    if (typeof publicSummary !== "string" || !publicSummary.trim()) {
      throw createError("Public summary is required.", 400);
    }

    const cleanSummary = publicSummary.trim();

    if (cleanSummary.length > 300) {
      throw createError("Public summary cannot exceed 300 characters.", 400);
    }

    recruitment.publicSummary = cleanSummary;
  }

  if (requiredSkills !== undefined) {
    recruitment.requiredSkills = await getRecruitmentSkills(requiredSkills);
  }

  if (isOpen !== undefined) {
    if (typeof isOpen !== "boolean") {
      throw createError("Recruitment status must be a boolean.", 400);
    }

    recruitment.isOpen = isOpen;
  }

  await recruitment.save();

  return populateRecruitment(Recruitment.findById(recruitment._id));
};

export const deleteRecruitmentPost = async (recruitmentId, userId) => {
  const { recruitment } = await findOwnedRecruitment(recruitmentId, userId);

  await Recruitment.findByIdAndDelete(recruitment._id);

  return true;
};
