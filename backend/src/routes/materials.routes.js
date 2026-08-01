const express = require("express");

const router = express.Router();

const materialsController = require("../controllers/materials.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, materialsController.getAllMaterials);
router.get(
  "/alerts/low-stock",
  protect,
  materialsController.getLowStockMaterials,
);
router.get("/:id", protect, materialsController.getMaterialById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "MAGASINIER"),
  materialsController.createMaterial,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "MAGASINIER"),
  materialsController.updateMaterial,
);

router.patch(
  "/:id/stock-min",
  protect,
  authorize("ADMIN", "MAGASINIER"),
  materialsController.updateStockMin,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  materialsController.deleteMaterial,
);

module.exports = router;
