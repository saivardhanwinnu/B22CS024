import React from "react";
import StatsTable from "../components/statstable";

export default function StatsPage({ stats }) {
  return (
    <div>
      <h2>Statistics</h2>
      <StatsTable stats={stats} />
    </div>
  );
}
