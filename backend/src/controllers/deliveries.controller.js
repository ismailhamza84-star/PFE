const deliveriesService = require("../services/deliveries.service");

const getAllDeliveries = async (req, res) => {
  try {
    const deliveries = await deliveriesService.getAllDeliveries();
    res.json(deliveries);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des livraisons",
      error: error.message,
    });
  }
};

const getDeliveryById = async (req, res) => {
  try {
    const delivery = await deliveriesService.getDeliveryById(
      Number(req.params.id),
    );

    if (!delivery) {
      return res.status(404).json({ message: "Livraison introuvable" });
    }

    res.json(delivery);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de la livraison",
      error: error.message,
    });
  }
};

const createDelivery = async (req, res) => {
  try {
    if (
      !req.body.clientId ||
      !req.body.produits ||
      req.body.produits.length === 0
    ) {
      return res.status(400).json({
        message: "Client et produits sont obligatoires",
      });
    }

    const delivery = await deliveriesService.createDelivery(req.body);

    res.status(201).json({
      message: "Livraison créée avec succès",
      data: delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de la livraison",
      error: error.message,
    });
  }
};

const updateDelivery = async (req, res) => {
  try {
    const delivery = await deliveriesService.updateDelivery(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Livraison modifiée avec succès",
      data: delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification de la livraison",
      error: error.message,
    });
  }
};

const validateDelivery = async (req, res) => {
  try {
    const delivery = await deliveriesService.validateDelivery(
      Number(req.params.id),
      req.user ? req.user.id : null,
    );

    res.json({
      message: "Livraison validée avec succès",
      data: delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la validation de la livraison",
      error: error.message,
    });
  }
};

const cancelDelivery = async (req, res) => {
  try {
    const delivery = await deliveriesService.cancelDelivery(
      Number(req.params.id),
    );

    res.json({
      message: "Livraison annulée avec succès",
      data: delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'annulation de la livraison",
      error: error.message,
    });
  }
};

module.exports = {
  getAllDeliveries,
  getDeliveryById,
  createDelivery,
  updateDelivery,
  validateDelivery,
  cancelDelivery,
};
