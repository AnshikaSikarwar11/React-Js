import React, { createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Contnav from "./Contnav";
// import Home from "./contpages/Home";
// import Profile from "./contpages/Profile";
const UserContext = createContext();

function Home() {
  const user = useContext(UserContext);

  return <h2>Home Page - Welcome {user}</h2>;
}

function Profile() {
  const user = useContext(UserContext);

  return <h2>Profile Page - {user}'s Profile</h2>;
}

function App() {
  const user = "Anshika";

  return (
    <UserContext.Provider value={user}>
      <BrowserRouter>

        <Contnav/>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

      </BrowserRouter>
    </UserContext.Provider>
  );
}

export default App;