const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/eventos", (req, res) => {

    try {
        const {dataEvento} = req.query;

        //ler o arquivo json
        const data = fs.readFileSync('./eventos.json', 'utf-8');

        //conversão de json em objeto js

        let eventos = JSON.parse(data);

        if (dataEvento) {

            eventos = eventos.filter(evento => evento.data <= dataEvento);

        } //filtra as datas pelos dados fornecidos via query

        //filter:filtra os dados que não correspondem a condição.
        


        res.status(200).json(eventos);
        //status 200 com os eventos daquela data.

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor!");
    }

    //status 500 em caso erro de leitura.
});

app.listen(PORT, () => {
    console.log(`Servidor rodado em HTTP://localhost:${PORT}`);
});