const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const auth = require("../middleware/auth"); // middleware de autenticação

// Rota privada
router.use(auth);

router.get("/", dashboardController.dashboard);

module.exports = router;
