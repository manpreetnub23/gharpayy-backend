import mongoose from "mongoose";

const visitSchema = new mongoose.Schema(
	{
		lead: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Lead",
			required: true,
		},

		propertyName: {
			type: String,
			required: true,
		},

		visitDate: Date,

		visitTime: String,

		outcome: {
			type: String,
		},
	},
	{ timestamps: true },
);

const Visit = mongoose.model("Visit", visitSchema);

export default Visit;
