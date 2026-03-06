const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');
const app = express();
const port = 3000;

let products = [
    {id: nanoid(6), name: 'Чебурек', category: 'Выпечка', description: 'Хрустящий чебурек с мясом', price: 150, stock: 15},
    {id: nanoid(6), name: 'Шаверма', category: 'Горячее', description: 'Сочная шаверма в лаваше', price: 250, stock: 8},
    {id: nanoid(6), name: 'Пицца Маргарита', category: 'Пицца', description: 'Классическая пицца с томатами и сыром', price: 450, stock: 5},
    {id: nanoid(6), name: 'Цезарь с курицей', category: 'Салаты', description: 'Свежий салат с курицей и соусом', price: 320, stock: 7},
    {id: nanoid(6), name: 'Борщ', category: 'Супы', description: 'Традиционный борщ со сметаной', price: 180, stock: 10},
    {id: nanoid(6), name: 'Котлета', category: 'Горячее', description: 'Котлета с маслом внутри', price: 290, stock: 12},
    {id: nanoid(6), name: 'Греческий салат', category: 'Салаты', description: 'Салат с фетой и оливками', price: 240, stock: 6},
    {id: nanoid(6), name: 'Карбонара', category: 'Паста', description: 'Паста с беконом и сливками', price: 350, stock: 4},
    {id: nanoid(6), name: 'Лаваш с сыром', category: 'Закуски', description: 'Горячий лаваш с сыром', price: 120, stock: 20},
    {id: nanoid(6), name: 'Компот вишневый', category: 'Напитки', description: 'Домашний компот', price: 80, stock: 25},
    {id: nanoid(6), name: 'Чай черный', category: 'Напитки', description: 'Классический чёрный чай', price: 60, stock: 30}
];

app.use(express.json());

app.use(cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
        if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
            console.log('Body:', req.body);
        }
    });
    next();
});

function findProductOr404(id, res) {
    const product = products.find(p => p.id == id);
    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return null;
    }
    return product;
}

app.get('/', (req, res) => {
    res.send('Интернет-магазин продуктов API');
});

app.post('/products', (req, res) => {
    const { name, category, description, price, stock } = req.body;

    if (!name || !price) {
        return res.status(400).json({ error: "Name and price are required" });
    }

    const newProduct = {
        id: nanoid(6),
        name: name.trim(),
        category: category || 'Другое',
        description: description || '',
        price: Number(price),
        stock: stock !== undefined ? Number(stock) : 0
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const product = findProductOr404(req.params.id, res);
    if (!product) return;
    res.json(product);
});

app.patch('/products/:id', (req, res) => {
    const product = findProductOr404(req.params.id, res);
    if (!product) return;

    if (req.body?.name === undefined && 
        req.body?.category === undefined && 
        req.body?.description === undefined && 
        req.body?.price === undefined && 
        req.body?.stock === undefined) {
        return res.status(400).json({ error: "Nothing to update" });
    }

    const { name, category, description, price, stock } = req.body;

    if (name !== undefined) product.name = name.trim();
    if (category !== undefined) product.category = category.trim();
    if (description !== undefined) product.description = description.trim();
    if (price !== undefined) product.price = Number(price);
    if (stock !== undefined) product.stock = Number(stock);

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const exists = products.some(p => p.id == req.params.id);
    if (!exists) return res.status(404).json({ error: "Product not found" });
    
    products = products.filter(p => p.id != req.params.id);
    res.status(204).send();
});

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});