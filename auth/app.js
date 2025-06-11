require("dotenv").config()
const express =require("express")
const cors =require("cors")
const { dbConnectMySql } = require("./config/mysql");

//configurar express para iniciar el servidor
const app = express()

//configurar cors
app.use(cors())

//configurar express para recibir datos en formato json
app.use(express.json())

//configurar el puerto
const port = process.env.PORT || 3000

//configurar las rutas
app.use("/auth/api",require("./routes"))

//iniciar el servidor
app.listen(port, ()=>{
    console.log("Server Online http://localhost:"+port)
})

//conectar a la base de datos
dbConnectMySql();