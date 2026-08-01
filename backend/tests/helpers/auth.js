const request = require("supertest");
const bcrypt = require("bcrypt");
const app = require("../../src/app");
const { prisma } = require("./db");

const createUserDirect = async ({
  nom = "Test",
  prenom = "User",
  email,
  password = "123456",
  role = "ADMIN",
}) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  return await prisma.user.create({
    data: {
      nom,
      prenom,
      email,
      password: hashedPassword,
      role,
      actif: true,
    },
  });
};

const createAdminAndLogin = async () => {
  const email = "admin@test.com";
  const password = "123456";

  await createUserDirect({
    nom: "Admin",
    prenom: "Test",
    email,
    password,
    role: "ADMIN",
  });

  const res = await request(app).post("/api/auth/login").send({
    email,
    password,
  });

  if (res.statusCode !== 200) {
    throw new Error(`Admin login failed: ${JSON.stringify(res.body)}`);
  }

  return {
    token: res.body.token,
    user: res.body.user,
  };
};

const createOperatorAndLogin = async () => {
  const email = "operator@test.com";
  const password = "123456";

  await createUserDirect({
    nom: "Operator",
    prenom: "Test",
    email,
    password,
    role: "OPERATEUR",
  });

  const res = await request(app).post("/api/auth/login").send({
    email,
    password,
  });

  if (res.statusCode !== 200) {
    throw new Error(`Operator login failed: ${JSON.stringify(res.body)}`);
  }

  return {
    token: res.body.token,
    user: res.body.user,
  };
};

const authHeader = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

module.exports = {
  createUserDirect,
  createAdminAndLogin,
  createOperatorAndLogin,
  authHeader,
};
