export default function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "black",
      color: "white",
      padding: "20px",
      textAlign: "center"
    }}>
      <h1>Arcade Fun Center 🎮</h1>
      <p>Play games, hang out, and book tickets online.</p>

      <h2>🎮 Games</h2>
      <p>Pac-Man, VR, racing, basketball, and more!</p>

      <h2>🍔 Food</h2>
      <p>Snacks, drinks, and desserts available.</p>

      <h2>🎟 Buy Tickets</h2>
      <button onClick={() => alert("Ticket system coming soon!")}>
        Buy Tickets
      </button>
    </div>
  );
}
