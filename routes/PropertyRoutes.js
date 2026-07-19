const express = require("express");
const router = express.Router();

const {
  getProperties,
  createProperty,
  updateProperty,
  deleteProperty,
  getPremiumProperties
} = require("../controllers/PropertyController");

router.get("/", getProperties);
router.post("/", createProperty);
router.put("/:id", updateProperty);
router.delete("/:id", deleteProperty);
router.get("/premium", getPremiumProperties);

module.exports = router;
