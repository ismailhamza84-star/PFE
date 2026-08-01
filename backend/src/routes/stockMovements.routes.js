const express = require("express");

const router = express.Router();

const stockController = require("../controllers/stockMovements.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, stockController.getAllMovements);
router.get(
  "/material/:materialId",
  protect,
  stockController.getMovementsByMaterial,
);
router.get(
  "/of/:ofId/consumption",
  protect,
  stockController.getMaterialConsumptionByOF,
);
router.get("/:id", protect, stockController.getMovementById);

router.post(
  "/in",
  protect,
  authorize("ADMIN", "MAGASINIER"),
  stockController.stockIn,
);

router.post(
  "/out",
  protect,
  authorize("ADMIN", "MAGASINIER", "CHEF_ATELIER"),
  stockController.stockOut,
);

module.exports = router;
