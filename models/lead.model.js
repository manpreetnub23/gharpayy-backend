import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},

		phone: {
			type: String,
			required: true,
		},

		gender: {
			type: String,
		},

		occupation: {
			type: String,
		},

		location: {
			type: String,
		},

		moveInDate: {
			type: Date,
		},

		source: {
			type: String,
			default: "Website",
		},

		status: {
			type: String,
			enum: [
				"New Lead",
				"Contacted",
				"Requirement Collected",
				"Property Suggested",
				"Visit Scheduled",
				"Visit Completed",
				"Booked",
				"Lost",
			],
			default: "New Lead",
		},

		assignedAgent: {
			type: String,
		},

		leadScore: {
			type: Number,
			min: 0,
			max: 10,
			default: 0,
		},
	},
	{ timestamps: true },
);

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;
