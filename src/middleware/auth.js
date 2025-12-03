const jwt = require("jsonwebtoken");

// Middleware simples pra validar token
module.exports = (req, res, next) => {
  const auth = req.headers.authorization;

  if (!auth) return res.status(401).json({ msg: "Token não enviado" });

  const token = auth.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "segredo");
    req.usuario = decoded; // salva id do usuário
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token inválido" });
  }
};