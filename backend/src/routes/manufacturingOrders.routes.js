const express = require("express");

const router = express.Router();

const controller = require("../controllers/manufacturingOrders.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, controller.getAllOF);
router.get("/:id/progress", protect, controller.getOFProgress);
router.get("/:id/fiche", protect, controller.getOFById);
router.get("/:id", protect, controller.getOFById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  controller.createOF,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  controller.updateOF,
);

router.patch(
  "/:id/status",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  controller.updateOFStatus,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  controller.deleteOF,
);

module.exports = router;
