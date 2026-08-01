const prisma = require("../config/prisma");

const getAllMachines = async () => {
  return await prisma.machine.findMany({
    where: { actif: true },
    orderBy: { createdAt: "desc" },
  });
};

const getMachineById = async (id) => {
  return await prisma.machine.findUnique({
    where: { id },
  });
};

const createMachine = async (data) => {
  return await prisma.machine.create({
    data: {
      code: data.code,
      nom: data.nom,
      type: data.type,
      statut: data.statut || "OPERATIONNELLE",
      dateDerniereMaintenance: data.dateDerniereMaintenance
        ? new Date(data.dateDerniereMaintenance)
        : null,
      dateProchaineMaintenance: data.dateProchaineMaintenance
        ? new Date(data.dateProchaineMaintenance)
        : null,
    },
  });
};

const updateMachine = async (id, data) => {
  return await prisma.machine.update({
    where: { id },
    data: {
      code: data.code,
      nom: data.nom,
      type: data.type,
      statut: data.statut,
      dateDerniereMaintenance: data.dateDerniereMaintenance
        ? new Date(data.dateDerniereMaintenance)
        : undefined,
      dateProchaineMaintenance: data.dateProchaineMaintenance
        ? new Date(data.dateProchaineMaintenance)
        : undefined,
    },
  });
};

const updateMachineStatus = async (id, statut) => {
  return await prisma.machine.update({
    where: { id },
    data: { statut },
  });
};

const deleteMachine = async (id) => {
  return await prisma.machine.update({
    where: { id },
    data: { actif: false },
  });
};

const getMaintenanceDueMachines = async () => {
  const today = new Date();

  return await prisma.machine.findMany({
    where: {
      actif: true,
      dateProchaineMaintenance: {
        lte: today,
      },
    },
  });
};

module.exports = {
  getAllMachines,
  getMachineById,
  createMachine,
  updateMachine,
  updateMachineStatus,
  deleteMachine,
  getMaintenanceDueMachines,
};
