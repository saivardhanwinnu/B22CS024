import React from "react";
import { Paper, List, ListItem, ListItemText } from "@mui/material";

export default function UrlList({ urls }) {
  return (
    <Paper sx={{ p: 3, mt: 2 }}>
      <h3>Shortened URLs</h3>
      <List>
        {urls.map((u, i) => (
          <ListItem key={i}>
            <ListItemText
              primary={`http://localhost:3000/${u.shortcode}`}
              secondary={`Original: ${u.longUrl} | Expires at: ${new Date(u.expiry).toLocaleString()}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
