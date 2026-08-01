const request = require("supertest");
const app = require("../src/app");
const { resetDatabase } = require("./helpers/db");
const {
  createAdminAndLogin,
  createOperatorAndLogin,
  authHeader,
} = require("./helpers/auth");

describe("05 - Security and Roles", () => {
  beforeEach(async () => {
    await resetDatabase();
  });

  test("Invalid token should be refused", async () => {
    const res = await request(app).get("/api/dashboard/summary").set({
      Authorization: "Bearer invalid-token",
    });

    expect(res.statusCode).toBe(401);
  });

  test("OPERATEUR cannot create machine", async () => {
    const { token } = await createOperatorAndLogin();

    const res = await request(app)
      .post("/api/machines")
      .set(authHeader(token))
      .send({
        code: "M-SEC-001",
        nom: "Machine Security",
        type: "Test",
        statut: "OPERATIONNELLE",
      });

    expect(res.statusCode).toBe(403);
  });

  test("ADMIN can create machine", async () => {
    const { token } = await createAdminAndLogin();

    const res = await request(app)
      .post("/api/machines")
      .set(authHeader(token))
      .send({
        code: "M-SEC-ADMIN",
        nom: "Machine Admin",
        type: "Test",
        statut: "OPERATIONNELLE",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.data.code).toBe("M-SEC-ADMIN");
  });

  test("Route not found should return 404", async () => {
    const res = await request(app).get("/api/unknown-route");

    expect(res.statusCode).toBe(404);
  });
});
