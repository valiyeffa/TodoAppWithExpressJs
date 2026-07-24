const todoService = require("../services/todo.service");
let { todos } = require("../store")

const todoList = (req, res) => {
    res.json(todos)
}

const createTodo = (req, res) => {
    const body = req.body;

    let todo = todoService.createTodo(body);

    res.json({
        message: 'Todo added successfully!', todo
    })
}

const updateTodo = (req, res) => {
    const body = req.body;
    const id = +req.params.id;

    let todo = todoService.updateTodo(id, body)

    if (!todo) return res.status(404).json({ message: 'Id Not Found' })

    res.json({
        message: 'Todo updated successfully!', todo
    })
}

const updateTodoPart = (req, res) => {
    const body = req.body;
    const id = +req.params.id;

    let todo = todoService.patchTodo(id, body)

    if (!todo) return res.status(404).json({ message: 'Id is not found' })

    res.json({
        message: 'Todo updated successfully!', todo
    })
}

const deleteTodo = (req, res) => {
    const id = +req.params.id;

    let todo = todoService.deleteTodo(id);
    
    if (!todo) return res.status(404).json({ message: 'Id is not found' })

    res.json({
        message: 'Todo deleted successfully!', todos
    })
}


module.exports = {
    todoList,
    createTodo,
    updateTodo,
    updateTodoPart,
    deleteTodo
}