import Lead from "../models/lead.model.js";
import { assignLead } from "../utils/leadAssignment.js";

export const createLead = async (req, res, next) => {
	try {
		const assignedAgent = assignLead();
		const lead = await Lead.create({
			...req.body,
			assignedAgent,
		});
		res.status(201).json({
			success: true,
			data: lead,
		});
	} catch (error) {
		next(error);
	}
};

export const getLeads = async (req, res, next) => {
	try {
		const leads = await Lead.find().sort({ createdAt: -1 });

		res.status(200).json({
			success: true,
			count: leads.length,
			data: leads,
		});
	} catch (error) {
		next(error);
	}
};

export const updateLead = async (req, res, next) => {
	try {
		const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});

		if (!lead) {
			return res.status(404).json({
				success: false,
				message: "Lead not found",
			});
		}

		res.status(200).json({
			success: true,
			data: lead,
		});
	} catch (error) {
		next(error);
	}
};

export const getLeadById = async (req, res, next) => {
	try {
		const lead = await Lead.findById(req.params.id);

		if (!lead) {
			return res.status(404).json({
				success: false,
				message: "Lead not found",
			});
		}

		res.status(200).json({
			success: true,
			data: lead,
		});
	} catch (error) {
		next(error);
	}
};
export const updateLeadStatus = async (req, res) => {
	try {
		const { status } = req.body;

		const lead = await Lead.findByIdAndUpdate(
			req.params.id,
			{ status },
			{ new: true },
		);

		res.json({
			success: true,
			data: lead,
		});
	} catch (error) {
		res.status(500).json({ success: false });
	}
};
