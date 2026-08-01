const machinesService = require("../services/machines.service");

const getAllMachines = async (req, res) => {
  try {
    const machines = await machinesService.getAllMachines();
    res.json(machines);
  } catch (error) {
    res.status(500).json({ message: "Erreur machines", error: error.message });
  }
};

const getMachineById = async (req, res) => {
  try {
    const machine = await machinesService.getMachineById(Number(req.params.id));

    if (!machine) {
      return res.status(404).json({ message: "Machine introuvable" });
    }

    res.json(machine);
  } catch (error) {
    res.status(500).json({ message: "Erreur machine", error: error.message });
  }
};

const createMachine = async (req, res) => {
  try {
    if (!req.body.code || !req.body.nom) {
      return res.status(400).json({
        message: "Code et nom machine sont obligatoires",
      });
    }

    const machine = await machinesService.createMachine(req.body);

    res.status(201).json({
      message: "Machine créée avec succès",
      data: machine,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur création machine", error: error.message });
  }
};

const updateMachine = async (req, res) => {
  try {
    const machine = await machinesService.updateMachine(
      Number(req.params.id),
      req.body,
    );

    res.json({
      message: "Machine modifiée avec succès",
      data: machine,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur modification machine", error: error.message });
  }
};

const updateMachineStatus = async (req, res) => {
  try {
    const machine = await machinesService.updateMachineStatus(
      Number(req.params.id),
      req.body.statut,
    );

    res.json({
      message: "Statut machine modifié avec succès",
      data: machine,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur statut machine", error: error.message });
  }
};

const deleteMachine = async (req, res) => {
  try {
    const machine = await machinesService.deleteMachine(Number(req.params.id));

    res.json({
      message: "Machine désactivée avec succès",
      data: machine,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur suppression machine", error: error.message });
  }
};

const getMaintenanceDueMachines = async (req, res) => {
  try {
    const machines = await machinesService.getMaintenanceDueMachines();
    res.json(machines);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur maintenance", error: error.message });
  }
};

module.exports = {
  getAllMachines,
  getMachineById,
  createMachine,
  updateMachine,
  updateMachineStatus,
  deleteMachine,
  getMaintenanceDueMachines,
};
