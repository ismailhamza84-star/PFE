const traceabilityService = require("../services/traceability.service");

const createTrace = async (req, res) => {
  try {
    const trace = await traceabilityService.createTrace({
      ...req.body,
      userId: req.user ? req.user.id : req.body.userId,
    });

    res.status(201).json({
      message: "Trace créée avec succès",
      data: trace,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de la trace",
      error: error.message,
    });
  }
};

const getTracesByOF = async (req, res) => {
  try {
    const traces = await traceabilityService.getTracesByOF(
      Number(req.params.id),
    );
    res.json(traces);
  } catch (error) {
    res.status(500).json({
      message: "Erreur traces OF",
      error: error.message,
    });
  }
};

const getTracesByProject = async (req, res) => {
  try {
    const traces = await traceabilityService.getTracesByProject(
      Number(req.params.id),
    );

    res.json(traces);
  } catch (error) {
    res.status(500).json({
      message: "Erreur traces projet",
      error: error.message,
    });
  }
};

const getTracesByUser = async (req, res) => {
  try {
    const traces = await traceabilityService.getTracesByUser(
      Number(req.params.id),
    );
    res.json(traces);
  } catch (error) {
    res.status(500).json({
      message: "Erreur traces utilisateur",
      error: error.message,
    });
  }
};

module.exports = {
  createTrace,
  getTracesByOF,
  getTracesByProject,
  getTracesByUser,
};
