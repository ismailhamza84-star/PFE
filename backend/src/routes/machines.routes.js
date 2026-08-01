const express = require("express");

const router = express.Router();

const machinesController = require("../controllers/machines.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, machinesController.getAllMachines);
router.get(
  "/maintenance/due",
  protect,
  machinesController.getMaintenanceDueMachines,
);
router.get("/:id", protect, machinesController.getMachineById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  machinesController.createMachine,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  machinesController.updateMachine,
);

router.patch(
  "/:id/status",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  machinesController.updateMachineStatus,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  machinesController.deleteMachine,
);

module.exports = router;
