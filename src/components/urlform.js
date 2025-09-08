import React, { useState } from "react";
import { TextField, Button, Grid, Paper } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { logEvent } from "../utils/logger";

export default function UrlForm({ onShorten }) {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addUrlField = () => {
    if (urls.length < 5) setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
  };

  const handleSubmit = () => {
    urls.forEach((u) => {
      if (!u.longUrl) return;
      let code = u.shortcode || uuidv4().slice(0, 6);
      let validity = parseInt(u.validity) || 30;
      let expiry = Date.now() + validity * 60000;

      logEvent("URL_SHORTENED", { longUrl: u.longUrl, shortcode: code, expiry });

      onShorten({ ...u, shortcode: code, expiry });
    });
  };

  return (
    <Paper sx={{ p: 3 }}>
      {urls.map((u, i) => (
        <Grid container spacing={2} key={i} sx={{ mb: 2 }}>
          <Grid item xs={12} md={5}>
            <TextField
              label="Long URL"
              fullWidth
              value={u.longUrl}
              onChange={(e) => handleChange(i, "longUrl", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              label="Validity (minutes)"
              type="number"
              fullWidth
              value={u.validity}
              onChange={(e) => handleChange(i, "validity", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              label="Custom Shortcode"
              fullWidth
              value={u.shortcode}
              onChange={(e) => handleChange(i, "shortcode", e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button onClick={addUrlField}>+ Add More</Button>
      <Button variant="contained" onClick={handleSubmit} sx={{ ml: 2 }}>
        Shorten URLs
      </Button>
    </Paper>
  );
}
