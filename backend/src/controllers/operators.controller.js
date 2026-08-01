const operatorsService = require("../services/operators.service");

const getAllOperators = async (req, res) => {
  try {
    const operators = await operatorsService.getAllOperators();
    res.json(operators);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des opérateurs",
      error: error.message,
    });
  }
};

const getOperatorById = async (req, res) => {
  try {
    const operator = await operatorsService.getOperatorById(
      Number(req.params.id),
    );

    if (!operator) {
      return res.status(404).json({ message: "Opérateur introuvable" });
    }

    res.json(operator);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de l'opérateur",
      error: error.message,
    });
  }
};

const createOperator = async (req, res) => {
  try {
    const { matricule, nom } = req.body;

    if (!matricule || !nom) {
      return res.status(400).json({
        message: "Matricule et nom sont obligatoires",
      });
    }

    const operator = await operatorsService.createOperator(req.body);

    res.status(201).json({
      message: "Opérateur créé avec succès",
      data: operator,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de l'opérateur",
      error: error.message,
    });
  }
};

const updateOperator = async (req, res) => {
  try {
    const operator = await operatorsService.updateOperator(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Opérateur modifié avec succès",
      data: operator,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification de l'opérateur",
      error: error.message,
    });
  }
};

const deleteOperator = async (req, res) => {
  try {
    const operator = await operatorsService.deleteOperator(
      Number(req.params.id),
    );

    res.json({
      message: "Opérateur désactivé avec succès",
      data: operator,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la désactivation de l'opérateur",
      error: error.message,
    });
  }
};

const getOperatorPlanning = async (req, res) => {
  try {
    const planning = await operatorsService.getOperatorPlanning(
      Number(req.params.id),
    );
    res.json(planning);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du planning opérateur",
      error: error.message,
    });
  }
};

module.exports = {
  getAllOperators,
  getOperatorById,
  createOperator,
  updateOperator,
  deleteOperator,
  getOperatorPlanning,
};
