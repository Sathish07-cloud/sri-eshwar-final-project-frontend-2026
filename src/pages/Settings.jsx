import React, { useEffect, useState } from "react";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
} from "../styles";
import { updateProfile } from "../services/api";

export default function Settings() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (user) {
        setForm({
          name: user.name || "",
          email: user.email || "",
        });
      } else {
        setError("Please login again.");
      }
    } catch (err) {
      setError("Unable to load profile details.");
    }
  }, []);

  function change(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function submit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      setMessage("");

      if (!form.name.trim() || !form.email.trim()) {
        setError("Please enter both name and email.");
        return;
      }

      const result = await updateProfile({
        name: form.name.trim(),
        email: form.email.trim(),
      });

      if (!result.success) {
        setError(result.message || "Unable to update profile.");
        return;
      }

      const oldUser = JSON.parse(localStorage.getItem("user") || "{}");

      const updatedUser = {
        ...oldUser,
        name: result.data.name,
        email: result.data.email,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setForm({
        name: updatedUser.name,
        email: updatedUser.email,
      });

      setMessage("Profile updated successfully.");
    } catch (err) {
      console.log("PROFILE UPDATE ERROR:", err);
      setError(
        err.response?.data?.message || err.message || "Profile update failed.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Title>Settings</Title>
      <Muted>Manage your basic profile details.</Muted>

      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={submit}>
          <Field>
            Name
            <Input
              type="text"
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter your name"
              required
            />
          </Field>

          <Field>
            Email
            <Input
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              placeholder="Enter your email"
              required
            />
          </Field>

          {error && <ErrorText>{error}</ErrorText>}

          {message && <p>{message}</p>}

          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </Form>
      </Card>
    </>
  );
}
