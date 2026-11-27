"use client";
import React from "react";

import { useState, useEffect } from "react";

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const TodoComponents = () => {
  const [todos, setTodos] = useState<Todo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setError(null);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos/1",
        );
        if (!response.ok) {
          throw new Error("Failed to fetch todo");
        }
        const data: Todo = await response.json();
        setTodos(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (todos) {
    return (
      <div>
        <h1>Todos</h1>
        <p>
          <strong>ID: {todos.id}</strong>
        </p>
        <p>
          <strong>Title: {todos.title}</strong>
        </p>
        <p>
          <strong>Completed: {todos.completed ? "Yes" : "No"}</strong>
        </p>
      </div>
    );
  }

  return <div>TodoComponents</div>;
};

export default TodoComponents;
