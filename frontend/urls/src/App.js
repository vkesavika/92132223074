import React, { useState } from "react";
import axios from "axios";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/url", {
        originalUrl: longUrl,
      });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      alert("Error generating short URL");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>URL Shortener</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          style={{ width: "300px", padding: "8px" }}
          required
        />
        <button type="submit" style={{ padding: "8px 12px", marginLeft: "10px" }}>
          Shorten
        </button>
      </form>

      {shortUrl && (
        <p>
          Short URL:{" "}
          <a href={`http://${shortUrl}`} target="_blank" rel="noreferrer">
            {`http://${shortUrl}`}
          </a>
        </p>
      )}
    </div>
  );
}

export default App;
