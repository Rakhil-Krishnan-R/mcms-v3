const Competition = require("../models/Competition");
const { generateTeamCodes } = require("../utils/generateTeamCodes");

async function createCompetition(ownerId, payload) {
    const {
        name,
        collegeName,
        startDate,
        endDate,
        numberOfTeams,
        numberOfCourtRooms = 1,
        teamPrefix = "T",
        rounds = [],
        scoringRubric = []
    } = payload;

    const teamCodes = generateTeamCodes(teamPrefix, Number(numberOfTeams || 0));
    const teams = teamCodes.map((code) => ({ code }));
    const totalMarks = scoringRubric.reduce((acc, c) => acc + Number(c.maxMarks || 0), 0);


    const comp = await Competition.create({
        owner: ownerId,
        name,
        collegeName,
        startDate,
        endDate,
        numberOfTeams,
        numberOfCourtRooms,
        teamPrefix,
        teamCodes,
        teams,
        rounds,
        scoringRubric,
        totalMarks
    });

    return comp.toObject();
}

async function listCompetitions(ownerId) {
    return Competition.find({ owner: ownerId }).sort({ createdAt: -1 }).lean();
}

module.exports = { createCompetition, listCompetitions };
