import { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://rickandmortyapi.com/api/character");
      const result = await res.json();
    
      setData(result.results);
    }
    fetchData();
  }, []);

  return (
    <>
      <div className="container">
        {data.map((res) => (
          <div key={res.id}>
            <div className="card">
              <img className="card-image" src={res.image} />
              <div className="info-container">
                
                <h1>{res.name}</h1>
                <h2>{res.status}</h2>
                <p>{res.species}</p>
                <p>{res.location.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
