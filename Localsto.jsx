import React, { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState("");     
  const [saved, setSaved] = useState("");     

  useEffect(() => {
    const data = localStorage.getItem("data");
    if (data) setSaved(data);
  }, []);

  const handleSave = () => {
    localStorage.setItem("data", input);
    setSaved(input); 
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />

      <button onClick={handleSave}>Save</button>

      <h2>Saved Value: {saved}</h2>
    </div>
  );
}

export default App;