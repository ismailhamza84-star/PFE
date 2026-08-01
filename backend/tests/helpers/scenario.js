const request = require("supertest");
const app = require("../../src/app");
const { authHeader } = require("./auth");

const getData = (res) => {
  return res.body.data || res.body;
};

const createFullScenario = async (token) => {
  const headers = authHeader(token);

  const clientRes = await request(app).post("/api/clients").set(headers).send({
    nom: "Société Test Construction",
    email: "client@test.com",
    telephone: "55223344",
    adresse: "Sfax, Tunisie",
  });

  expect(clientRes.statusCode).toBe(201);
  const client = getData(clientRes);

  const projectRes = await request(app)
    .post("/api/projects")
    .set(headers)
    .send({
      nom: "Projet Charpente Test",
      description: "Projet de test automatisé",
      statut: "EN_COURS",
      dateDebut: "2026-08-01",
      dateFinPrevue: "2026-09-01",
      avancement: 0,
      clientId: client.id,
    });

  expect(projectRes.statusCode).toBe(201);
  const project = getData(projectRes);

  const machineRes = await request(app)
    .post("/api/machines")
    .set(headers)
    .send({
      code: "M-CNC-TEST",
      nom: "Machine CNC Test",
      type: "Débitage",
      statut: "OPERATIONNELLE",
      dateProchaineMaintenance: "2026-09-01",
    });

  expect(machineRes.statusCode).toBe(201);
  const machine = getData(machineRes);

  const operatorRes = await request(app)
    .post("/api/operators")
    .set(headers)
    .send({
      matricule: "OP-TEST",
      nom: "Ahmed",
      prenom: "Test",
      telephone: "55111111",
      email: "operator.scenario@test.com",
      specialite: "DEBIT",
    });

  expect(operatorRes.statusCode).toBe(201);
  const operator = getData(operatorRes);

  const materialRes = await request(app)
    .post("/api/materials")
    .set(headers)
    .send({
      reference: "IPE-TEST",
      designation: "Poutre IPE Test",
      categorie: "IPE",
      unite: "m",
      stockActuel: 100,
      seuilMin: 10,
      emplacement: "Zone A",
    });

  expect(materialRes.statusCode).toBe(201);
  const material = getData(materialRes);

  const ofRes = await request(app).post("/api/of").set(headers).send({
    designation: "Poutre HEA Test",
    description: "OF de test",
    quantite: 5,
    priorite: "HAUTE",
    dateDebutPrevue: "2026-08-01",
    dateFinPrevue: "2026-08-10",
    projetId: project.id,
  });

  expect(ofRes.statusCode).toBe(201);
  const of = getData(ofRes);

  const operationRes = await request(app)
    .post("/api/operations")
    .set(headers)
    .send({
      type: "DEBIT",
      ordre: 1,
      description: "Coupe profilé test",
      dureeEstimee: 2,
      dateDebutPrevue: "2026-08-01",
      dateFinPrevue: "2026-08-01",
      ordreFabricationId: of.id,
      operateurId: operator.id,
      machineId: machine.id,
    });

  expect(operationRes.statusCode).toBe(201);
  const operation = getData(operationRes);

  return {
    client,
    project,
    machine,
    operator,
    material,
    of,
    operation,
  };
};

module.exports = {
  createFullScenario,
};
