import React from "react";
import { Outlet } from "react-router-dom";

const AnimePage = () => {
  return (
    <div>
      AnimePage
      <Outlet />
    </div>
  );
};

export default AnimePage;
