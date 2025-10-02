const { Schema, model, Types } = require("mongoose");

const CriterionSchema = new Schema({
    name: { type: String, required: true },
    maxMarks: { type: Number, required: true }
});

const TieBreakerSchema = new Schema({
    type: { type: String, enum: ["Memorial Scores", "Researcher Test"], required: true },
    scores: [
        {
            teamCode: String,
            score: Number
        }
    ]
});

const TeamSchema = new Schema({
    code: { type: String, required: true },
    speaker1Name: { type: String },
    speaker1Gender: { type: String, enum: ["Male", "Female"] },
    speaker2Name: { type: String },
    speaker2Gender: { type: String, enum: ["Male", "Female"] }
});

const CompetitionSchema = new Schema({
    owner: { type: Types.ObjectId, ref: "Admin", required: true },
    name: { type: String, required: true },
    collegeName: String,
    startDate: Date,
    endDate: Date,
    numberOfTeams: { type: Number, required: true },
    numberOfCourtRooms: { type: Number, default: 1 },
    teamPrefix: { type: String, default: "T" },
    teamCodes: [String], // keep this for reference
    teams: [TeamSchema], // NEW
    rounds: [String],
    scoringRubric: [CriterionSchema],
    tieBreakers: [TieBreakerSchema],
    totalMarks: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});
module.exports = model("Competition", CompetitionSchema);
