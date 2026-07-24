const { todos } = require("../store")

const todoList = (req, res) => {
    res.json(todos)
}

const createTodo = (req, res) => {
    const body = req.body;
    const payload = {
        id: todos.length + 1,
        title: body.title,
        content: body.content
    };

    todos.push(payload)

    res.json({
        message: 'Todo added successfully!', payload
    })
}

module.exports = {
    todoList,
    createTodo
}