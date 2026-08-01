const express = require("express");

const router = express.Router();

const projectsController = require("../controllers/projects.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", protect, projectsController.getAllProjects);
router.get(
  "/client/:clientId",
  protect,
  projectsController.getProjectsByClient,
);
router.get("/:id", protect, projectsController.getProjectById);

router.post(
  "/",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "RESPONSABLE"),
  projectsController.createProject,
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER", "RESPONSABLE"),
  projectsController.updateProject,
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN", "CHEF_ATELIER"),
  projectsController.deleteProject,
);

module.exports = router;
