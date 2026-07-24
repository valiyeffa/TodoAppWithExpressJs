const express = require('express');
const todoRouter = require('./routes/todo.router');
const { checkStore } = require('./store');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('HELLOOO')
})

app.use('/todo', todoRouter)

app.use((req, res) => {
    res.status(404).json({
        message: 'Page not found'
    })
})

app.listen(3002, () => {
    console.log('successfuly');
})
