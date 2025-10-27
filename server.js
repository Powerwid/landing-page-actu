const express = require("express");
const path = require("path");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Conexión MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error("❌ Error al conectar con MySQL:", err);
        return;
    }
    console.log("✅ Conectado a MySQL");
});

// ✅ Servir frontend desde la raíz del proyecto
app.use(express.static(__dirname));

// ✅ Ruta principal para cargar index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Ruta para guardar leads
app.post("/save-lead", (req, res) => {
    const { nombre, apellido, email, telefono, departamento, empresa } = req.body;

    const query = `INSERT INTO leads (nombre, apellido, email, telefono, departamento, empresa) 
                   VALUES (?, ?, ?, ?, ?, ?)`;

    db.query(query, [nombre, apellido, email, telefono, departamento, empresa], (err, result) => {
        if (err) {
            console.error("❌ Error al guardar:", err);
            return res.status(500).json({ message: "❌ Error guardando datos" });
        }
        res.json({ message: "✅ Datos enviados correctamente" });
    });
});

// ✅ Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
});
