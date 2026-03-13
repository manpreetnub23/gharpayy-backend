import express from "express";

import {
	createLead,
	getLeads,
	updateLead,
	updateLeadStatus,
} from "../controllers/lead.controller.js";

const router = express.Router();

router.post("/", createLead);

router.get("/", getLeads);

router.patch("/:id", updateLead);

router.put("/:id/status", updateLeadStatus);

export default router;
