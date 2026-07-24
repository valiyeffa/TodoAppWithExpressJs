const { todos } = require("../store")

const todoList = () => {
    return todos;
}

const createTodo = (params) => {
    const todos = todoList();
    let id = 0;

    if (todos.length) {
        let lastItem = todos[todos.length - 1];
        id = lastItem.id + 1;
    } else {
        id = 1
    }

    const payload = {
        id,
        title: params.title,
        content: params.content
    };

    todos.push(payload);

    return payload;
}

const updateTodo = (id, params) => {
    const todos = todoList();
    let index = todos.findIndex(todo => todo.id === id)

    if (index === -1) return false

    const payload = {
        id,
        title: params.title,
        content: params.content
    };

    todos[index] = payload;

    return payload
}

const patchTodo = (id, params) => {
    const todos = todoList();
    let todo = todos.find(todo => todo.id === id)

    if (!todo) return false

    for (let [key, value] of Object.entries(params)) {
        todo[key] = value
    }

    return todo
}

const deleteTodo = (id) => {
    const todos = todoList();
    let todo = todos.find(i => i.id === id);

    if (!todo) return false

    todos = todos.filter(i => i.id !== todo.id);

    return true
}

const todoService = {
    todoList,
    createTodo,
    updateTodo,
    patchTodo,
    deleteTodo
}

module.exports = todoService;