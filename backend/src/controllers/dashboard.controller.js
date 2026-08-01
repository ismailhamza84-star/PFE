const dashboardService = require("../services/dashboard.service");

const getSummary = async (req, res) => {
  try {
    const summary = await dashboardService.getSummary();
    res.json(summary);
  } catch (error) {
    res.status(500).json({
      message: "Erreur dashboard summary",
      error: error.message,
    });
  }
};

const getOFStatus = async (req, res) => {
  try {
    const data = await dashboardService.getOFStatus();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Erreur dashboard OF status",
      error: error.message,
    });
  }
};

const getQualityRate = async (req, res) => {
  try {
    const data = await dashboardService.getQualityRate();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Erreur dashboard qualité",
      error: error.message,
    });
  }
};

const getStockAlerts = async (req, res) => {
  try {
    const data = await dashboardService.getStockAlerts();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Erreur dashboard stock",
      error: error.message,
    });
  }
};

const getOperatorWorkload = async (req, res) => {
  try {
    const data = await dashboardService.getOperatorWorkload();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Erreur dashboard opérateurs",
      error: error.message,
    });
  }
};

module.exports = {
  getSummary,
  getOFStatus,
  getQualityRate,
  getStockAlerts,
  getOperatorWorkload,
};
