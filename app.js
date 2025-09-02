const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {

    try {

        //ler o arquivo json
        const data = fs.readFileSync('./usuarios.json', 'utf-8');

        //conversão de json em objeto js

        let usuarios = JSON.parse(data);


        res.status(200).json(usuarios);


    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodado em HTTP://localhost:${PORT}`);
});