const express = require('express');
const app = express();
const port = 3000;

let products = [
    {id: 1, name: 'Чебурек', price: 150},
    {id: 2, name: 'Шаверма', price: 250},
    {id: 3, name: 'Дарья', price: 3},
]
let next_id = 4;

//middleware json
app.use(express.json());

//Главная страница
app.get('/', (req, res) => {
    res.send('Главная страница');
});

//CRUD
app.post('/products', (req, res) => {
    const { name, price } = req.body;

    const newProduct = {
        id: next_id++,
        name,
        price
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.get('/products', (req, res) => {
    res.send(JSON.stringify(products));
});

app.get('/products/:id', (req, res) => {
    let product = products.find(u => u.id == req.params.id);
    res.send(JSON.stringify(product));
});

app.patch('/products/:id', (req, res) => {
    const product = products.find(u => u.id == req.params.id);
    const { name, price } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    products = products.filter(u => u.id != req.params.id);
    res.send('Ok');
});

//Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});