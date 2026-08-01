const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(__dirname, "../.env.test"),
});

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in .env.test");
}

if (!process.env.DATABASE_URL.includes("test")) {
  throw new Error(
    "Safety error: test DATABASE_URL must contain the word 'test'",
  );
}
