import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  HeaderRow,
  Title,
  Muted,
  Grid,
  Card,
  StatNumber,
  Button,
} from "../styles";

import { getAllTaskStats } from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const nav = useNavigate();

  async function loadDashboard() {
    try {
      setError("");

      const result = await getAllTaskStats();

      if (result.success) {
        setData({
          total: result.data.totalTasks,
          pending: result.data.totalPendingTasks,
          inProgress: result.data.totalInProgressTasks,
          completed: result.data.totalCompletedTasks,
        });
      } else {
        setError(result.message || "Unable to load dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>Dashboard</Title>
          <Muted>Simple task management for your workspace.</Muted>
        </div>

        <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
      </HeaderRow>

      {loading && <p>Loading dashboard...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Grid>
        <Card>
          <Muted>Total Tasks</Muted>
          <StatNumber>{data.total}</StatNumber>
        </Card>

        <Card>
          <Muted>Pending</Muted>
          <StatNumber>{data.pending}</StatNumber>
        </Card>

        <Card>
          <Muted>In Progress</Muted>
          <StatNumber>{data.inProgress}</StatNumber>
        </Card>

        <Card>
          <Muted>Completed</Muted>
          <StatNumber>{data.completed}</StatNumber>
        </Card>
      </Grid>

      <Card>
        <h3>Quick overview</h3>
        <p>Use Tasks to manage work in your workspace.</p>
      </Card>
    </>
  );
}
