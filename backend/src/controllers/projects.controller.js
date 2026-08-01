const projectsService = require("../services/projects.service");

const getAllProjects = async (req, res) => {
  try {
    const projects = await projectsService.getAllProjects();
    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des projets",
      error: error.message,
    });
  }
};

const getProjectById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const project = await projectsService.getProjectById(id);

    if (!project) {
      return res.status(404).json({
        message: "Projet introuvable",
      });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du projet",
      error: error.message,
    });
  }
};

const getProjectsByClient = async (req, res) => {
  try {
    const clientId = Number(req.params.clientId);

    const projects = await projectsService.getProjectsByClient(clientId);

    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des projets du client",
      error: error.message,
    });
  }
};

const createProject = async (req, res) => {
  try {
    const { nom, clientId } = req.body;

    if (!nom) {
      return res.status(400).json({
        message: "Le nom du projet est obligatoire",
      });
    }

    if (!clientId) {
      return res.status(400).json({
        message: "Le client est obligatoire",
      });
    }

    const project = await projectsService.createProject(req.body);

    res.status(201).json({
      message: "Projet créé avec succès",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création du projet",
      error: error.message,
    });
  }
};

const updateProject = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const project = await projectsService.updateProject(id, req.body);

    res.json({
      message: "Projet modifié avec succès",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du projet",
      error: error.message,
    });
  }
};

const deleteProject = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const project = await projectsService.deleteProject(id);

    res.json({
      message: "Projet désactivé avec succès",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la désactivation du projet",
      error: error.message,
    });
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  getProjectsByClient,
  createProject,
  updateProject,
  deleteProject,
};
