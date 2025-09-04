import React from "react";
export default function Contact() {
  return (
    <div
      style={{
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "450px",
        margin: "40px auto",
      }}
    >
      <h2 style={{ marginBottom: "15px", color: "#222" }}>Contact Us</h2>
      <p style={{ marginBottom: "25px", color: "#555" }}>
        Have a question or need help planning your trip? Fill out the form below!
      </p>

      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: "10px",
            border: "1px solid #bbb",
            borderRadius: "5px",
            fontSize: "1rem",
            outline: "none",
            transition: "border-color 0.3s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#00796b")}
          onBlur={(e) => (e.target.style.borderColor = "#bbb")}
        />
        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: "10px",
            border: "1px solid #bbb",
            borderRadius: "5px",
            fontSize: "1rem",
            outline: "none",
            transition: "border-color 0.3s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#00796b")}
          onBlur={(e) => (e.target.style.borderColor = "#bbb")}
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          style={{
            padding: "10px",
            border: "1px solid #bbb",
            borderRadius: "5px",
            fontSize: "1rem",
            resize: "vertical",
            outline: "none",
            transition: "border-color 0.3s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#00796b")}
          onBlur={(e) => (e.target.style.borderColor = "#bbb")}
        ></textarea>
        <button
          type="submit"
          style={{
            background: "#00796b",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "1.1rem",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#004d40")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#00796b")}
        >
          Send Message
        </button>
      </form>

      <div
        style={{
          marginTop: "30px",
          borderTop: "1px solid #ddd",
          paddingTop: "20px",
          color: "#444",
          fontSize: "0.95rem",
        }}
      >
        <p>
          <strong>Email:</strong> trips@wanderease.com
        </p>
        <p>
          <strong>Phone:</strong> +1 555 789 1234
        </p>
      </div>
    </div>
  );
}
