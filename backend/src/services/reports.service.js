const prisma = require("../config/prisma");

const getOFReport = async (id) => {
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
          controlesQualite: {
            include: {
              nonConformites: true,
            },
          },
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

const getProjectReport = async (id) => {
  return await prisma.projet.findUnique({
    where: { id },
    include: {
      client: true,
      ordresFabrication: {
        include: {
          operations: true,
          produitsFinis: true,
        },
      },
    },
  });
};

const getStockReport = async () => {
  return await prisma.matierePremiere.findMany({
    where: { actif: true },
    include: {
      mouvements: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
    orderBy: {
      designation: "asc",
    },
  });
};

const getQualityReport = async () => {
  return await prisma.controleQualite.findMany({
    include: {
      operation: {
        include: {
          ordreFabrication: true,
        },
      },
      controleur: true,
      nonConformites: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

module.exports = {
  getOFReport,
  getProjectReport,
  getStockReport,
  getQualityReport,
};
