const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const mockUser = {
  username: "admin@example.com",
  password: "123456",
  token: "fake-jwt-token-123456",
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === mockUser.username && password === mockUser.password) {
    return res.status(200).json({ token: mockUser.token });
  }

  return res.status(401).json({ message: "Usuário ou senha inválidos." });
});

app.listen(PORT, () => {
  console.log("🚀 Backend rodando em http://localhost:${PORT}");
});
