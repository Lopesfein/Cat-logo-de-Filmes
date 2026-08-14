const express = require('express');
const cors = require('cors');

const db = require('./dbconfig');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/filmes', (req, res) => {
    const sql = 'SELECT id, titulo, genero, ano, nota FROM filmes';

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                erro: 'Erro ao buscar filmes'
            });
        }

        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});