import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { logEvent } from "../utils/logger";

export default function RedirectPage({ urls, addClick }) {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const urlObj = urls.find((u) => u.shortcode === shortcode);

    if (urlObj) {
      const now = Date.now();
      if (urlObj.expiry > now) {
        logEvent("URL_REDIRECT", { shortcode, to: urlObj.longUrl });
        addClick(shortcode);

        // redirect to actual long URL
        window.location.href = urlObj.longUrl;
      } else {
        alert("⚠️ This link has expired.");
        navigate("/");
      }
    } else {
      alert("❌ Invalid shortcode.");
      navigate("/");
    }
  }, [shortcode, urls, navigate, addClick]);

  return <p>Redirecting...</p>;
}
