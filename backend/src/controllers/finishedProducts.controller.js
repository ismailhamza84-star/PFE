const finishedProductsService = require("../services/finishedProducts.service");

const getAllFinishedProducts = async (req, res) => {
  try {
    const products = await finishedProductsService.getAllFinishedProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des produits finis",
      error: error.message,
    });
  }
};

const getFinishedProductById = async (req, res) => {
  try {
    const product = await finishedProductsService.getFinishedProductById(
      Number(req.params.id),
    );

    if (!product) {
      return res.status(404).json({ message: "Produit fini introuvable" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du produit fini",
      error: error.message,
    });
  }
};

const createFinishedProduct = async (req, res) => {
  try {
    if (!req.body.code || !req.body.designation) {
      return res.status(400).json({
        message: "Code et désignation sont obligatoires",
      });
    }

    const product = await finishedProductsService.createFinishedProduct(
      req.body,
    );

    res.status(201).json({
      message: "Produit fini créé avec succès",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création du produit fini",
      error: error.message,
    });
  }
};

const updateFinishedProduct = async (req, res) => {
  try {
    const product = await finishedProductsService.updateFinishedProduct(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Produit fini modifié avec succès",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du produit fini",
      error: error.message,
    });
  }
};

const updateFinishedProductStatus = async (req, res) => {
  try {
    const product = await finishedProductsService.updateFinishedProductStatus(
      Number(req.params.id),
      req.body.statut,
    );

    res.json({
      message: "Statut produit fini modifié avec succès",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors du changement statut produit fini",
      error: error.message,
    });
  }
};

const getFinishedProductsByOF = async (req, res) => {
  try {
    const products = await finishedProductsService.getFinishedProductsByOF(
      Number(req.params.ofId),
    );

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des produits finis de l'OF",
      error: error.message,
    });
  }
};

module.exports = {
  getAllFinishedProducts,
  getFinishedProductById,
  createFinishedProduct,
  updateFinishedProduct,
  updateFinishedProductStatus,
  getFinishedProductsByOF,
};
