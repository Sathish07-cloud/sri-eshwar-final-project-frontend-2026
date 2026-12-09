import React, { useEffect, useState } from "react";

import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  Table,
  TableRow,
  DangerButton,
  SecondaryButton,
  ErrorText,
} from "../styles";

import {
  createUser,
  getAllUsers,
  blockUser,
  deleteUser,
} from "../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch all users from backend
  async function load() {
    try {
      const result = await getAllUsers();

      if (result.success) {
        setUsers(result.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch users");
    }
  }

  // Load users when page opens
  useEffect(() => {
    load();
  }, []);

  // Update form values
  function change(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  // Create a new user
  async function add(event) {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const result = await createUser({
        name: form.name,
        email: form.email,
        password: form.password,
        role: "user",
      });

      if (result.success) {
        setMessage("User created successfully");

        setForm({
          name: "",
          email: "",
          password: "",
        });

        await load();
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create user");
    } finally {
      setLoading(false);
    }
  }

  // Block a user
  async function block(id) {
    setError("");
    setMessage("");

    try {
      const result = await blockUser(id);

      if (result.success) {
        setMessage(result.message || "User blocked successfully");
        await load();
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to block user");
    }
  }

  // Delete a user
  async function del(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmDelete) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const result = await deleteUser(id);

      if (result.success) {
        setMessage(result.message || "User deleted successfully");
        await load();
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete user");
    }
  }

  return (
    <>
      <Title>Users</Title>

      <Muted>Create and manage workspace users.</Muted>

      <Card style={{ margin: "20px 0" }}>
        <h3>Add User</h3>

        <Form onSubmit={add}>
          <Field>
            Name
            <Input name="name" value={form.name} onChange={change} required />
          </Field>

          <Field>
            Email
            <Input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              required
            />
          </Field>

          <Field>
            Temporary Password
            <Input
              name="password"
              type="password"
              value={form.password}
              onChange={change}
              required
            />
          </Field>

          {error && <ErrorText>{error}</ErrorText>}

          {message && <p>{message}</p>}

          <Button type="submit" disabled={loading}>
            {loading ? "Adding User..." : "Add User"}
          </Button>
        </Form>
      </Card>

      <Table>
        <TableRow style={{ fontWeight: 800 }}>
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div>Status</div>
          <div>Actions</div>
        </TableRow>

        {users.map((user) => (
          <TableRow key={user._id}>
            <div>{user.name}</div>

            <div>{user.email}</div>

            <div>{user.role}</div>

            <div>{user.status ? "Active" : "Blocked"}</div>

            <div>
              {user.role !== "admin" && (
                <>
                  {user.status && (
                    <SecondaryButton onClick={() => block(user._id)}>
                      Block
                    </SecondaryButton>
                  )}{" "}
                  <DangerButton onClick={() => del(user._id)}>
                    Delete
                  </DangerButton>
                </>
              )}
            </div>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
