const express = require("express");

const router = express.Router();

const deliveriesController = require("../controllers/deliveries.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, deliveriesController.getAllDeliveries);
router.get("/:id", protect, deliveriesController.getDeliveryById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "MAGASINIER", "CHEF_ATELIER"),
  deliveriesController.createDelivery,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "MAGASINIER", "CHEF_ATELIER"),
  deliveriesController.updateDelivery,
);

router.patch(
  "/:id/validate",
  protect,
  authorize("ADMIN", "MAGASINIER", "CHEF_ATELIER"),
  deliveriesController.validateDelivery,
);

router.patch(
  "/:id/cancel",
  protect,
  authorize("ADMIN", "MAGASINIER"),
  deliveriesController.cancelDelivery,
);

module.exports = router;
