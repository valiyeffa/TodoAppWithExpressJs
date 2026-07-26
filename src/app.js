const express = require('express');
const todoRouter = require('./routes/todo.router');
const { checkStore } = require('./store');
const app = express();
const dotenv = require('dotenv')
const path = require('path');
const authMiddleware = require('./middleware/auth.middleware');
const loggerMiddleware = require('./middleware/logger.middleware');

const envPath = path.join(__dirname, "../.env")
dotenv.config({ path: envPath });

app.use(express.json());
app.use(loggerMiddleware)

app.get('/', (req, res) => {
    res.send('HELLOO TODO')
})

app.use('/todo', authMiddleware, todoRouter)

app.use((req, res) => {
    res.status(404).json({
        message: 'Page not found'
    })
})

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})
