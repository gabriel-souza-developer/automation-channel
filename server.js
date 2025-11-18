const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// POST /send
const TOKEN = "";

app.post("/send", async (req, res) => {
    const { canal, texto } = req.body;
    if (!canal || !texto) return res.status(400).json({ error: "Canal e texto obrigatórios" });

    const url = `https://cliq.zoho.com/api/v2/channelsbyname/${canal}/message?zapikey=${TOKEN}`;

    try {
        const resposta = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: texto })
        });
        const data = await resposta.text();
        res.status(resposta.status).send(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
