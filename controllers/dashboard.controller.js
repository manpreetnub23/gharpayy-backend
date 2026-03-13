import Lead from "../models/lead.model.js";
import Visit from "../models/visit.model.js";

export const getDashboardStats = async (req, res) => {
	try {
		const totalLeads = await Lead.countDocuments();

		const visitsScheduled = await Visit.countDocuments();

		const bookingsClosed = await Lead.countDocuments({
			status: "Booked",
		});

		const today = new Date();
		today.setHours(0, 0, 0, 0);

		const newToday = await Lead.countDocuments({
			createdAt: { $gte: today },
		});

		const conversionRate =
			totalLeads === 0 ? 0 : ((bookingsClosed / totalLeads) * 100).toFixed(1);

		const pipelineDistribution = await Lead.aggregate([
			{
				$group: {
					_id: "$status",
					count: { $sum: 1 },
				},
			},
		]);

		res.json({
			success: true,
			data: {
				totalLeads,
				visitsScheduled,
				bookingsClosed,
				newToday,
				conversionRate,
				pipelineDistribution,
			},
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
