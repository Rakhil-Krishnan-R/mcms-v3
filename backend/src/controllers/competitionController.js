const Competition = require("../models/Competition");
const { createCompetition, listCompetitions } = require("../services/competitionService");

async function updateTeamController(req, res) {
    try {
        const { id, teamCode } = req.params;
        const update = req.body; // { speaker1Name, speaker1Gender, ... }

        const comp = await Competition.findOneAndUpdate(
            { _id: id, "teams.code": teamCode, owner: req.user.id },
            { $set: { "teams.$": { code: teamCode, ...update } } },
            { new: true }
        );

        if (!comp) return res.status(404).json({ message: "Competition or team not found" });
        res.json(comp);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
}

async function createCompetitionController(req, res) {
    try {
        const comp = await createCompetition(req.user.id, req.body);
        // Emit via socket to just this admin room for live updates
        const io = req.app.get("io");
        io.to(`admin:${req.user.id}`).emit("competition:created", {
            _id: comp._id,
            name: comp.name
        });
        res.status(201).json(comp);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
}

async function listCompetitionsController(req, res) {
    try {
        const list = await listCompetitions(req.user.id);
        res.json(list);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
}
async function updateCompetitionController(req, res) {
    try {
        const { id } = req.params;
        const update = req.body;
        if (update.scoringRubric) {
            const totalMarks = update.scoringRubric.reduce(
                (acc, c) => acc + Number(c.maxMarks || 0),
                0
            );
            update.totalMarks = totalMarks;
        }

        const comp = await Competition.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            { $set: update },
            { new: true }
        );

        if (!comp) return res.status(404).json({ message: "Competition not found" });
        res.json(comp);
    } catch (e) {
        console.log(e)
        res.status(400).json({ message: e.message });
    }
}
async function saveTieBreakerController(req, res) {
    try {
        const { id } = req.params; // competition ID
        const { type, scores } = req.body;

        const comp = await Competition.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            {
                $pull: { tieBreakers: { type } } // remove old scores of same type
            },
            { new: true }
        );

        if (!comp) return res.status(404).json({ message: "Competition not found" });

        comp.tieBreakers.push({ type, scores });
        await comp.save();

        res.json(comp);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
}

module.exports = {
    createCompetitionController,
    listCompetitionsController,
    updateTeamController,
    updateCompetitionController,
    saveTieBreakerController
};
