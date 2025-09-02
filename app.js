const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {

    try {
        const {tituloLivro, autorLivro, anoLivro} = req.query;

        //ler o arquivo json
        const data = fs.readFileSync('./livros.json', 'utf-8');

        //conversão de json em objeto js

        let livros = JSON.parse(data);

        if (tituloLivro) {

            livros = livros.filter(livro => livro.titulo.toLowerCase().includes(tituloLivro.toLowerCase()));

        } //para filtrar os livros com um determinado titulo (ignorando maiúsculas/minúsculas).  

        
        if (autorLivro) {

            livros = livros.filter(livro => livro.autor.toLowerCase().includes(autorLivro.toLowerCase()));

        } //para filtrar os livros de um determinado autor (ignorando maiúsculas/minúsculas).
    
        if (anoLivro) {

            livros = livros.filter(livro => livro.ano>=anoLivro);

        } // para filtrar os livros a partir de um determinado ano.
    
        //filter:filtra os dados que não correspondem a condição.
        


        res.status(200).json(livros);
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