const express = require("express");
const router = express.Router();
const topicoController = require("../controllers/topicoController");
const auth = require("../middleware/auth"); // middleware de autenticação

// Todas rotas de tópicos são privadas
router.use(auth);

router.post("/", topicoController.criarTopico);       // Criar novo tópico
router.get("/", topicoController.listarTopicos);      // Listar tópicos do usuário
router.put("/:id", topicoController.atualizarTopico); // Atualizar status do tópico
router.delete("/:id", topicoController.deletarTopico);// Deletar tópico

module.exports = router;
