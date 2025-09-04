import React from "react";

export default function About() {
  return (
    <div style={{ background: "#fffaf5", padding: "50px 20px", minHeight: "100vh" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          maxWidth: "1100px",
          margin: "0 auto",
          alignItems: "center",
          gap: "30px",
        }}
      >
        {/* Image */}
        <div style={{ flex: "1 1 400px" }}>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Travel"
            style={{ width: "100%", borderRadius: "15px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
          />
        </div>

        {/* Text */}
        <div style={{ flex: "1 1 400px" }}>
          <h1 style={{ fontSize: "2.5rem", color: "black", marginBottom: "15px" }}>
            Our Passion for Travel
          </h1>
          <p style={{ fontSize: "1.1rem", lineHeight: "1.7", color: "#000" }}>
            Traveling is more than just moving from one place to another — it’s an adventure,
            a way to connect with people, nature, and yourself. From exploring vibrant street
            markets to watching sunsets over serene beaches, every journey is a story waiting
            to be told.
          </p>
        </div>
      </div>

      {/* Highlights Section */}
      <div style={{ maxWidth: "1100px", margin: "50px auto 0", textAlign: "center" }}>
        <h2 style={{ color: "black", marginBottom: "30px" }}>Why We Travel</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {[
            { title: "Explore Cultures", desc: "Experience traditions and lifestyles across the globe." },
            { title: "Discover Nature", desc: "Witness breathtaking landscapes and hidden gems." },
            { title: "Taste the World", desc: "Indulge in unique cuisines and flavors." },
            { title: "Seek Adventures", desc: "Dive into thrilling activities and challenges." },
            { title: "Relax & Unwind", desc: "Find peace in tranquil, off-the-beaten-path escapes." },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ marginTop: "10px", color: "black" }}>{item.title}</h3>
              <p style={{ fontSize: "0.95rem", color: "black" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
