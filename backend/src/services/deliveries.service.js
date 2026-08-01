const prisma = require("../config/prisma");
const { createAutomaticTrace } = require("../utils/trace");

const generateDeliveryNumber = async () => {
  const year = new Date().getFullYear();

  const count = await prisma.livraison.count({
    where: {
      numero: {
        startsWith: `BL-${year}`,
      },
    },
  });

  const nextNumber = String(count + 1).padStart(3, "0");
  return `BL-${year}-${nextNumber}`;
};

const getAllDeliveries = async () => {
  return await prisma.livraison.findMany({
    include: {
      client: true,
      produits: {
        include: {
          produitFini: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getDeliveryById = async (id) => {
  return await prisma.livraison.findUnique({
    where: { id },
    include: {
      client: true,
      produits: {
        include: {
          produitFini: true,
        },
      },
    },
  });
};

const createDelivery = async (data) => {
  const numero = await generateDeliveryNumber();

  return await prisma.livraison.create({
    data: {
      numero,
      clientId: Number(data.clientId),
      dateLivraison: data.dateLivraison ? new Date(data.dateLivraison) : null,
      remarques: data.remarques,
      produits: {
        create: data.produits.map((item) => ({
          produitFiniId: Number(item.produitFiniId),
          quantite: Number(item.quantite || 1),
        })),
      },
    },
    include: {
      client: true,
      produits: {
        include: {
          produitFini: true,
        },
      },
    },
  });
};

const updateDelivery = async (id, data) => {
  return await prisma.livraison.update({
    where: { id },
    data: {
      clientId: data.clientId ? Number(data.clientId) : undefined,
      dateLivraison: data.dateLivraison
        ? new Date(data.dateLivraison)
        : undefined,
      remarques: data.remarques,
    },
    include: {
      client: true,
      produits: {
        include: {
          produitFini: true,
        },
      },
    },
  });
};

const validateDelivery = async (id, userId) => {
  const delivery = await prisma.livraison.update({
    where: { id },
    data: {
      statut: "VALIDEE",
      dateLivraison: new Date(),
    },
    include: {
      produits: true,
      client: true,
    },
  });

  for (const item of delivery.produits) {
    await prisma.produitFini.update({
      where: {
        id: item.produitFiniId,
      },
      data: {
        statut: "EXPEDIE",
      },
    });
  }

  await createAutomaticTrace({
    action: "DELIVERY_VALIDATED",
    description: `Validation de la livraison ${delivery.numero}`,
    entityType: "Livraison",
    entityId: delivery.id,
    userId,
  });

  return delivery;
};

const cancelDelivery = async (id) => {
  return await prisma.livraison.update({
    where: { id },
    data: {
      statut: "ANNULEE",
    },
  });
};

module.exports = {
  getAllDeliveries,
  getDeliveryById,
  createDelivery,
  updateDelivery,
  validateDelivery,
  cancelDelivery,
};
