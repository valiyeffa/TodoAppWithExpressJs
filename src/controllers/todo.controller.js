let { todos } = require("../store")

const todoList = (req, res) => {
    res.json(todos)
}

const createTodo = (req, res) => {
    const body = req.body;

    let id = 0;

    if (todos.length) {
        let lastItem = todos[todos.length - 1];
        id = lastItem.id + 1;
    } else {
        id = 1
    }

    const payload = {
        id,
        title: body.title,
        content: body.content
    };

    todos.push(payload)

    res.json({
        message: 'Todo added successfully!', payload
    })
}

const updateTodo = (req, res) => {
    const body = req.body;
    const id = +req.params.id;
    let index = todos.findIndex(todo => todo.id === id)

    if (index === -1) return res.status(404).json({ message: 'Id Not Found' })

    const payload = {
        id,
        title: body.title,
        content: body.content
    };

    todos[index] = payload;

    res.json({
        message: 'Todo updated successfully!', payload
    })
}

const updateTodoPart = (req, res) => {
    const body = req.body;
    const id = +req.params.id;

    let todo = todos.find(todo => todo.id === id)

    if (!todo) return res.status(404).json({ message: 'Id is not found' })

    for (let [key, value] of Object.entries(body)) {
        todo[key] = value
    }

    res.json({
        message: 'Todo updated successfully!', todo
    })
}

const deleteTodo = (req, res) => {
    const id = +req.params.id;
    let todo = todos.find(i => i.id === id);

    if (!todo) return res.status(404).json({ message: 'Id is not found' })

    todos = todos.filter(i => i.id !== todo.id);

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