const express = require("express");
const router = express.Router();

const { scheduleVisit } = require("../controllers/visitController");

router.post("/schedule-visit", scheduleVisit);

module.exports = router;