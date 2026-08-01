const express = require("express");

const router = express.Router();

const qualityController = require("../controllers/quality.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/controls", protect, qualityController.getAllControls);
router.get("/controls/:id", protect, qualityController.getControlById);

router.post(
  "/operations/:operationId/control",
  protect,
  authorize("ADMIN", "QUALITE", "CHEF_ATELIER"),
  qualityController.createControl,
);

router.put(
  "/controls/:id",
  protect,
  authorize("ADMIN", "QUALITE"),
  qualityController.updateControl,
);

router.post(
  "/controls/:id/nonconformity",
  protect,
  authorize("ADMIN", "QUALITE"),
  qualityController.createNonConformity,
);

router.patch(
  "/nonconformities/:id/close",
  protect,
  authorize("ADMIN", "QUALITE", "CHEF_ATELIER"),
  qualityController.closeNonConformity,
);

module.exports = router;
