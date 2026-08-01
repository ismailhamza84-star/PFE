const prisma = require("../config/prisma");
const { createAutomaticTrace } = require("../utils/trace");

const getAllMovements = async () => {
  return await prisma.mouvementStock.findMany({
    include: {
      matiere: true,
      ordreFabrication: true,
      user: {
        select: {
          id: true,
          nom: true,
          prenom: true,
          email: true,
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getMovementById = async (id) => {
  return await prisma.mouvementStock.findUnique({
    where: { id },
    include: {
      matiere: true,
      ordreFabrication: true,
      user: true,
    },
  });
};

const stockIn = async (data, userId) => {
  const quantite = Number(data.quantite);

  if (quantite <= 0) {
    throw new Error("La quantité doit être supérieure à 0");
  }

  const movement = await prisma.mouvementStock.create({
    data: {
      type: "ENTREE",
      quantite,
      motif: data.motif,
      referenceDocument: data.referenceDocument,
      fournisseur: data.fournisseur,
      matiereId: Number(data.matiereId),
      userId: userId || null,
    },
  });

  const material = await prisma.matierePremiere.update({
    where: {
      id: Number(data.matiereId),
    },
    data: {
      stockActuel: {
        increment: quantite,
      },
    },
  });

  await createAutomaticTrace({
    action: "STOCK_IN",
    description: `Entrée stock: ${quantite} ${material.unite} de ${material.designation}`,
    entityType: "MouvementStock",
    entityId: movement.id,
    userId,
  });

  return movement;
};

const stockOut = async (data, userId) => {
  const quantite = Number(data.quantite);

  if (quantite <= 0) {
    throw new Error("La quantité doit être supérieure à 0");
  }

  const material = await prisma.matierePremiere.findUnique({
    where: {
      id: Number(data.matiereId),
    },
  });

  if (!material) {
    throw new Error("Matière introuvable");
  }

  if (material.stockActuel < quantite) {
    throw new Error("Stock insuffisant");
  }

  const movement = await prisma.mouvementStock.create({
    data: {
      type: "SORTIE",
      quantite,
      motif: data.motif,
      referenceDocument: data.referenceDocument,
      matiereId: Number(data.matiereId),
      ordreFabricationId: data.ordreFabricationId
        ? Number(data.ordreFabricationId)
        : null,
      userId: userId || null,
    },
  });

  await prisma.matierePremiere.update({
    where: {
      id: Number(data.matiereId),
    },
    data: {
      stockActuel: {
        decrement: quantite,
      },
    },
  });

  await createAutomaticTrace({
    action: "STOCK_OUT",
    description: `Sortie stock: ${quantite} ${material.unite} de ${material.designation}`,
    entityType: "MouvementStock",
    entityId: movement.id,
    userId,
    ordreFabricationId: data.ordreFabricationId
      ? Number(data.ordreFabricationId)
      : null,
  });

  return movement;
};

const getMovementsByMaterial = async (materialId) => {
  return await prisma.mouvementStock.findMany({
    where: {
      matiereId: materialId,
    },
    include: {
      matiere: true,
      ordreFabrication: true,
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getMaterialConsumptionByOF = async (ofId) => {
  return await prisma.mouvementStock.findMany({
    where: {
      ordreFabricationId: ofId,
      type: "SORTIE",
    },
    include: {
      matiere: true,
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

module.exports = {
  getAllMovements,
  getMovementById,
  stockIn,
  stockOut,
  getMovementsByMaterial,
  getMaterialConsumptionByOF,
};
