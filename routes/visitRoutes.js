const express = require("express");
const router = express.Router();

const {
  scheduleVisit,
  incrementVisitorCounter,
  getVisitorCounter,
} = require("../controllers/visitController");

router.get("/counter", getVisitorCounter);
router.post("/counter/increment", incrementVisitorCounter);
router.post("/schedule-visit", scheduleVisit);

module.exports = router;
