const express = require('express');
const path = require('path');

const pacienteRoutes = require('./routes/paciente');

const app = express();

//permite receber JSON
app.use(express.json());

//Servir arquivos HTML, CSS e JS
app.use(express.static(path.join(__dirname, 'public')));

//Rotas 
app.use(pacienteRoutes);

//servidor 
app.listen(3000, () => {
    console.log("servidor rodando em http://localhost:3000");

});