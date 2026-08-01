const prisma = require("../config/prisma");

const createAutomaticTrace = async ({
  action,
  description,
  entityType,
  entityId,
  userId,
  projetId,
  ordreFabricationId,
}) => {
  try {
    return await prisma.traceAction.create({
      data: {
        action,
        description,
        entityType,
        entityId: entityId ? Number(entityId) : null,
        userId: userId ? Number(userId) : null,
        projetId: projetId ? Number(projetId) : null,
        ordreFabricationId: ordreFabricationId
          ? Number(ordreFabricationId)
          : null,
      },
    });
  } catch (error) {
    console.error("Erreur création trace:", error.message);
    return null;
  }
};

module.exports = {
  createAutomaticTrace,
};
