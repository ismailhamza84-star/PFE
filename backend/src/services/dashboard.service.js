const prisma = require("../config/prisma");

const getSummary = async () => {
  const clients = await prisma.client.count({ where: { actif: true } });
  const projets = await prisma.projet.count({ where: { actif: true } });
  const users = await prisma.user.count({ where: { actif: true } });
  const operators = await prisma.operateur.count({ where: { actif: true } });
  const machines = await prisma.machine.count({ where: { actif: true } });
  const materials = await prisma.matierePremiere.count({
    where: { actif: true },
  });

  const ofTotal = await prisma.ordreFabrication.count();
  const ofEnCours = await prisma.ordreFabrication.count({
    where: { statut: "EN_COURS" },
  });
  const ofTermines = await prisma.ordreFabrication.count({
    where: { statut: "TERMINE" },
  });
  const ofBloques = await prisma.ordreFabrication.count({
    where: { statut: "BLOQUE" },
  });

  const allMaterials = await prisma.matierePremiere.findMany({
    where: { actif: true },
  });

  const stockAlerts = allMaterials.filter(
    (m) => m.stockActuel <= m.seuilMin,
  ).length;

  return {
    clients,
    projets,
    users,
    operators,
    machines,
    materials,
    ofTotal,
    ofEnCours,
    ofTermines,
    ofBloques,
    stockAlerts,
  };
};

const getOFStatus = async () => {
  const statuses = [
    "PLANIFIE",
    "EN_COURS",
    "TERMINE",
    "BLOQUE",
    "VALIDE",
    "EXPEDIE",
    "ANNULE",
  ];

  const result = [];

  for (const statut of statuses) {
    const count = await prisma.ordreFabrication.count({
      where: { statut },
    });

    result.push({ statut, count });
  }

  return result;
};

const getQualityRate = async () => {
  const total = await prisma.controleQualite.count();

  const conformes = await prisma.controleQualite.count({
    where: { resultat: "CONFORME" },
  });

  const nonConformes = await prisma.controleQualite.count({
    where: { resultat: "NON_CONFORME" },
  });

  const tauxConformite =
    total === 0 ? 0 : Math.round((conformes / total) * 100);

  return {
    total,
    conformes,
    nonConformes,
    tauxConformite,
  };
};

const getStockAlerts = async () => {
  const materials = await prisma.matierePremiere.findMany({
    where: { actif: true },
  });

  return materials.filter((m) => m.stockActuel <= m.seuilMin);
};

const getOperatorWorkload = async () => {
  const operators = await prisma.operateur.findMany({
    where: { actif: true },
    include: {
      operations: {
        where: {
          statut: {
            in: ["PLANIFIEE", "EN_COURS"],
          },
        },
      },
    },
  });

  return operators.map((operator) => ({
    id: operator.id,
    nom: operator.nom,
    prenom: operator.prenom,
    specialite: operator.specialite,
    operationsActives: operator.operations.length,
  }));
};

module.exports = {
  getSummary,
  getOFStatus,
  getQualityRate,
  getStockAlerts,
  getOperatorWorkload,
};
