const clientsService = require("../services/clients.service");

const getAllClients = async (req, res) => {
  try {
    const clients = await clientsService.getAllClients();
    res.json(clients);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des clients",
      error: error.message,
    });
  }
};

const getClientById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const client = await clientsService.getClientById(id);

    if (!client) {
      return res.status(404).json({
        message: "Client introuvable",
      });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du client",
      error: error.message,
    });
  }
};

const createClient = async (req, res) => {
  try {
    const { nom } = req.body;

    if (!nom) {
      return res.status(400).json({
        message: "Le nom du client est obligatoire",
      });
    }

    const client = await clientsService.createClient(req.body);

    res.status(201).json({
      message: "Client créé avec succès",
      data: client,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la création du client",
      error: error.message,
    });
  }
};

const updateClient = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const client = await clientsService.updateClient(id, req.body);

    res.json({
      message: "Client modifié avec succès",
      data: client,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la modification du client",
      error: error.message,
    });
  }
};

const deleteClient = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const client = await clientsService.deleteClient(id);

    res.json({
      message: "Client désactivé avec succès",
      data: client,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la désactivation du client",
      error: error.message,
    });
  }
};

module.exports = {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
};
