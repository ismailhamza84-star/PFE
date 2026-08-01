const prisma = require("../config/prisma");
const { createAutomaticTrace } = require("../utils/trace");

const getAllControls = async () => {
  return await prisma.controleQualite.findMany({
    include: {
      operation: true,
      controleur: {
        select: {
          id: true,
          nom: true,
          prenom: true,
          email: true,
          role: true,
        },
      },
      nonConformites: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getControlById = async (id) => {
  return await prisma.controleQualite.findUnique({
    where: { id },
    include: {
      operation: true,
      controleur: true,
      nonConformites: true,
    },
  });
};

const createControl = async (operationId, data, userId) => {
  const control = await prisma.controleQualite.create({
    data: {
      resultat: data.resultat,
      remarques: data.remarques,
      operationId,
      controleurId: userId || null,
    },
  });

  const operation = await prisma.operationProduction.findUnique({
    where: { id: operationId },
  });

  if (data.resultat === "NON_CONFORME" && operation) {
    await prisma.ordreFabrication.update({
      where: { id: operation.ordreFabricationId },
      data: { statut: "BLOQUE" },
    });
  }

  await createAutomaticTrace({
    action: "QUALITY_CONTROL",
    description: `Contrôle qualité: ${data.resultat}`,
    entityType: "ControleQualite",
    entityId: control.id,
    userId,
    ordreFabricationId: operation ? operation.ordreFabricationId : null,
  });

  return control;
};

const updateControl = async (id, data) => {
  return await prisma.controleQualite.update({
    where: { id },
    data: {
      resultat: data.resultat,
      remarques: data.remarques,
    },
  });
};

const createNonConformity = async (controlId, data) => {
  return await prisma.nonConformite.create({
    data: {
      description: data.description,
      gravite: data.gravite,
      actionCorrective: data.actionCorrective,
      controleQualiteId: controlId,
    },
  });
};

const closeNonConformity = async (id, data) => {
  return await prisma.nonConformite.update({
    where: { id },
    data: {
      statut: "CLOTUREE",
      actionCorrective: data.actionCorrective,
    },
  });
};

module.exports = {
  getAllControls,
  getControlById,
  createControl,
  updateControl,
  createNonConformity,
  closeNonConformity,
};
