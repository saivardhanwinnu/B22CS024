import React from "react";
import { Table, TableHead, TableRow, TableCell, TableBody, Paper } from "@mui/material";

export default function StatsTable({ stats }) {
  return (
    <Paper sx={{ p: 3, mt: 2 }}>
      <h3>URL Click Statistics</h3>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Clicks</TableCell>
            <TableCell>Timestamp</TableCell>
            <TableCell>Source</TableCell>
            <TableCell>Location</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {stats.map((s, i) => (
            <TableRow key={i}>
              <TableCell>{`http://localhost:3000/${s.shortcode}`}</TableCell>
              <TableCell>{s.clicks}</TableCell>
              <TableCell>{s.timestamp}</TableCell>
              <TableCell>{s.source}</TableCell>
              <TableCell>{s.location}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
