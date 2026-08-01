const operationsService = require("../services/operations.service");

const getAllOperations = async (req, res) => {
  try {
    const operations = await operationsService.getAllOperations();
    res.json(operations);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des opérations",
      error: error.message,
    });
  }
};

const getOperationById = async (req, res) => {
  try {
    const operation = await operationsService.getOperationById(
      Number(req.params.id),
    );

    if (!operation) {
      return res.status(404).json({ message: "Opération introuvable" });
    }

    res.json(operation);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de l'opération",
      error: error.message,
    });
  }
};

const createOperation = async (req, res) => {
  try {
    if (!req.body.type || !req.body.ordreFabricationId) {
      return res.status(400).json({
        message: "Type opération et OF sont obligatoires",
      });
    }

    const operation = await operationsService.createOperation(req.body);

    res.status(201).json({
      message: "Opération créée avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de l'opération",
      error: error.message,
    });
  }
};

const createOperationForOF = async (req, res) => {
  try {
    if (!req.body.type) {
      return res.status(400).json({
        message: "Type opération obligatoire",
      });
    }

    const operation = await operationsService.createOperationForOF(
      Number(req.params.ofId),
      req.body,
    );

    res.status(201).json({
      message: "Opération ajoutée à l'OF avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'ajout de l'opération à l'OF",
      error: error.message,
    });
  }
};

const updateOperation = async (req, res) => {
  try {
    const operation = await operationsService.updateOperation(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Opération modifiée avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification de l'opération",
      error: error.message,
    });
  }
};

const startOperation = async (req, res) => {
  try {
    const operation = await operationsService.startOperation(
      Number(req.params.id),
      req.user ? req.user.id : null,
    );

    res.json({
      message: "Opération démarrée avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors du démarrage de l'opération",
      error: error.message,
    });
  }
};

const finishOperation = async (req, res) => {
  try {
    const operation = await operationsService.finishOperation(
      Number(req.params.id),
      req.user ? req.user.id : null,
    );

    res.json({
      message: "Opération terminée avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la clôture de l'opération",
      error: error.message,
    });
  }
};

const updateOperationStatus = async (req, res) => {
  try {
    const operation = await operationsService.updateOperationStatus(
      Number(req.params.id),
      req.body.statut,
    );

    res.json({
      message: "Statut opération modifié avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du statut opération",
      error: error.message,
    });
  }
};

const deleteOperation = async (req, res) => {
  try {
    const operation = await operationsService.deleteOperation(
      Number(req.params.id),
    );

    res.json({
      message: "Opération annulée avec succès",
      data: operation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'annulation de l'opération",
      error: error.message,
    });
  }
};

const getOperationsByOperator = async (req, res) => {
  try {
    const operations = await operationsService.getOperationsByOperator(
      Number(req.params.operatorId),
    );

    res.json(operations);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des opérations opérateur",
      error: error.message,
    });
  }
};

module.exports = {
  getAllOperations,
  getOperationById,
  createOperation,
  createOperationForOF,
  updateOperation,
  startOperation,
  finishOperation,
  updateOperationStatus,
  deleteOperation,
  getOperationsByOperator,
};
