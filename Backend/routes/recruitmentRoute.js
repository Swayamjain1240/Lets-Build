import express from "express";

import {
  createRecruitment,
  getRecruitments,
  getRecruitmentDetails,
  updateRecruitment,
  deleteRecruitment,
} from "../controllers/recruitmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getRecruitments);
router.post("/", createRecruitment);

router.get("/:id", getRecruitmentDetails);
router.put("/:id", updateRecruitment);
router.delete("/:id", deleteRecruitment);

export default router;
