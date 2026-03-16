"use client";

import { Button, FormControl, ListGroup, ListGroupItem } from "react-bootstrap";
import { useTodoStore } from "./useTodoStore";

export default function ZustandTodoList() {
  const {
    todos,
    todo,
    setTodoTitle,
    addTodo,
    updateTodo,
    deleteTodo,
    selectTodo,
  } = useTodoStore((state) => state);

  return (
    <div id="wd-zustand-todo-list">
      <h2>Todo List</h2>
      <ListGroup>
        <ListGroupItem className="d-flex align-items-center gap-3">
          <FormControl
            className="flex-fill"
            value={todo.title}
            onChange={(e) => setTodoTitle(e.target.value)}
          />
          <Button variant="warning" id="wd-update-todo-click" onClick={updateTodo}>
            Update
          </Button>
          <Button variant="success" id="wd-add-todo-click" onClick={addTodo}>
            Add
          </Button>
        </ListGroupItem>

        {todos.map((item) => (
          <ListGroupItem key={item.id} className="d-flex align-items-center gap-2">
            <span className="fs-3">{item.title}</span>
            <Button
              variant="primary"
              className="ms-auto"
              id="wd-set-todo-click"
              onClick={() => selectTodo(item)}
            >
              Edit
            </Button>
            <Button
              variant="danger"
              id="wd-delete-todo-click"
              onClick={() => deleteTodo(item.id)}
            >
              Delete
            </Button>
          </ListGroupItem>
        ))}
      </ListGroup>
      <hr />
    </div>
  );
}
