import React from "react";

export default function Gallery() {
  const userTrips = [
    { user: "Emily R.", destination: "Bali, Indonesia", comment: "The beaches were stunning and the locals were so friendly!", price: "From $499", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJs5RXoJDH-E4IgtwQTMyZ3xKeT_B_fTZFlA&s" },
    { user: "John D.", destination: "Paris, France", comment: "The Eiffel Tower at night was magical. Highly recommend the food!", price: "From $899", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ijGgmWciiEtkfA9KbzmqCEpirpAqgbVUhg&s" },
    { user: "Sophia L.", destination: "Tokyo, Japan", comment: "Loved the mix of tradition and modern life. Cherry blossoms were breathtaking.", price: "From $799", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwswgZqXb9nQSB3HLbdnFH11g1_XXpeAC7Ag&s" },
    { user: "Michael K.", destination: "Santorini, Greece", comment: "White buildings and blue waters – the photos don’t do it justice!", price: "From $699", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEO3t9fvhMvSlkgN15ON9OOCdNbET89fZ2QQ&s" },
    { user: "Anna S.", destination: "Dubai, UAE", comment: "Luxury everywhere! Desert safari was unforgettable.", price: "From $599", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtaSPKRIugLn4iys7hLXcBFv0JqkQILKzT3w&s" },
    { user: "David W.", destination: "Sydney, Australia", comment: "Sydney Opera House was amazing. Loved the beaches too.", price: "From $999", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf7lTLnLBAB0etNKG9lhLOofmO3_2nrnm2xA&s" },
    { user: "Linda M.", destination: "Rome, Italy", comment: "History everywhere. The Colosseum was a highlight.", price: "From $799", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXGeu0_mqp-5LGUWgnsc7pP5XBR0I3Ki9_qQ&s" },
    { user: "James T.", destination: "Maldives", comment: "Crystal-clear waters and peaceful resorts. Perfect honeymoon spot.", price: "From $1499", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJp3BiliZej2xV_qns_LE3eoYxRqk4Zl9cvw&s" },
    { user: "Olivia P.", destination: "New York, USA", comment: "The city never sleeps! Times Square and Central Park were my favorites.", price: "From $699", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMobIoayWpuXIJbYEdGAx9H9c5Ck3Q85kSuw&s" },
    { user: "Chris B.", destination: "Cape Town, South Africa", comment: "Table Mountain views are worth the hike. Great food and wine too.", price: "From $899", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXwcciOqDFS5rtBoSsMXkI9FoHtzvqVYs6-w&s" },
  ];

  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", padding: "40px" }}>
      <h1 style={{ color: "black", textAlign: "center", marginBottom: "30px" }}>Traveler’s Gallery</h1>

      <div 
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        {userTrips.map((trip, index) => (
          <div 
            key={index} 
            style={{
              background: "white",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column"
            }}
          >
            <img src={trip.img} alt={trip.destination} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
            
            <div style={{ padding: "15px", flex: "1" }}>
              <h3 style={{ color: "black", marginBottom: "5px" }}>{trip.destination}</h3>
              <p style={{ fontSize: "0.9rem", color: "#555", marginBottom: "10px" }}><strong>{trip.user}</strong> says:</p>
              <p style={{ fontSize: "0.9rem", color: "#333", marginBottom: "10px" }}>"{trip.comment}"</p>
              <p style={{ color: "#2e7d32", fontWeight: "bold" }}>{trip.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
