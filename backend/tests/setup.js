const { prisma } = require("./helpers/db");

afterAll(async () => {
  await prisma.$disconnect();
});
