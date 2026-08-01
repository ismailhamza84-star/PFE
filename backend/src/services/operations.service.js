const prisma = require("../config/prisma");
const { createAutomaticTrace } = require("../utils/trace");

const recalculateOFProgress = async (ordreFabricationId) => {
  const operations = await prisma.operationProduction.findMany({
    where: { ordreFabricationId },
  });

  if (operations.length === 0) {
    return 0;
  }

  const finished = operations.filter((op) => op.statut === "TERMINEE").length;
  const progress = Math.round((finished / operations.length) * 100);

  await prisma.ordreFabrication.update({
    where: { id: ordreFabricationId },
    data: {
      avancement: progress,
      statut: progress === 100 ? "TERMINE" : "EN_COURS",
    },
  });

  return progress;
};

const getAllOperations = async () => {
  return await prisma.operationProduction.findMany({
    include: {
      ordreFabrication: true,
      operateur: true,
      machine: true,
      controlesQualite: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getOperationById = async (id) => {
  return await prisma.operationProduction.findUnique({
    where: { id },
    include: {
      ordreFabrication: true,
      operateur: true,
      machine: true,
      controlesQualite: true,
    },
  });
};

const createOperation = async (data) => {
  return await prisma.operationProduction.create({
    data: {
      type: data.type,
      statut: data.statut || "PLANIFIEE",
      ordre: data.ordre !== undefined ? Number(data.ordre) : null,
      description: data.description,
      dureeEstimee:
        data.dureeEstimee !== undefined ? Number(data.dureeEstimee) : null,
      dateDebutPrevue: data.dateDebutPrevue
        ? new Date(data.dateDebutPrevue)
        : null,
      dateFinPrevue: data.dateFinPrevue ? new Date(data.dateFinPrevue) : null,
      ordreFabricationId: Number(data.ordreFabricationId),
      operateurId: data.operateurId ? Number(data.operateurId) : null,
      machineId: data.machineId ? Number(data.machineId) : null,
    },
  });
};

const createOperationForOF = async (ofId, data) => {
  return await createOperation({
    ...data,
    ordreFabricationId: ofId,
  });
};

const updateOperation = async (id, data) => {
  return await prisma.operationProduction.update({
    where: { id },
    data: {
      type: data.type,
      statut: data.statut,
      ordre: data.ordre !== undefined ? Number(data.ordre) : undefined,
      description: data.description,
      dureeEstimee:
        data.dureeEstimee !== undefined ? Number(data.dureeEstimee) : undefined,
      dateDebutPrevue: data.dateDebutPrevue
        ? new Date(data.dateDebutPrevue)
        : undefined,
      dateFinPrevue: data.dateFinPrevue
        ? new Date(data.dateFinPrevue)
        : undefined,
      operateurId: data.operateurId ? Number(data.operateurId) : undefined,
      machineId: data.machineId ? Number(data.machineId) : undefined,
    },
  });
};

const startOperation = async (id, userId) => {
  const operation = await prisma.operationProduction.update({
    where: { id },
    data: {
      statut: "EN_COURS",
      dateDebutReelle: new Date(),
    },
  });

  await prisma.ordreFabrication.update({
    where: { id: operation.ordreFabricationId },
    data: {
      statut: "EN_COURS",
      dateDebutReelle: new Date(),
    },
  });

  await createAutomaticTrace({
    action: "START_OPERATION",
    description: `Démarrage de l'opération ${operation.type}`,
    entityType: "OperationProduction",
    entityId: operation.id,
    userId,
    ordreFabricationId: operation.ordreFabricationId,
  });

  return operation;
};

const finishOperation = async (id, userId) => {
  const operation = await prisma.operationProduction.findUnique({
    where: { id },
  });

  if (!operation) {
    throw new Error("Opération introuvable");
  }

  const now = new Date();
  let dureeReelle = null;

  if (operation.dateDebutReelle) {
    dureeReelle =
      (now.getTime() - operation.dateDebutReelle.getTime()) / (1000 * 60 * 60);
  }

  const updatedOperation = await prisma.operationProduction.update({
    where: { id },
    data: {
      statut: "TERMINEE",
      dateFinReelle: now,
      dureeReelle,
    },
  });

  await recalculateOFProgress(operation.ordreFabricationId);

  await createAutomaticTrace({
    action: "FINISH_OPERATION",
    description: `Fin de l'opération ${operation.type}`,
    entityType: "OperationProduction",
    entityId: operation.id,
    userId,
    ordreFabricationId: operation.ordreFabricationId,
  });

  return updatedOperation;
};

const updateOperationStatus = async (id, statut) => {
  const operation = await prisma.operationProduction.update({
    where: { id },
    data: { statut },
  });

  await recalculateOFProgress(operation.ordreFabricationId);

  return operation;
};

const deleteOperation = async (id) => {
  return await prisma.operationProduction.update({
    where: { id },
    data: {
      statut: "ANNULEE",
    },
  });
};

const getOperationsByOperator = async (operatorId) => {
  return await prisma.operationProduction.findMany({
    where: {
      operateurId: operatorId,
    },
    include: {
      ordreFabrication: {
        include: {
          projet: true,
        },
      },
      machine: true,
    },
    orderBy: {
      dateDebutPrevue: "asc",
    },
  });
};

module.exports = {
  getAllOperations,
  getOperationById,
  createOperation,
  createOperationForOF,
  updateOperation,
  startOperation,
  finishOperation,
  updateOperationStatus,
  deleteOperation,
  getOperationsByOperator,
};
