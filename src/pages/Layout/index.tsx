import { memo } from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="Layout">
      <h2>Layout</h2>
      <Outlet />
    </div>
  );
};

export default memo(Layout);
