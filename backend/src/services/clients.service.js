const prisma = require("../config/prisma");

const getAllClients = async () => {
  return await prisma.client.findMany({
    where: {
      actif: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getClientById = async (id) => {
  return await prisma.client.findUnique({
    where: { id },
  });
};

const createClient = async (data) => {
  return await prisma.client.create({
    data: {
      nom: data.nom,
      email: data.email,
      telephone: data.telephone,
      adresse: data.adresse,
    },
  });
};

const updateClient = async (id, data) => {
  return await prisma.client.update({
    where: { id },
    data: {
      nom: data.nom,
      email: data.email,
      telephone: data.telephone,
      adresse: data.adresse,
    },
  });
};

const deleteClient = async (id) => {
  return await prisma.client.update({
    where: { id },
    data: {
      actif: false,
    },
  });
};

module.exports = {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
};
