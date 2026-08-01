const express = require("express");

const router = express.Router();

const dashboardController = require("../controllers/dashboard.controller");
const { protect } = require("../middlewares/auth.middleware");

router.get("/summary", protect, dashboardController.getSummary);
router.get("/of-status", protect, dashboardController.getOFStatus);
router.get("/quality-rate", protect, dashboardController.getQualityRate);
router.get("/stock-alerts", protect, dashboardController.getStockAlerts);
router.get(
  "/operator-workload",
  protect,
  dashboardController.getOperatorWorkload,
);

module.exports = router;
