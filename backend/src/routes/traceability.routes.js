const express = require("express");

const router = express.Router();

const traceabilityController = require("../controllers/traceability.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post("/", protect, traceabilityController.createTrace);
router.get("/of/:id", protect, traceabilityController.getTracesByOF);
router.get("/project/:id", protect, traceabilityController.getTracesByProject);
router.get("/user/:id", protect, traceabilityController.getTracesByUser);

module.exports = router;
