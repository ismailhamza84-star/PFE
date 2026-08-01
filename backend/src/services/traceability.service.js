const prisma = require("../config/prisma");

const createTrace = async (data) => {
  return await prisma.traceAction.create({
    data: {
      action: data.action,
      description: data.description,
      entityType: data.entityType,
      entityId: data.entityId ? Number(data.entityId) : null,
      userId: data.userId ? Number(data.userId) : null,
      projetId: data.projetId ? Number(data.projetId) : null,
      ordreFabricationId: data.ordreFabricationId
        ? Number(data.ordreFabricationId)
        : null,
    },
  });
};

const getTracesByOF = async (ofId) => {
  return await prisma.traceAction.findMany({
    where: {
      ordreFabricationId: ofId,
    },
    include: {
      user: true,
      projet: true,
      ordreFabrication: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getTracesByProject = async (projectId) => {
  const ordres = await prisma.ordreFabrication.findMany({
    where: {
      projetId: projectId,
    },
    select: {
      id: true,
    },
  });

  const ordreIds = ordres.map((of) => of.id);

  return await prisma.traceAction.findMany({
    where: {
      OR: [
        {
          projetId: projectId,
        },
        {
          ordreFabricationId: {
            in: ordreIds,
          },
        },
      ],
    },
    include: {
      user: true,
      projet: true,
      ordreFabrication: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getTracesByUser = async (userId) => {
  return await prisma.traceAction.findMany({
    where: {
      userId,
    },
    include: {
      user: true,
      projet: true,
      ordreFabrication: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

module.exports = {
  createTrace,
  getTracesByOF,
  getTracesByProject,
  getTracesByUser,
};
