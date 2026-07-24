const { Router } = require("express");
const { todoList, createTodo } = require("../controllers/todo.controller");

const todoRouter = Router();

todoRouter.get('/', todoList)

todoRouter.post('/', createTodo)

module.exports = todoRouter;