import Visit from "../models/visit.model.js";
import Lead from "../models/lead.model.js";

export const scheduleVisit = async (req, res, next) => {
	try {
		const { lead, propertyName, visitDate, visitTime } = req.body;

		const leadExists = await Lead.findById(lead);
		if (!leadExists) {
			return res
				.status(404)
				.json({ success: false, message: "Lead not found" });
		}

		const visit = await Visit.create({
			lead,
			propertyName,
			visitDate,
			visitTime,
		});

		// ✅ Auto-update lead status to Visit Scheduled
		await Lead.findByIdAndUpdate(lead, { status: "Visit Scheduled" });

		res.status(201).json({ success: true, data: visit });
	} catch (error) {
		next(error);
	}
};
export const getVisits = async (req, res, next) => {
	try {
		const visits = await Visit.find()
			.populate("lead", "name phone")
			.sort({ visitDate: 1 });

		res.status(200).json({
			success: true,
			count: visits.length,
			data: visits,
		});
	} catch (error) {
		next(error);
	}
};

export const updateVisitOutcome = async (req, res, next) => {
	try {
		const visit = await Visit.findByIdAndUpdate(
			req.params.id,
			{ outcome: req.body.outcome },
			{ new: true, runValidators: true },
		);

		if (!visit) {
			return res.status(404).json({
				success: false,
				message: "Visit not found",
			});
		}

		const outcomeToLeadStatus = {
			Visited: "Visit Completed",
			Interested: "Property Suggested",
			"Not Interested": "Lost",
		};

		const newStatus = outcomeToLeadStatus[req.body.outcome];

		if (newStatus && visit.lead) {
			await Lead.findByIdAndUpdate(visit.lead, { status: newStatus });
		}

		res.status(200).json({
			success: true,
			data: visit,
		});
	} catch (error) {
		next(error);
	}
};
