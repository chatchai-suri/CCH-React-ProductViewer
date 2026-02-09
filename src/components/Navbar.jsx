import { NavLink } from "react-router";

function Navbar() {
  return (
    <div className="navbar bg-sky-100 shadow-sm">
      <NavLink to="/" className="btn btn-ghost text-xl">Home</NavLink>
      <NavLink to="/productList" className="btn btn-ghost text-xl">Product_List</NavLink>
      <NavLink to="/productInfo" className="btn btn-ghost text-xl">Product_Info</NavLink>
    </div>
  );
}

export default Navbar;
