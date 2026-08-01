const express = require("express");

const router = express.Router();

const reportsController = require("../controllers/reports.controller");
const { protect } = require("../middlewares/auth.middleware");

router.get("/of/:id", protect, reportsController.getOFReport);
router.get("/project/:id", protect, reportsController.getProjectReport);
router.get("/stock", protect, reportsController.getStockReport);
router.get("/quality", protect, reportsController.getQualityReport);

module.exports = router;
