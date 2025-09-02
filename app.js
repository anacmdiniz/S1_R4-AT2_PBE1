const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {

    try {
        const { pagina } = req.params;

        //ler o arquivo json
        const data = fs.readFileSync('./produtos.json', 'utf-8');

        //conversão de json em objeto js

        let produtos = JSON.parse(data);

        if (pagina == 1) {

            produtos = produtos.slice(0, 10); //O índice de base 0 do qual a seleção começa. Se for um número positivo, a contagem começa do início do array.

        }
        if (pagina == 2) {

            produtos = produtos.slice(10, 20);

        }
        if (pagina == 3) {

            produtos = produtos.slice(20, 30);

        }

        if (pagina >= 4) {

            res.status(404).send("Página não encontrada");
        } //se a página informada não existir, retorna status 404

        res.status(200).json(produtos);
        //status 200 com os produtos

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor!");
    }

    //status 500 em caso erro de leitura.
});

app.listen(PORT, () => {
    console.log(`Servidor rodado em HTTP://localhost:${PORT}`);
});