import React from "react";
export default function Home() {
  const travelTips = [
    { title: "Pack Light & Smart", description: "Bring only what you need and keep essentials in your carry-on." },
    { title: "Book Early for Savings", description: "Secure the best deals by booking flights and hotels in advance." },
    { title: "Learn Local Phrases", description: "A few words in the local language go a long way for connection." }
  ];

  const travelDeals = [
    { title: "Maldives Luxury Getaway", discount: "Save 20%", description: "Enjoy crystal-clear waters, overwater villas, and all-inclusive luxury for 5 nights." },
    { title: "Swiss Alps Ski Adventure", discount: "Save $150", description: "A 7-day winter wonderland experience with ski passes included." },
    { title: "Dubai Desert Escape", discount: "Save 15%", description: "4 nights of desert adventures, luxury shopping, and vibrant city life." }
  ];

  const categories = [
    { name: "Beach Escapes", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" },
    { name: "City Tours", img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80" },
    { name: "Adventure Trips", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80" },
    { name: "Mountain Treks", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80" },
    { name: "Cultural Journeys", img: "https://tse2.mm.bing.net/th/id/OIP.Q4EJGEjRvIs3rocl7-DwnQHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3" }
  ];

  const reviews = [
    { name: "Priya Sharma", review: "The Bali trip was magical! Everything was so well organized." },
    { name: "Amit Verma", review: "Paris was a dream come true. Booking was super easy." },
    { name: "Neha Gupta", review: "Loved my Tokyo adventure! Great service and amazing deals." }
  ];

  return (
    <div style={{ background: "#f8f5f0", minHeight: "100vh", padding: "40px 0" }}>

      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>Welcome to WanderEase</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "700px", margin: "auto" }}>
          Your ultimate travel companion for unforgettable adventures.
          Discover stunning destinations, book with ease, and enjoy seamless travel planning.
        </p>
      </section>

      {/* Exclusive Travel Deals */}
      <section style={{ padding: "30px", background: "#f7f0e8", borderRadius: "12px", margin: "auto", width: "90%", marginBottom: "40px" }}>
        <h2>Exclusive Travel Deals</h2>
        <p>Grab these limited-time offers before they’re gone!</p>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
          {travelDeals.map((deal, i) => (
            <div key={i} style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.1)"
            }}>
              <h4>{deal.title}</h4>
              <span style={{
                background: "#ff9800",
                color: "white",
                padding: "4px 8px",
                borderRadius: "4px",
                fontSize: "0.9rem"
              }}>{deal.discount}</span>
              <p style={{ marginTop: "10px", fontSize: "0.95rem" }}>{deal.description}</p>
              <button style={{
                marginTop: "10px",
                background: "#203a43",
                color: "white",
                padding: "8px 12px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}>View Deal</button>
            </div>
          ))}
        </div>
      </section>

      {/* Explore by Category */}
      <section style={{ padding: "50px 0", background: "#d7f0e4", marginBottom: "40px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "2rem" }}>Explore by Category</h2>
        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" }}>
          {categories.map((cat, i) => (
            <div key={i} style={{
              position: "relative",
              width: "240px",
              height: "220px",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
              cursor: "pointer"
            }}>
              <img src={cat.img} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{
                position: "absolute",
                bottom: "0",
                left: "0",
                right: "0",
                background: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
                color: "white",
                padding: "15px",
                textAlign: "center",
                fontSize: "1.2rem",
                fontWeight: "bold"
              }}>{cat.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Traveler Reviews */}
      <section style={{ padding: "50px 0", background: "#fff3e0" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "2rem" }}>Traveler Reviews</h2>
        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" }}>
          {reviews.map((cust, idx) => (
            <div key={idx} style={{
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              maxWidth: "260px",
              textAlign: "center",
              boxShadow: "0px 6px 12px rgba(0,0,0,0.1)",
              fontSize: "1rem"
            }}>
              <p style={{ fontStyle: "italic", marginBottom: "15px" }}>"{cust.review}"</p>
              <strong>- {cust.name}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Travel Tips */}
      <section style={{ padding: "40px", background: "#e8f5e9", borderRadius: "12px", margin: "40px auto", width: "90%" }}>
        <h2 style={{ marginBottom: "20px" }}>Travel Tips</h2>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {travelTips.map((tip, idx) => (
            <div key={idx} style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              flex: "1 1 250px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.1)"
            }}>
              <h4 style={{ marginBottom: "10px" }}>{tip.title}</h4>
              <p>{tip.description}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
