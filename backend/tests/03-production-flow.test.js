const request = require("supertest");
const app = require("../src/app");
const { resetDatabase } = require("./helpers/db");
const { createAdminAndLogin, authHeader } = require("./helpers/auth");
const { createFullScenario } = require("./helpers/scenario");

describe("03 - Complete Production Flow", () => {
  let token;
  let headers;

  beforeEach(async () => {
    await resetDatabase();
    const auth = await createAdminAndLogin();
    token = auth.token;
    headers = authHeader(token);
  });

  test("Full industrial workflow should work", async () => {
    const scenario = await createFullScenario(token);

    expect(scenario.client.id).toBeDefined();
    expect(scenario.project.id).toBeDefined();
    expect(scenario.machine.id).toBeDefined();
    expect(scenario.operator.id).toBeDefined();
    expect(scenario.material.id).toBeDefined();
    expect(scenario.of.id).toBeDefined();
    expect(scenario.operation.id).toBeDefined();

    const startRes = await request(app)
      .patch(`/api/operations/${scenario.operation.id}/start`)
      .set(headers);

    expect(startRes.statusCode).toBe(200);
    expect(startRes.body.data.statut).toBe("EN_COURS");

    const finishRes = await request(app)
      .patch(`/api/operations/${scenario.operation.id}/finish`)
      .set(headers);

    expect(finishRes.statusCode).toBe(200);
    expect(finishRes.body.data.statut).toBe("TERMINEE");

    const progressRes = await request(app)
      .get(`/api/of/${scenario.of.id}/progress`)
      .set(headers);

    expect(progressRes.statusCode).toBe(200);
    expect(progressRes.body.avancement).toBe(100);

    const qualityRes = await request(app)
      .post(`/api/quality/operations/${scenario.operation.id}/control`)
      .set(headers)
      .send({
        resultat: "CONFORME",
        remarques: "Pièce conforme au plan",
      });

    expect(qualityRes.statusCode).toBe(201);
    expect(qualityRes.body.data.resultat).toBe("CONFORME");

    const stockInRes = await request(app)
      .post("/api/stock-movements/in")
      .set(headers)
      .send({
        matiereId: scenario.material.id,
        quantite: 50,
        motif: "Achat matière",
        referenceDocument: "BL-TEST-001",
        fournisseur: "Supplier Test",
      });

    expect(stockInRes.statusCode).toBe(201);
    expect(stockInRes.body.data.type).toBe("ENTREE");

    const stockOutRes = await request(app)
      .post("/api/stock-movements/out")
      .set(headers)
      .send({
        matiereId: scenario.material.id,
        quantite: 20,
        motif: "Consommation production",
        ordreFabricationId: scenario.of.id,
      });

    expect(stockOutRes.statusCode).toBe(201);
    expect(stockOutRes.body.data.type).toBe("SORTIE");

    const stockOutTooMuchRes = await request(app)
      .post("/api/stock-movements/out")
      .set(headers)
      .send({
        matiereId: scenario.material.id,
        quantite: 999999,
        motif: "Sortie impossible",
        ordreFabricationId: scenario.of.id,
      });

    expect(stockOutTooMuchRes.statusCode).toBe(500);
    expect(stockOutTooMuchRes.body.error).toBe("Stock insuffisant");

    const productRes = await request(app)
      .post("/api/finished-products")
      .set(headers)
      .send({
        code: "PF-TEST-001",
        designation: "Produit fini test",
        quantite: 1,
        statut: "EN_STOCK",
        emplacement: "Zone PF",
        ordreFabricationId: scenario.of.id,
      });

    expect(productRes.statusCode).toBe(201);
    const product = productRes.body.data;

    const deliveryRes = await request(app)
      .post("/api/deliveries")
      .set(headers)
      .send({
        clientId: scenario.client.id,
        dateLivraison: "2026-08-15",
        remarques: "Livraison test",
        produits: [
          {
            produitFiniId: product.id,
            quantite: 1,
          },
        ],
      });

    expect(deliveryRes.statusCode).toBe(201);
    const delivery = deliveryRes.body.data;

    const validateDeliveryRes = await request(app)
      .patch(`/api/deliveries/${delivery.id}/validate`)
      .set(headers);

    expect(validateDeliveryRes.statusCode).toBe(200);
    expect(validateDeliveryRes.body.data.statut).toBe("VALIDEE");

    const productAfterDeliveryRes = await request(app)
      .get(`/api/finished-products/${product.id}`)
      .set(headers);

    expect(productAfterDeliveryRes.statusCode).toBe(200);
    expect(productAfterDeliveryRes.body.statut).toBe("EXPEDIE");

    const traceRes = await request(app)
      .get(`/api/traceability/of/${scenario.of.id}`)
      .set(headers);

    expect(traceRes.statusCode).toBe(200);
    expect(Array.isArray(traceRes.body)).toBe(true);
    expect(traceRes.body.length).toBeGreaterThan(0);
  });
});
