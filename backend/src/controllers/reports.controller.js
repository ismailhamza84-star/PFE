const reportsService = require("../services/reports.service");

const getOFReport = async (req, res) => {
  try {
    const report = await reportsService.getOFReport(Number(req.params.id));

    if (!report) {
      return res.status(404).json({ message: "Rapport OF introuvable" });
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({
      message: "Erreur rapport OF",
      error: error.message,
    });
  }
};

const getProjectReport = async (req, res) => {
  try {
    const report = await reportsService.getProjectReport(Number(req.params.id));

    if (!report) {
      return res.status(404).json({ message: "Rapport projet introuvable" });
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({
      message: "Erreur rapport projet",
      error: error.message,
    });
  }
};

const getStockReport = async (req, res) => {
  try {
    const report = await reportsService.getStockReport();
    res.json(report);
  } catch (error) {
    res.status(500).json({
      message: "Erreur rapport stock",
      error: error.message,
    });
  }
};

const getQualityReport = async (req, res) => {
  try {
    const report = await reportsService.getQualityReport();
    res.json(report);
  } catch (error) {
    res.status(500).json({
      message: "Erreur rapport qualité",
      error: error.message,
    });
  }
};

module.exports = {
  getOFReport,
  getProjectReport,
  getStockReport,
  getQualityReport,
};
