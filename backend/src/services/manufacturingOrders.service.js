const prisma = require("../config/prisma");
const { createAutomaticTrace } = require("../utils/trace");

const generateOFNumber = async () => {
  const year = new Date().getFullYear();

  const count = await prisma.ordreFabrication.count({
    where: {
      numero: {
        startsWith: `OF-${year}`,
      },
    },
  });

  const nextNumber = String(count + 1).padStart(3, "0");
  return `OF-${year}-${nextNumber}`;
};

const getAllOF = async () => {
  return await prisma.ordreFabrication.findMany({
    include: {
      projet: {
        include: {
          client: true,
        },
      },
      operations: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getOFById = async (id) => {
  return await prisma.ordreFabrication.findUnique({
    where: { id },
    include: {
      projet: {
        include: {
          client: true,
        },
      },
      operations: {
        include: {
          machine: true,
          operateur: true,
          controlesQualite: true,
        },
      },
      mouvementsStock: {
        include: {
          matiere: true,
        },
      },
      produitsFinis: true,
    },
  });
};

const createOF = async (data, userId) => {
  const numero = await generateOFNumber();

  const order = await prisma.ordreFabrication.create({
    data: {
      numero,
      designation: data.designation,
      description: data.description,
      quantite: Number(data.quantite || 1),
      priorite: data.priorite || "NORMALE",
      statut: "PLANIFIE",
      avancement: 0,
      dateDebutPrevue: data.dateDebutPrevue
        ? new Date(data.dateDebutPrevue)
        : null,
      dateFinPrevue: data.dateFinPrevue ? new Date(data.dateFinPrevue) : null,
      projetId: Number(data.projetId),
    },
  });

  await createAutomaticTrace({
    action: "CREATE_OF",
    description: `Création de l'ordre de fabrication ${order.numero}`,
    entityType: "OrdreFabrication",
    entityId: order.id,
    userId,
    projetId: order.projetId,
    ordreFabricationId: order.id,
  });

  return order;
};

const updateOF = async (id, data) => {
  return await prisma.ordreFabrication.update({
    where: { id },
    data: {
      designation: data.designation,
      description: data.description,
      quantite: data.quantite !== undefined ? Number(data.quantite) : undefined,
      priorite: data.priorite,
      dateDebutPrevue: data.dateDebutPrevue
        ? new Date(data.dateDebutPrevue)
        : undefined,
      dateFinPrevue: data.dateFinPrevue
        ? new Date(data.dateFinPrevue)
        : undefined,
      projetId: data.projetId ? Number(data.projetId) : undefined,
    },
  });
};

const updateOFStatus = async (id, statut, userId) => {
  const updateData = { statut };

  if (statut === "EN_COURS") {
    updateData.dateDebutReelle = new Date();
  }

  if (statut === "TERMINE" || statut === "VALIDE") {
    updateData.dateFinReelle = new Date();
    updateData.avancement = 100;
  }

  const order = await prisma.ordreFabrication.update({
    where: { id },
    data: updateData,
  });

  await createAutomaticTrace({
    action: "UPDATE_OF_STATUS",
    description: `Changement du statut de l'OF ${order.numero} vers ${statut}`,
    entityType: "OrdreFabrication",
    entityId: order.id,
    userId,
    projetId: order.projetId,
    ordreFabricationId: order.id,
  });

  return order;
};

const calculateOFProgress = async (id) => {
  const operations = await prisma.operationProduction.findMany({
    where: {
      ordreFabricationId: id,
    },
  });

  if (operations.length === 0) {
    return 0;
  }

  const finishedOperations = operations.filter(
    (operation) => operation.statut === "TERMINEE",
  ).length;

  const progress = Math.round((finishedOperations / operations.length) * 100);

  await prisma.ordreFabrication.update({
    where: { id },
    data: {
      avancement: progress,
      statut: progress === 100 ? "TERMINE" : "EN_COURS",
    },
  });

  return progress;
};

const deleteOF = async (id, userId) => {
  const order = await prisma.ordreFabrication.update({
    where: { id },
    data: {
      statut: "ANNULE",
    },
  });

  await createAutomaticTrace({
    action: "UPDATE_OF_STATUS",
    description: `Annulation de l'OF ${order.numero}`,
    entityType: "OrdreFabrication",
    entityId: order.id,
    userId,
    projetId: order.projetId,
    ordreFabricationId: order.id,
  });

  return order;
};

module.exports = {
  getAllOF,
  getOFById,
  createOF,
  updateOF,
  updateOFStatus,
  calculateOFProgress,
  deleteOF,
};
