const express = require("express");

const router = express.Router();

const clientsController = require("../controllers/clients.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, clientsController.getAllClients);
router.get("/:id", protect, clientsController.getClientById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "RESPONSABLE"),
  clientsController.createClient,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "RESPONSABLE"),
  clientsController.updateClient,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  clientsController.deleteClient,
);

module.exports = router;
