const { check } =require("express-validator")
const validateResults=require("../utils/handleValidator")

const validatorLoginUserEmail = [
    check("user")
      .exists().withMessage("El campo user es obligatorio")
      .notEmpty().withMessage("El campo user no puede estar vacío")
      .isLength({ min: 3 }).withMessage("El campo user debe tener al menos 3 caracteres"),
  
    check("password")
    .exists().withMessage("El campo password es obligatorio")
    .notEmpty().withMessage("El campo password no puede estar vacío")
    .isLength({ min: 8 }).withMessage("El password debe tener mínimo 8 caracteres")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)
    .withMessage("El password debe contener al menos una mayúscula, una minúscula, un número y un carácter especial"),
  
    (req, res, next) => validateResults(req, res, next)
  ];

module.exports={
    validatorLoginUserEmail
}   