const express = require("express");
const cors = require("cors");
require("dotenv").config();

const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const usersRoutes = require("./routes/users.routes");
const clientsRoutes = require("./routes/clients.routes");
const projectsRoutes = require("./routes/projects.routes");
const machinesRoutes = require("./routes/machines.routes");
const operatorsRoutes = require("./routes/operators.routes");
const materialsRoutes = require("./routes/materials.routes");
const manufacturingOrdersRoutes = require("./routes/manufacturingOrders.routes");
const operationsRoutes = require("./routes/operations.routes");
const qualityRoutes = require("./routes/quality.routes");
const stockMovementsRoutes = require("./routes/stockMovements.routes");
const finishedProductsRoutes = require("./routes/finishedProducts.routes");
const deliveriesRoutes = require("./routes/deliveries.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const traceabilityRoutes = require("./routes/traceability.routes");
const reportsRoutes = require("./routes/reports.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API MetalPro fonctionne correctement",
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/clients", clientsRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/machines", machinesRoutes);
app.use("/api/operators", operatorsRoutes);
app.use("/api/materials", materialsRoutes);
app.use("/api/of", manufacturingOrdersRoutes);
app.use("/api/operations", operationsRoutes);
app.use("/api/quality", qualityRoutes);
app.use("/api/stock-movements", stockMovementsRoutes);
app.use("/api/finished-products", finishedProductsRoutes);
app.use("/api/deliveries", deliveriesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/traceability", traceabilityRoutes);
app.use("/api/reports", reportsRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Route introuvable",
  });
});

module.exports = app;
