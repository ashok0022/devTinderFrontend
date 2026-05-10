import React from "react";
import NavBar from "./NavBar";
import { Outlet } from "react-router-dom";

const Body = () => {
  return (
    <div>
      <NavBar />
      <Outlet /> {/* This is where the child routes will be rendered */}
    </div>
  );
};

export default Body;
