const request = require("supertest");
const app = require("../src/app");
const { resetDatabase } = require("./helpers/db");
const {
  createAdminAndLogin,
  createUserDirect,
  authHeader,
} = require("./helpers/auth");

describe("01 - Health, Auth and Users", () => {
  beforeEach(async () => {
    await resetDatabase();
  });

  test("GET / should return API message", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("API MetalPro fonctionne correctement");
  });

  test("GET /api/health should return OK", async () => {
    const res = await request(app).get("/api/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });

  test("GET /api/users without token should be refused", async () => {
    const res = await request(app).get("/api/users");

    expect(res.statusCode).toBe(401);
  });

  test("Admin can login and access /api/auth/me", async () => {
    const { token, user } = await createAdminAndLogin();

    expect(token).toBeDefined();
    expect(user.email).toBe("admin@test.com");
    expect(user.role).toBe("ADMIN");

    const meRes = await request(app).get("/api/auth/me").set(authHeader(token));

    expect(meRes.statusCode).toBe(200);
    expect(meRes.body.user.email).toBe("admin@test.com");
  });

  test("Admin can create a user", async () => {
    const { token } = await createAdminAndLogin();

    const res = await request(app)
      .post("/api/users")
      .set(authHeader(token))
      .send({
        nom: "Qualite",
        prenom: "User",
        email: "qualite@test.com",
        password: "123456",
        role: "QUALITE",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.data.email).toBe("qualite@test.com");
    expect(res.body.data.password).toBeUndefined();
  });

  test("Login with wrong password should fail", async () => {
    await createUserDirect({
      nom: "Admin",
      email: "wrongpass@test.com",
      password: "123456",
      role: "ADMIN",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "wrongpass@test.com",
      password: "wrong-password",
    });

    expect(res.statusCode).toBe(401);
  });
});
