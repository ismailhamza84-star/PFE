const request = require("supertest");
const app = require("../src/app");
const { resetDatabase } = require("./helpers/db");
const { createAdminAndLogin, authHeader } = require("./helpers/auth");
const { createFullScenario } = require("./helpers/scenario");

describe("04 - Dashboard, Reports and Traceability", () => {
  let token;
  let headers;
  let scenario;

  beforeEach(async () => {
    await resetDatabase();
    const auth = await createAdminAndLogin();
    token = auth.token;
    headers = authHeader(token);
    scenario = await createFullScenario(token);

    await request(app)
      .patch(`/api/operations/${scenario.operation.id}/start`)
      .set(headers);

    await request(app)
      .patch(`/api/operations/${scenario.operation.id}/finish`)
      .set(headers);

    await request(app)
      .post(`/api/quality/operations/${scenario.operation.id}/control`)
      .set(headers)
      .send({
        resultat: "CONFORME",
        remarques: "Contrôle dashboard test",
      });
  });

  test("Dashboard endpoints should work", async () => {
    const summaryRes = await request(app)
      .get("/api/dashboard/summary")
      .set(headers);

    expect(summaryRes.statusCode).toBe(200);
    expect(summaryRes.body.clients).toBeGreaterThanOrEqual(1);
    expect(summaryRes.body.projets).toBeGreaterThanOrEqual(1);
    expect(summaryRes.body.ofTotal).toBeGreaterThanOrEqual(1);

    const ofStatusRes = await request(app)
      .get("/api/dashboard/of-status")
      .set(headers);

    expect(ofStatusRes.statusCode).toBe(200);
    expect(Array.isArray(ofStatusRes.body)).toBe(true);

    const qualityRateRes = await request(app)
      .get("/api/dashboard/quality-rate")
      .set(headers);

    expect(qualityRateRes.statusCode).toBe(200);
    expect(qualityRateRes.body.total).toBeGreaterThanOrEqual(1);

    const stockAlertsRes = await request(app)
      .get("/api/dashboard/stock-alerts")
      .set(headers);

    expect(stockAlertsRes.statusCode).toBe(200);
    expect(Array.isArray(stockAlertsRes.body)).toBe(true);

    const workloadRes = await request(app)
      .get("/api/dashboard/operator-workload")
      .set(headers);

    expect(workloadRes.statusCode).toBe(200);
    expect(Array.isArray(workloadRes.body)).toBe(true);
  });

  test("Reports endpoints should work", async () => {
    const ofReportRes = await request(app)
      .get(`/api/reports/of/${scenario.of.id}`)
      .set(headers);

    expect(ofReportRes.statusCode).toBe(200);
    expect(ofReportRes.body.id).toBe(scenario.of.id);

    const projectReportRes = await request(app)
      .get(`/api/reports/project/${scenario.project.id}`)
      .set(headers);

    expect(projectReportRes.statusCode).toBe(200);
    expect(projectReportRes.body.id).toBe(scenario.project.id);

    const stockReportRes = await request(app)
      .get("/api/reports/stock")
      .set(headers);

    expect(stockReportRes.statusCode).toBe(200);
    expect(Array.isArray(stockReportRes.body)).toBe(true);

    const qualityReportRes = await request(app)
      .get("/api/reports/quality")
      .set(headers);

    expect(qualityReportRes.statusCode).toBe(200);
    expect(Array.isArray(qualityReportRes.body)).toBe(true);
  });

  test("Traceability endpoints should work", async () => {
    const ofTraceRes = await request(app)
      .get(`/api/traceability/of/${scenario.of.id}`)
      .set(headers);

    expect(ofTraceRes.statusCode).toBe(200);
    expect(Array.isArray(ofTraceRes.body)).toBe(true);
    expect(ofTraceRes.body.length).toBeGreaterThan(0);

    const projectTraceRes = await request(app)
      .get(`/api/traceability/project/${scenario.project.id}`)
      .set(headers);

    expect(projectTraceRes.statusCode).toBe(200);
    expect(Array.isArray(projectTraceRes.body)).toBe(true);

    const userTraceRes = await request(app)
      .get(`/api/traceability/user/1`)
      .set(headers);

    expect(userTraceRes.statusCode).toBe(200);
    expect(Array.isArray(userTraceRes.body)).toBe(true);
  });
});
