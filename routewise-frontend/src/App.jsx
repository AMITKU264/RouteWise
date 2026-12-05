import { useState } from 'react';
import './App.css';

function App() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  return (
    <div className="container">
      <h1>RouteWise</h1>
      <p>Find the smartest route for your journey.</p>

      <div className="search-form">
        <h2>Plan Your Journey</h2>

        <input
          type="text"
          placeholder="Enter source city"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter destination city"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <input type="date" />

        <button>Search Routes</button>
      </div>
    </div>
  );
}

export default App;