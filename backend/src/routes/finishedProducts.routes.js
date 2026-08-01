const express = require("express");

const router = express.Router();

const controller = require("../controllers/finishedProducts.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, controller.getAllFinishedProducts);
router.get("/of/:ofId", protect, controller.getFinishedProductsByOF);
router.get("/:id", protect, controller.getFinishedProductById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "MAGASINIER"),
  controller.createFinishedProduct,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "MAGASINIER"),
  controller.updateFinishedProduct,
);

router.patch(
  "/:id/status",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "MAGASINIER"),
  controller.updateFinishedProductStatus,
);

module.exports = router;
