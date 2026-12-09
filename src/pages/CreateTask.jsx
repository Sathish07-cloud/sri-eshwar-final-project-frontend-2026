import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Textarea,
  Select,
  Button,
  ErrorText,
} from "../styles";

import { getAllUsers, createTask } from "../services/api";

export default function CreateTask() {
  const nav = useNavigate();

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignedTo: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadUsers() {
    try {
      setError("");

      const result = await getAllUsers();

      if (result.success) {
        const activeUsers = result.data.filter(
          (user) => user.status === true && user.role === "user",
        );

        setUsers(activeUsers);
      } else {
        setError(result.message || "Unable to fetch users");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load users");
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function change(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function submit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await createTask({
        taskName: form.title,
        taskDescription: form.description,
        priority: form.priority,
        assignTo: form.assignedTo,
      });

      if (result.success) {
        alert("Task created and assigned successfully!");
        nav("/tasks");
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Title>Create Task</Title>

      <Muted>Assign a task to a user.</Muted>

      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={submit}>
          <Field>
            Title
            <Input name="title" value={form.title} onChange={change} required />
          </Field>

          <Field>
            Description
            <Textarea
              name="description"
              value={form.description}
              onChange={change}
              rows={4}
              placeholder="Enter task description"
              required
            />
          </Field>

          <Field>
            Priority
            <Select name="priority" value={form.priority} onChange={change}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
          </Field>

          <Field>
            Assign to
            <Select
              name="assignedTo"
              value={form.assignedTo}
              onChange={change}
              required
            >
              <option value="">Select user</option>

              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </Select>
            {users.length === 0 && <small>No active users available.</small>}
          </Field>

          {error && <ErrorText>{error}</ErrorText>}

          <Button type="submit" disabled={loading}>
            {loading ? "Creating Task..." : "Create & Assign Task"}
          </Button>
        </Form>
      </Card>
    </>
  );
}
