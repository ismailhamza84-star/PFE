const materialsService = require("../services/materials.service");

const getAllMaterials = async (req, res) => {
  try {
    const materials = await materialsService.getAllMaterials();
    res.json(materials);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des matières",
      error: error.message,
    });
  }
};

const getMaterialById = async (req, res) => {
  try {
    const material = await materialsService.getMaterialById(
      Number(req.params.id),
    );

    if (!material) {
      return res.status(404).json({ message: "Matière introuvable" });
    }

    res.json(material);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de la matière",
      error: error.message,
    });
  }
};

const createMaterial = async (req, res) => {
  try {
    const { reference, designation } = req.body;

    if (!reference || !designation) {
      return res.status(400).json({
        message: "Référence et désignation sont obligatoires",
      });
    }

    const material = await materialsService.createMaterial(req.body);

    res.status(201).json({
      message: "Matière créée avec succès",
      data: material,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de la matière",
      error: error.message,
    });
  }
};

const updateMaterial = async (req, res) => {
  try {
    const material = await materialsService.updateMaterial(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Matière modifiée avec succès",
      data: material,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification de la matière",
      error: error.message,
    });
  }
};

const updateStockMin = async (req, res) => {
  try {
    const material = await materialsService.updateStockMin(
      Number(req.params.id),
      req.body.seuilMin,
    );

    res.json({
      message: "Seuil minimum modifié avec succès",
      data: material,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du seuil",
      error: error.message,
    });
  }
};

const deleteMaterial = async (req, res) => {
  try {
    const material = await materialsService.deleteMaterial(
      Number(req.params.id),
    );

    res.json({
      message: "Matière désactivée avec succès",
      data: material,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la désactivation de la matière",
      error: error.message,
    });
  }
};

const getLowStockMaterials = async (req, res) => {
  try {
    const materials = await materialsService.getLowStockMaterials();
    res.json(materials);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des alertes stock",
      error: error.message,
    });
  }
};

module.exports = {
  getAllMaterials,
  getMaterialById,
  createMaterial,
  updateMaterial,
  updateStockMin,
  deleteMaterial,
  getLowStockMaterials,
};
