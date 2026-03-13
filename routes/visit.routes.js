import express from "express";

import {
	scheduleVisit,
	getVisits,
	updateVisitOutcome,
} from "../controllers/visit.controller.js";

const router = express.Router();

router.post("/", scheduleVisit);

router.get("/", getVisits);

router.patch("/:id", updateVisitOutcome);

export default router;
