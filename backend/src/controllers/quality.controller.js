const qualityService = require("../services/quality.service");

const getAllControls = async (req, res) => {
  try {
    const controls = await qualityService.getAllControls();
    res.json(controls);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des contrôles qualité",
      error: error.message,
    });
  }
};

const getControlById = async (req, res) => {
  try {
    const control = await qualityService.getControlById(Number(req.params.id));

    if (!control) {
      return res.status(404).json({ message: "Contrôle qualité introuvable" });
    }

    res.json(control);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du contrôle qualité",
      error: error.message,
    });
  }
};

const createControl = async (req, res) => {
  try {
    if (!req.body.resultat) {
      return res.status(400).json({
        message: "Résultat qualité obligatoire",
      });
    }

    const control = await qualityService.createControl(
      Number(req.params.operationId),
      req.body,
      req.user ? req.user.id : null,
    );

    res.status(201).json({
      message: "Contrôle qualité créé avec succès",
      data: control,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création du contrôle qualité",
      error: error.message,
    });
  }
};

const updateControl = async (req, res) => {
  try {
    const control = await qualityService.updateControl(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Contrôle qualité modifié avec succès",
      data: control,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du contrôle qualité",
      error: error.message,
    });
  }
};

const createNonConformity = async (req, res) => {
  try {
    if (!req.body.description) {
      return res.status(400).json({
        message: "Description de la non-conformité obligatoire",
      });
    }

    const nonConformity = await qualityService.createNonConformity(
      Number(req.params.id),
      req.body,
    );

    res.status(201).json({
      message: "Non-conformité créée avec succès",
      data: nonConformity,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de la non-conformité",
      error: error.message,
    });
  }
};

const closeNonConformity = async (req, res) => {
  try {
    const nonConformity = await qualityService.closeNonConformity(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Non-conformité clôturée avec succès",
      data: nonConformity,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la clôture de la non-conformité",
      error: error.message,
    });
  }
};

module.exports = {
  getAllControls,
  getControlById,
  createControl,
  updateControl,
  createNonConformity,
  closeNonConformity,
};
