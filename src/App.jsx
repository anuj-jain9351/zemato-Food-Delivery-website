import React from "react";
import Home from "./pages/Home";
import UserContextProvider from "./context/UserContext";
import {ToastContainer} from "react-toastify"

function App() {
  return (
    <UserContextProvider>
      <Home />
      <ToastContainer/>
    </UserContextProvider>
  )
}

export default App;
