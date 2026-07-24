const todoService = require("../services/todo.service");

const todoList = async (req, res) => {
    res.json(await todoService.todoList())
}

const createTodo = async (req, res) => {
    const body = req.body;

    let todo = await todoService.createTodo(body);

    res.json({
        message: 'Todo added successfully!', todo
    })
}

const updateTodo = async (req, res) => {
    const body = req.body;
    const id = +req.params.id;

    let todo = await todoService.updateTodo(id, body)

    if (!todo) return res.status(404).json({ message: 'Id Not Found' })

    res.json({
        message: 'Todo updated successfully!', todo
    })
}

const updateTodoPart = async (req, res) => {
    const body = req.body;
    const id = +req.params.id;

    let todo = await todoService.patchTodo(id, body)

    if (!todo) return res.status(404).json({ message: 'Id is not found' })

    res.json({
        message: 'Todo updated successfully!', todo
    })
}

const deleteTodo = async (req, res) => {
    const id = +req.params.id;

    if (typeof id != "number") {
        return res.status(401).json({ error: 'Id is not valid' })
    }

    let todo = await todoService.deleteTodo(id);

    if (!todo) return res.status(404).json({ message: 'Id is not found' })

    res.json({
        message: 'Todo deleted successfully!', todo
    })
}


module.exports = {
    todoList,
    createTodo,
    updateTodo,
    updateTodoPart,
    deleteTodo
}