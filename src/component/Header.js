import { useState } from "react";
import { Link } from "react-router-dom";
import useOnLineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const [btnNameReact, setBtnNameReact] = useState("Login");

  const onLineStatus = useOnLineStatus();

  return (
    <div className="flex justify-between bg-pink-100 shadow-lg">
      <div className="logo-container">
        <img
          className="w-52"
          src="https://png.pngtree.com/png-vector/20230217/ourmid/pngtree-food-logo-design-for-restaurant-and-business-png-image_6604922.png"
          alt="App Logo"
        />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">{onLineStatus ? "Online " : "Offline"}</li>
          <li className="px-4">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4">
            <Link to="/about">About Us</Link>
          </li>
          <li className="px-4">
            <Link to="/contact">Contact Us</Link>
          </li>
          <li  className="px-4">
            <Link to="/cart">Cart</Link>
          </li>
          <li  className="px-4">
            <Link to="/grocery">Grocery</Link>
          </li>
          <button
            className="px-4 py-4 bg-green-100 m-3"
            onClick={() => {
              btnNameReact === "Login" // create condition to loginand logout on click of button
                ? setBtnNameReact("Logout")
                : setBtnNameReact("Login");
            }}
          >
            {btnNameReact}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
