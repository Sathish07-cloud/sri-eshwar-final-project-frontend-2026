import React, { useEffect, useState } from "react";
import { Title, Muted, Grid, Card, StatNumber, ErrorText } from "../styles";
import { getAllTaskStats } from "../services/api";

export default function Analytics() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAnalytics() {
    try {
      setLoading(true);
      setError("");

      const result = await getAllTaskStats();

      if (result.success) {
        setData({
          total: result.data.totalTasks || 0,
          pending: result.data.totalPendingTasks || 0,
          inProgress: result.data.totalInProgressTasks || 0,
          completed: result.data.totalCompletedTasks || 0,
        });
      } else {
        setError(result.message || "Unable to load analytics.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load analytics.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <>
      <Title>Analytics</Title>
      <Muted>Simple overview of task progress.</Muted>

      {error && <ErrorText>{error}</ErrorText>}

      {loading ? (
        <p>Loading analytics...</p>
      ) : (
        <Grid>
          <Card>
            <Muted>Total</Muted>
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
      )}
    </>
  );
}
