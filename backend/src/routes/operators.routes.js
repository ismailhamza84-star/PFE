const express = require("express");

const router = express.Router();

const operatorsController = require("../controllers/operators.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, operatorsController.getAllOperators);
router.get("/:id/planning", protect, operatorsController.getOperatorPlanning);
router.get("/:id", protect, operatorsController.getOperatorById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operatorsController.createOperator,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  operatorsController.updateOperator,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  operatorsController.deleteOperator,
);

module.exports = router;
