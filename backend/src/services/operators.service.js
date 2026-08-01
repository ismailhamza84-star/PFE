const prisma = require("../config/prisma");

const getAllOperators = async () => {
  return await prisma.operateur.findMany({
    where: { actif: true },
    orderBy: { createdAt: "desc" },
  });
};

const getOperatorById = async (id) => {
  return await prisma.operateur.findUnique({
    where: { id },
    include: {
      operations: {
        include: {
          ordreFabrication: true,
          machine: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
};

const createOperator = async (data) => {
  return await prisma.operateur.create({
    data: {
      matricule: data.matricule,
      nom: data.nom,
      prenom: data.prenom,
      telephone: data.telephone,
      email: data.email,
      specialite: data.specialite || "POLYVALENT",
    },
  });
};

const updateOperator = async (id, data) => {
  return await prisma.operateur.update({
    where: { id },
    data: {
      matricule: data.matricule,
      nom: data.nom,
      prenom: data.prenom,
      telephone: data.telephone,
      email: data.email,
      specialite: data.specialite,
    },
  });
};

const deleteOperator = async (id) => {
  return await prisma.operateur.update({
    where: { id },
    data: { actif: false },
  });
};

const getOperatorPlanning = async (id) => {
  return await prisma.operationProduction.findMany({
    where: {
      operateurId: id,
      statut: {
        in: ["PLANIFIEE", "EN_COURS"],
      },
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
  getAllOperators,
  getOperatorById,
  createOperator,
  updateOperator,
  deleteOperator,
  getOperatorPlanning,
};
