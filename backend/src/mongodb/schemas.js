import mongoose from 'mongoose';

// =============== GENERAL ===============
// Schema for profile pictures or splash images for a trip
const imageSchema = new mongoose.Schema({
	max_width: Number,
	max_height: Number,
	picture: { type: String, required: true, default: "0" }, // TODO: add default string for default image - not sure how we're encoding them
});

// =============== USERS ===============
// Mongoose schema for a single user
const userSchema = new mongoose.Schema({
	name: { type: String, required: true },
	username: { type: String, required: true, unique: true, immutable: true }, // Username is effectively another _id field
	image: imageSchema, 
	description: String,
	links: [userLinksSchema],
	interests: [String],
	settings: userSettingsSchema,
	trips: { type: [UUID], required: true, default: [] }, // Adding a list of trips UUIDs here, so that we can precompute some of the responses
});

// Schema for the social media links for a user
const userLinksSchema = new mongoose.Schema({
	_id: false, // Disabling the creation of ObjectIds for userLinksSchema subdocuments
	type: { type: String, required: true },
	url: { type: String, required: true },
});

// Schema for user settings
const userSettingsSchema = new mongoose.Schema({
	_id: false,
	accountLimitedDeals: { type: Boolean, required: true, default: false },
	accountNewsletterNotifications: { type: Boolean, required: true, default: false },
});

// =============== TRIPS ===============
// Schema for an individual trip, which can be shared with friends
const tripSchema = new mongoose.Schema({
	_id: UUID, // Overwriting the default _id field with a custom UUID
	name: { type: String, required: true },
	desc: { type: String, required: true },
	destinations: [destSchema],
	budget: { type: budgetSchema, required: true },
	expenditures: [expenditureSchema],
	date: dateSchema,
	todo: [String],
	notes: String,
	image: imageSchema,
	url: { type: String, required: true },
	owner: { type: String, required: true },
	members: { type: [String], required: true },
	private: { type: Boolean, required: true, default: true },
});

// Schema for a destination that users intend to visit (distinct from "destinationSchema" below, which refers to a formalized destination in the Trek database)
const destSchema = new mongoose.Schema({
	name: { type: String, required: true },
	desc: String,
});

// Schema for a trip's budget
const budgetSchema = new mongoose.Schema({
	_id: false,
	low: { type: Number, required: true },
	high: { type: Number, required: true },
});

// Schema for a single expenditure on a trip, comprising part of the budget
const expenditureSchema = new mongoose.Schema({
	expenditure: { type: String, required: true },
	cost: { type: Number, required: true },
});

// Schema for the "date" field of a trip
const dateSchema = new mongoose.Schema({
	_id: false,
	start: { type: Date, required: true },
	end: { type: Date, required: true },
});

// =============== DESTINATIONS ===============
// Schema for a formal destination in the Trek database - one that has been visited often
const destinationSchema = new mongoose.Schema({
	name: { type: String, required: true },
	image: String,
	desc: String,
	url: String, // TODO: is this field redundant?
});

const userModel = mongoose.model("User", userSchema);
const tripModel = mongoose.model("Trip", tripSchema);
const destinationModel = mongoose.model("Destination", destinationSchema);

module.exports = { userModel, tripModel, destinationModel };
