const express = require("express");
const router = express.Router();

//importar los controladores
const { loginCtrlUserEmail } = require("../controllers/auth");

const {validatorLoginUserEmail} = require("../validators/auth")


router.post("/login", validatorLoginUserEmail, loginCtrlUserEmail )

module.exports = router;