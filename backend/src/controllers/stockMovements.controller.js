const stockMovementsService = require("../services/stockMovements.service");

const getAllMovements = async (req, res) => {
  try {
    const movements = await stockMovementsService.getAllMovements();
    res.json(movements);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des mouvements stock",
      error: error.message,
    });
  }
};

const getMovementById = async (req, res) => {
  try {
    const movement = await stockMovementsService.getMovementById(
      Number(req.params.id),
    );

    if (!movement) {
      return res.status(404).json({ message: "Mouvement introuvable" });
    }

    res.json(movement);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du mouvement",
      error: error.message,
    });
  }
};

const stockIn = async (req, res) => {
  try {
    if (!req.body.matiereId || !req.body.quantite) {
      return res.status(400).json({
        message: "Matière et quantité sont obligatoires",
      });
    }

    const movement = await stockMovementsService.stockIn(
      req.body,
      req.user ? req.user.id : null,
    );

    res.status(201).json({
      message: "Entrée stock enregistrée avec succès",
      data: movement,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'entrée stock",
      error: error.message,
    });
  }
};

const stockOut = async (req, res) => {
  try {
    if (!req.body.matiereId || !req.body.quantite) {
      return res.status(400).json({
        message: "Matière et quantité sont obligatoires",
      });
    }

    const movement = await stockMovementsService.stockOut(
      req.body,
      req.user ? req.user.id : null,
    );

    res.status(201).json({
      message: "Sortie stock enregistrée avec succès",
      data: movement,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la sortie stock",
      error: error.message,
    });
  }
};

const getMovementsByMaterial = async (req, res) => {
  try {
    const movements = await stockMovementsService.getMovementsByMaterial(
      Number(req.params.materialId),
    );

    res.json(movements);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'historique matière",
      error: error.message,
    });
  }
};

const getMaterialConsumptionByOF = async (req, res) => {
  try {
    const movements = await stockMovementsService.getMaterialConsumptionByOF(
      Number(req.params.ofId),
    );

    res.json(movements);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la consommation OF",
      error: error.message,
    });
  }
};

module.exports = {
  getAllMovements,
  getMovementById,
  stockIn,
  stockOut,
  getMovementsByMaterial,
  getMaterialConsumptionByOF,
};
