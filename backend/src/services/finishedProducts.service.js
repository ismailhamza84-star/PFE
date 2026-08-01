const prisma = require("../config/prisma");

const getAllFinishedProducts = async () => {
  return await prisma.produitFini.findMany({
    include: {
      ordreFabrication: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getFinishedProductById = async (id) => {
  return await prisma.produitFini.findUnique({
    where: { id },
    include: {
      ordreFabrication: true,
      livraisonProduits: {
        include: {
          livraison: true,
        },
      },
    },
  });
};

const createFinishedProduct = async (data) => {
  return await prisma.produitFini.create({
    data: {
      code: data.code,
      designation: data.designation,
      quantite: Number(data.quantite || 1),
      statut: data.statut || "EN_STOCK",
      emplacement: data.emplacement,
      ordreFabricationId: data.ordreFabricationId
        ? Number(data.ordreFabricationId)
        : null,
    },
  });
};

const updateFinishedProduct = async (id, data) => {
  return await prisma.produitFini.update({
    where: { id },
    data: {
      code: data.code,
      designation: data.designation,
      quantite: data.quantite !== undefined ? Number(data.quantite) : undefined,
      statut: data.statut,
      emplacement: data.emplacement,
      ordreFabricationId: data.ordreFabricationId
        ? Number(data.ordreFabricationId)
        : undefined,
    },
  });
};

const updateFinishedProductStatus = async (id, statut) => {
  return await prisma.produitFini.update({
    where: { id },
    data: { statut },
  });
};

const getFinishedProductsByOF = async (ofId) => {
  return await prisma.produitFini.findMany({
    where: {
      ordreFabricationId: ofId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

module.exports = {
  getAllFinishedProducts,
  getFinishedProductById,
  createFinishedProduct,
  updateFinishedProduct,
  updateFinishedProductStatus,
  getFinishedProductsByOF,
};
