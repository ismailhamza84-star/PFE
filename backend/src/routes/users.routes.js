const express = require("express");

const router = express.Router();

const usersController = require("../controllers/users.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, authorize("ADMIN"), usersController.getAllUsers);
router.get("/:id", protect, authorize("ADMIN"), usersController.getUserById);

router.post("/", protect, authorize("ADMIN"), usersController.createUser);

router.put("/:id", protect, authorize("ADMIN"), usersController.updateUser);

router.delete("/:id", protect, authorize("ADMIN"), usersController.deleteUser);

module.exports = router;
