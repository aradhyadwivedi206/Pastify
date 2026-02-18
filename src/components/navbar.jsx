import React from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, DocumentIcon } from "@heroicons/react/24/solid";

function Navbar() {
  return (
    <div className="flex flex-row gap-6 bg-black/30 backdrop-blur-md p-4 rounded-2xl shadow-lg max-w-4xl mx-auto font-sans text-lg">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "flex items-center gap-2 text-white font-bold border-b-2 border-blue-500 pb-1 transition-all duration-300"
            : "flex items-center gap-2 text-gray-400 hover:text-white hover:border-b-2 hover:border-blue-500 pb-1 transition-all duration-300"
        }
      >
        <HomeIcon className="w-5 h-5" />
        Home
      </NavLink>

      <NavLink
        to="/pastes"
        className={({ isActive }) =>
          isActive
            ? "flex items-center gap-2 text-white font-bold border-b-2 border-blue-500 pb-1 transition-all duration-300"
            : "flex items-center gap-2 text-gray-400 hover:text-white hover:border-b-2 hover:border-blue-500 pb-1 transition-all duration-300"
        }
      >
        <DocumentIcon className="w-5 h-5" />
        viewPaste
      </NavLink>
    </div>
  );
}

export default Navbar;
