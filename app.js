const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {

    try {
        const {nomeUsuario} = req.query;

        //ler o arquivo json
        const data = fs.readFileSync('./usuarios.json', 'utf-8');

        //conversão de json em objeto js

        let usuarios = JSON.parse(data);

        if (nomeUsuario) {

            usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nomeUsuario.toLowerCase()));

        } //filtra os usuarios pelo nome fornecido via query

        //filter:filtra os dados que não correspondem a condição.
        //toLowerCase: torna todas as fontes minusculas
        //include:verifica se o texto pesquisado aparece o nome do usuario


        res.status(200).json(usuarios);


    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodado em HTTP://localhost:${PORT}`);
});