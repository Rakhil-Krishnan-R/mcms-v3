const express = require("express");
const { authMiddleware } = require("../middlewares/authMiddleware");
const {
    createCompetitionController,
    listCompetitionsController,
    updateTeamController,
    updateCompetitionController,
    saveTieBreakerController
} = require("../controllers/competitionController");

const router = express.Router();

router.use(authMiddleware);
router.get("/", listCompetitionsController);
router.post("/", createCompetitionController);
router.put("/:id/teams/:teamCode", updateTeamController);
router.put("/:id", updateCompetitionController);
router.post("/:id/tiebreakers", saveTieBreakerController);

module.exports = router;
