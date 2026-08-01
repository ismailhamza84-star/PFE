const usersService = require("../services/users.service");

const getAllUsers = async (req, res) => {
  try {
    const users = await usersService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des utilisateurs",
      error: error.message,
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const user = await usersService.getUserById(id);

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable",
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de l'utilisateur",
      error: error.message,
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { nom, email, password } = req.body;

    if (!nom || !email || !password) {
      return res.status(400).json({
        message: "Nom, email et mot de passe sont obligatoires",
      });
    }

    const user = await usersService.createUser(req.body);

    res.status(201).json({
      message: "Utilisateur créé avec succès",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création de l'utilisateur",
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const user = await usersService.updateUser(id, req.body);

    res.json({
      message: "Utilisateur modifié avec succès",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification de l'utilisateur",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const user = await usersService.deleteUser(id);

    res.json({
      message: "Utilisateur désactivé avec succès",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la désactivation de l'utilisateur",
      error: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
