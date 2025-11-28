import React from "react";
import { Outlet } from "react-router-dom";
import './Sidebar.css'

const Main = () => {
  return (
    <div className="App">
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Main;
