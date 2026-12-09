import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HeaderRow,
  Title,
  Muted,
  Button,
  TaskGrid,
  Card,
  Badge,
  Row,
  SecondaryButton,
  Empty,
  ErrorText,
} from "../styles";
import { getAllTasks, deleteTask } from "../services/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [role, setRole] = useState("member");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  async function load() {
    try {
      setLoading(true);
      setError("");

      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser) {
        setError("Please login again.");
        return;
      }

      setRole(storedUser.role === "admin" ? "admin" : "member");

      const result = await getAllTasks();

      if (result.success) {
        setTasks(result.data || []);
      } else {
        setError(result.message || "Unable to fetch tasks.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }

  async function remove(id) {
    try {
      setError("");

      const result = await deleteTask(id);

      if (result.success) {
        await load();
      } else {
        setError(result.message || "Unable to delete task.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>{role === "admin" ? "All Tasks" : "My Tasks"}</Title>
          <Muted>View and manage task progress.</Muted>
        </div>

        {role === "admin" && (
          <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
        )}
      </HeaderRow>

      {error && <ErrorText>{error}</ErrorText>}

      {loading ? (
        <Empty>Loading tasks...</Empty>
      ) : tasks.length === 0 ? (
        <Empty>No tasks found.</Empty>
      ) : (
        <TaskGrid>
          {tasks.map((task) => (
            <Card key={task._id}>
              <Row>
                <Badge $type={task.priority}>
                  {task.priority?.toUpperCase()}
                </Badge>

                <Badge>{task.status?.replace("-", " ").toUpperCase()}</Badge>
              </Row>

              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <Muted>Assigned to: {task.assignedTo?.name || "—"}</Muted>

              {role === "admin" && (
                <Row style={{ marginTop: 14 }}>
                  <SecondaryButton onClick={() => remove(task._id)}>
                    Delete
                  </SecondaryButton>
                </Row>
              )}
            </Card>
          ))}
        </TaskGrid>
      )}
    </>
  );
}
