const prisma = require("../config/prisma");

const getAllMaterials = async () => {
  return await prisma.matierePremiere.findMany({
    where: { actif: true },
    orderBy: { createdAt: "desc" },
  });
};

const getMaterialById = async (id) => {
  return await prisma.matierePremiere.findUnique({
    where: { id },
    include: {
      mouvements: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
};

const createMaterial = async (data) => {
  return await prisma.matierePremiere.create({
    data: {
      reference: data.reference,
      designation: data.designation,
      categorie: data.categorie || "AUTRE",
      unite: data.unite || "kg",
      stockActuel: Number(data.stockActuel || 0),
      seuilMin: Number(data.seuilMin || 0),
      emplacement: data.emplacement,
    },
  });
};

const updateMaterial = async (id, data) => {
  return await prisma.matierePremiere.update({
    where: { id },
    data: {
      reference: data.reference,
      designation: data.designation,
      categorie: data.categorie,
      unite: data.unite,
      stockActuel:
        data.stockActuel !== undefined ? Number(data.stockActuel) : undefined,
      seuilMin: data.seuilMin !== undefined ? Number(data.seuilMin) : undefined,
      emplacement: data.emplacement,
    },
  });
};

const updateStockMin = async (id, seuilMin) => {
  return await prisma.matierePremiere.update({
    where: { id },
    data: {
      seuilMin: Number(seuilMin),
    },
  });
};

const deleteMaterial = async (id) => {
  return await prisma.matierePremiere.update({
    where: { id },
    data: { actif: false },
  });
};

const getLowStockMaterials = async () => {
  const materials = await prisma.matierePremiere.findMany({
    where: { actif: true },
  });

  return materials.filter(
    (material) => material.stockActuel <= material.seuilMin,
  );
};

module.exports = {
  getAllMaterials,
  getMaterialById,
  createMaterial,
  updateMaterial,
  updateStockMin,
  deleteMaterial,
  getLowStockMaterials,
};
