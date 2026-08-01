const prisma = require("../config/prisma");

const getAllProjects = async () => {
  return await prisma.projet.findMany({
    where: {
      actif: true,
    },
    include: {
      client: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getProjectById = async (id) => {
  return await prisma.projet.findUnique({
    where: { id },
    include: {
      client: true,
    },
  });
};

const getProjectsByClient = async (clientId) => {
  return await prisma.projet.findMany({
    where: {
      clientId,
      actif: true,
    },
    include: {
      client: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const createProject = async (data) => {
  return await prisma.projet.create({
    data: {
      nom: data.nom,
      description: data.description,
      statut: data.statut || "EN_COURS",
      dateDebut: data.dateDebut ? new Date(data.dateDebut) : null,
      dateFinPrevue: data.dateFinPrevue ? new Date(data.dateFinPrevue) : null,
      avancement: data.avancement || 0,
      clientId: Number(data.clientId),
    },
    include: {
      client: true,
    },
  });
};

const updateProject = async (id, data) => {
  return await prisma.projet.update({
    where: { id },
    data: {
      nom: data.nom,
      description: data.description,
      statut: data.statut,
      dateDebut: data.dateDebut ? new Date(data.dateDebut) : null,
      dateFinPrevue: data.dateFinPrevue ? new Date(data.dateFinPrevue) : null,
      avancement: data.avancement,
      clientId: data.clientId ? Number(data.clientId) : undefined,
    },
    include: {
      client: true,
    },
  });
};

const deleteProject = async (id) => {
  return await prisma.projet.update({
    where: { id },
    data: {
      actif: false,
    },
  });
};

module.exports = {
  getAllProjects,
  getProjectById,
  getProjectsByClient,
  createProject,
  updateProject,
  deleteProject,
};
