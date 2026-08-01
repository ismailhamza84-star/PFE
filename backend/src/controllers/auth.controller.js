const authService = require("../services/auth.service");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email et mot de passe sont obligatoires",
      });
    }

    const result = await authService.login(email, password);

    res.json({
      message: "Connexion réussie",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    res.status(401).json({
      message: "Erreur de connexion",
      error: error.message,
    });
  }
};

const me = async (req, res) => {
  try {
    const user = await authService.getMe(req.user.id);

    res.json({
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du profil",
      error: error.message,
    });
  }
};

module.exports = {
  login,
  me,
};
