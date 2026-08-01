const request = require("supertest");
const app = require("../src/app");
const { resetDatabase } = require("./helpers/db");
const { createAdminAndLogin, authHeader } = require("./helpers/auth");

describe("02 - Master Data APIs", () => {
  let token;
  let headers;

  beforeEach(async () => {
    await resetDatabase();
    const auth = await createAdminAndLogin();
    token = auth.token;
    headers = authHeader(token);
  });

  test("Clients CRUD should work", async () => {
    const createRes = await request(app)
      .post("/api/clients")
      .set(headers)
      .send({
        nom: "Client Master",
        email: "client.master@test.com",
        telephone: "55123456",
        adresse: "Tunis",
      });

    expect(createRes.statusCode).toBe(201);
    const clientId = createRes.body.data.id;

    const listRes = await request(app).get("/api/clients").set(headers);
    expect(listRes.statusCode).toBe(200);
    expect(Array.isArray(listRes.body)).toBe(true);

    const oneRes = await request(app)
      .get(`/api/clients/${clientId}`)
      .set(headers);
    expect(oneRes.statusCode).toBe(200);
    expect(oneRes.body.id).toBe(clientId);

    const updateRes = await request(app)
      .put(`/api/clients/${clientId}`)
      .set(headers)
      .send({
        nom: "Client Master Updated",
        email: "updated@test.com",
        telephone: "55999999",
        adresse: "Sfax",
      });

    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.data.nom).toBe("Client Master Updated");

    const deleteRes = await request(app)
      .delete(`/api/clients/${clientId}`)
      .set(headers);

    expect(deleteRes.statusCode).toBe(200);
    expect(deleteRes.body.data.actif).toBe(false);
  });

  test("Projects CRUD linked to Client should work", async () => {
    const clientRes = await request(app)
      .post("/api/clients")
      .set(headers)
      .send({
        nom: "Client Projet",
        email: "client.projet@test.com",
      });

    const clientId = clientRes.body.data.id;

    const projectRes = await request(app)
      .post("/api/projects")
      .set(headers)
      .send({
        nom: "Projet Test",
        description: "Description projet test",
        clientId,
      });

    expect(projectRes.statusCode).toBe(201);
    const projectId = projectRes.body.data.id;

    const listRes = await request(app).get("/api/projects").set(headers);
    expect(listRes.statusCode).toBe(200);

    const byClientRes = await request(app)
      .get(`/api/projects/client/${clientId}`)
      .set(headers);

    expect(byClientRes.statusCode).toBe(200);
    expect(byClientRes.body.length).toBeGreaterThan(0);

    const updateRes = await request(app)
      .put(`/api/projects/${projectId}`)
      .set(headers)
      .send({
        nom: "Projet Test Updated",
        description: "Updated",
        statut: "EN_COURS",
        avancement: 20,
        clientId,
      });

    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.data.nom).toBe("Projet Test Updated");
  });

  test("Machines API should work", async () => {
    const createRes = await request(app)
      .post("/api/machines")
      .set(headers)
      .send({
        code: "M-TEST-001",
        nom: "Machine Test",
        type: "Débitage",
        statut: "OPERATIONNELLE",
      });

    expect(createRes.statusCode).toBe(201);
    const machineId = createRes.body.data.id;

    const listRes = await request(app).get("/api/machines").set(headers);
    expect(listRes.statusCode).toBe(200);

    const statusRes = await request(app)
      .patch(`/api/machines/${machineId}/status`)
      .set(headers)
      .send({
        statut: "MAINTENANCE",
      });

    expect(statusRes.statusCode).toBe(200);
    expect(statusRes.body.data.statut).toBe("MAINTENANCE");
  });

  test("Operators API should work", async () => {
    const createRes = await request(app)
      .post("/api/operators")
      .set(headers)
      .send({
        matricule: "OP-MASTER-001",
        nom: "Operator",
        prenom: "Master",
        specialite: "SOUDURE",
      });

    expect(createRes.statusCode).toBe(201);
    const operatorId = createRes.body.data.id;

    const oneRes = await request(app)
      .get(`/api/operators/${operatorId}`)
      .set(headers);

    expect(oneRes.statusCode).toBe(200);

    const planningRes = await request(app)
      .get(`/api/operators/${operatorId}/planning`)
      .set(headers);

    expect(planningRes.statusCode).toBe(200);
    expect(Array.isArray(planningRes.body)).toBe(true);
  });

  test("Materials API should work", async () => {
    const createRes = await request(app)
      .post("/api/materials")
      .set(headers)
      .send({
        reference: "MAT-TEST-001",
        designation: "Matière Test",
        categorie: "IPE",
        unite: "m",
        stockActuel: 5,
        seuilMin: 10,
        emplacement: "Zone Test",
      });

    expect(createRes.statusCode).toBe(201);
    const materialId = createRes.body.data.id;

    const lowStockRes = await request(app)
      .get("/api/materials/alerts/low-stock")
      .set(headers);

    expect(lowStockRes.statusCode).toBe(200);
    expect(lowStockRes.body.length).toBeGreaterThan(0);

    const stockMinRes = await request(app)
      .patch(`/api/materials/${materialId}/stock-min`)
      .set(headers)
      .send({
        seuilMin: 2,
      });

    expect(stockMinRes.statusCode).toBe(200);
    expect(stockMinRes.body.data.seuilMin).toBe(2);
  });
});
