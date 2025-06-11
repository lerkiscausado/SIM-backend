const { sequelize } = require("../config/mysql");

const loginCtrlUserEmail = async (req, res) => {
    try {
        const { email, password } = req.body;
        const dataUser = await sequelize.query(`SELECT * FROM users `);
        res.send(dataUser);
    } catch (error) {
        res.status(500).send({ message: "Error al iniciar sesión" });
    }
}

module.exports = { loginCtrlUserEmail }