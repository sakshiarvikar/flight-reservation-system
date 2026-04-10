import React, { useState } from "react";
import "./App.css";

function App() {
  const [flights, setFlights] = useState([]);
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const data = [
    { id: 1, from: "Mumbai", to: "Delhi", price: 5000 },
    { id: 2, from: "Pune", to: "Bangalore", price: 4000 },
    { id: 3, from: "Hyderabad", to: "Chennai", price: 3500 },
  ];

  const searchFlights = () => {
    const result = data.filter(
      (f) =>
        f.from.toLowerCase().includes(source.toLowerCase()) &&
        f.to.toLowerCase().includes(destination.toLowerCase())
    );
    setFlights(result);
  };

  return (
    <div className="main">
      <h1 className="title">✈️ Flight Reservation</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="From"
          onChange={(e) => setSource(e.target.value)}
        />
        <input
          type="text"
          placeholder="To"
          onChange={(e) => setDestination(e.target.value)}
        />
        <button onClick={searchFlights}>Search</button>
      </div>

      <div className="results">
        {flights.length > 0 ? (
          flights.map((f) => (
            <div key={f.id} className="card">
              <h2>{f.from} → {f.to}</h2>
              <p>💰 Price: ₹{f.price}</p>
              <button className="book-btn">Book Now</button>
            </div>
          ))
        ) : (
          <p className="no-data">Search for flights...</p>
        )}
      </div>
    </div>
  );
}

export default App;