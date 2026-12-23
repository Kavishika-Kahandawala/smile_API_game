const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

// The key that signs login tokens. It lives in .env, never in the code.
const jwt_secret = process.env.JWT_SECRET;

if (!jwt_secret) {
  throw new Error(
    "JWT_SECRET is missing. Copy .env.example to .env and add a long random key."
  );
}

module.exports = jwt_secret;
