const express = require("express");

const router = express.Router();

const operationsController = require("../controllers/operations.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, operationsController.getAllOperations);
router.get(
  "/operator/:operatorId",
  protect,
  operationsController.getOperationsByOperator,
);
router.get("/:id", protect, operationsController.getOperationById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operationsController.createOperation,
);

router.post(
  "/of/:ofId",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operationsController.createOperationForOF,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operationsController.updateOperation,
);

router.patch(
  "/:id/start",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "OPERATEUR"),
  operationsController.startOperation,
);

router.patch(
  "/:id/finish",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "OPERATEUR"),
  operationsController.finishOperation,
);

router.patch(
  "/:id/status",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operationsController.updateOperationStatus,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operationsController.deleteOperation,
);

module.exports = router;
