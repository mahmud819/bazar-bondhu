import React from "react";
import LogoImage from "../../assets/Logo/logo.png";
import { Link, NavLink } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineShoppingCart, MdShoppingCart } from "react-icons/md";
import { Info } from "lucide-react";
import {
  FaHome,
  FaJediOrder,
  FaPhone,
  FaPhoneAlt,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import useAuth from "../../Hooks/CustomHooks/UseAuth/useAuth";
import Swal from "sweetalert2";
import useUser from "../../Hooks/CustomHooks/UseUser/useUser";
import { GoListOrdered } from "react-icons/go";

const Navbar = () => {
  
  const navLinkClass = ({ isActive }) =>
    `transition-colors hover:text-green-600 rounded-full ${
      isActive
        ? "text-white bg-green-700 font-bold rounded-full"
        : "text-blue-800 font-semibold"
    }`;

  const { user, userLogOut } = useAuth();
  // console.log(user?.email);
  // const {userInfo} = useUser();
  // console.log(userInfo?.role);

  const menuItem = (
    <>
      <li className="">
        <NavLink className={navLinkClass} to="/">
          <FaHome className="text-blue-800 font-extrabold text-lg navLinkClass" />
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className={navLinkClass} to="/placeOrder">
          <RiShoppingBag4Fill className="text-blue-800 text-lg " />
          Place Order
        </NavLink>
      </li>
      <li>
        <NavLink className={navLinkClass} to="/myOrder">
          <GoListOrdered className="text-blue-800 text-lg " />
          My Order
        </NavLink>
      </li>
      <li>
        <NavLink className={navLinkClass} to="/trackOrder">
          <MdShoppingCart className="text-blue-800 text-lg" />
          Track Order
        </NavLink>
      </li>
      
      {/* <li><NavLink to='/about'> <Info className="text-blue-800 text-lg"/>About</NavLink></li> */}
      <li>
        <NavLink className={navLinkClass} to="/contact">
          <FaPhoneAlt className="text-blue-800 text-lg" />
          Contact
        </NavLink>
      </li>
      {user&&<li>
        <NavLink className={navLinkClass} to="/dashBoard">
          <FaPhoneAlt className="text-blue-800 text-lg" />
          Dashboard
        </NavLink>
      </li>}
    </>
  );
  const handleLogout = () => {
    userLogOut()
      .then((res) => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Logout Successful.",
          showConfirmButton: false,
          timer: 1500,
        });
        console.log(res, "logout from navbar");
      })
      .catch((err) => {
        console.log(err);
      });
    console.log("handle log out working");
  };
  return (
    <div>
      <div className="navbar fixed w-full shadow-sm  backdrop-blur-md  top-0 z-50 bg-gradient-to-r from-blue/65 via-sky-700/20 to-transparent ">
        {/* navbar start */}

        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {menuItem}
            </ul>
          </div>
          <div className="btn-ghost text-lg w-[60%] lg:w-[50%]">
            <img className="w-full" src={LogoImage} alt="" />
          </div>
        </div>
        {/* navbar center */}

        <div className="navbar-center hidden lg:flex ">
          <ul className="menu menu-horizontal px-1 text-lg   py-0">
            {menuItem}
          </ul>
        </div>

        {/* navbar end */}

        <div className="navbar-end  gap-x-1 lg:gap-x-1 ">
          {/* for bg device */}
          {user?.email ? (
            // log out button
            <div>
              <button
                onClick={handleLogout}
                className="btn rounded-full  text-blue-800 text-sm lg:text-lg"
              >
                <FaUser className="text-sm lg:text-lg" />
                Log Out
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/signIn"
                className="btn rounded-full  text-blue-800 text-sm lg:text-lg"
              >
                <FaUser className="text-sm lg:text-lg" />
                Login
              </Link>
              <Link
                to="/signUp"
                className="btn lg:btn text-blue-800 rounded-full bg-white text-sm lg:text-lg"
              >
                <FaUserPlus className="text-sm lg:text-lg" />
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
