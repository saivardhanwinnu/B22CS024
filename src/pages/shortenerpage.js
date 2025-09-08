import React from "react";
import UrlForm from "../components/urlform";
import UrlList from "../components/urllist";

export default function ShortenerPage({ onShorten, urls }) {
  return (
    <div>
      <h2>URL Shortener</h2>
      <UrlForm onShorten={onShorten} />
      <UrlList urls={urls} />
    </div>
  );
}
