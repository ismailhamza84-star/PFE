const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const resetDatabase = async () => {
  const databaseUrl = process.env.DATABASE_URL || "";

  if (!databaseUrl.includes("test")) {
    throw new Error("Refusing to reset a non-test database");
  }

  await prisma.traceAction.deleteMany();
  await prisma.livraisonProduit.deleteMany();
  await prisma.livraison.deleteMany();
  await prisma.produitFini.deleteMany();
  await prisma.mouvementStock.deleteMany();
  await prisma.nonConformite.deleteMany();
  await prisma.controleQualite.deleteMany();
  await prisma.operationProduction.deleteMany();
  await prisma.ordreFabrication.deleteMany();
  await prisma.machine.deleteMany();
  await prisma.operateur.deleteMany();
  await prisma.matierePremiere.deleteMany();
  await prisma.projet.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();
};

module.exports = {
  prisma,
  resetDatabase,
};
