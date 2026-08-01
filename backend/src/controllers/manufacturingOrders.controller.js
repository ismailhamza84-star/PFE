const manufacturingOrdersService = require("../services/manufacturingOrders.service");

const getAllOF = async (req, res) => {
  try {
    const orders = await manufacturingOrdersService.getAllOF();
    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des OF",
      error: error.message,
    });
  }
};

const getOFById = async (req, res) => {
  try {
    const order = await manufacturingOrdersService.getOFById(
      Number(req.params.id),
    );

    if (!order) {
      return res.status(404).json({ message: "OF introuvable" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de l'OF",
      error: error.message,
    });
  }
};

const createOF = async (req, res) => {
  try {
    const { designation, projetId } = req.body;

    if (!designation || !projetId) {
      return res.status(400).json({
        message: "Désignation et projet sont obligatoires",
      });
    }

    const order = await manufacturingOrdersService.createOF(
      req.body,
      req.user ? req.user.id : null,
    );

    res.status(201).json({
      message: "OF créé avec succès",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de l'OF",
      error: error.message,
    });
  }
};

const updateOF = async (req, res) => {
  try {
    const order = await manufacturingOrdersService.updateOF(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "OF modifié avec succès",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification de l'OF",
      error: error.message,
    });
  }
};

const updateOFStatus = async (req, res) => {
  try {
    const order = await manufacturingOrdersService.updateOFStatus(
      Number(req.params.id),
      req.body.statut,
      req.user ? req.user.id : null,
    );

    res.json({
      message: "Statut OF modifié avec succès",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du statut OF",
      error: error.message,
    });
  }
};

const getOFProgress = async (req, res) => {
  try {
    const progress = await manufacturingOrdersService.calculateOFProgress(
      Number(req.params.id),
    );

    res.json({
      ordreFabricationId: Number(req.params.id),
      avancement: progress,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors du calcul de l'avancement",
      error: error.message,
    });
  }
};

const deleteOF = async (req, res) => {
  try {
    const order = await manufacturingOrdersService.deleteOF(
      Number(req.params.id),
      req.user ? req.user.id : null,
    );

    res.json({
      message: "OF annulé avec succès",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'annulation de l'OF",
      error: error.message,
    });
  }
};

module.exports = {
  getAllOF,
  getOFById,
  createOF,
  updateOF,
  updateOFStatus,
  getOFProgress,
  deleteOF,
};
