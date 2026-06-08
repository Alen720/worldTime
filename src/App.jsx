import { useState } from 'react';

import './App.css';

function App() {
  const [sity, setSity] = useState("Asia/Yerevan")
  const [timeData, setTimeData] = useState(null)

  const API = process.env.REACT_APP_API_KEY

  function getTime() {
    fetch(`https://api.timezonedb.com/v2.1/get-time-zone?key=${API}&format=json&by=zone&zone=${sity}`)
    .then((res) => res.json())
    .then((data) => setTimeData(data))
  }

  console.log(timeData);
  

  return (
    <div className="App">
      <h1>World Clock</h1>

      <input type="text" value={sity} onChange={(e) => setSity(e.target.value)} placeholder='Enter time zone' />

      <button onClick={getTime}>Get Time</button>

      {timeData && (
        <div>
          <h2>{timeData.zoneName}</h2>
          <p>{timeData.formatted}</p>
        </div>
      )}
    </div>
  );
}

export default App;
