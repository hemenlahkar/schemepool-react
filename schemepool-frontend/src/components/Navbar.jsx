import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center h-18 fixed top-0 backdrop-blur-3xl w-full rounded-b-xl bg-pink-400 opacity-90">
      <div className="logo text-3xl px-10 font-bold cursor-pointer ">
        <a href="/">schemePool</a>
      </div>

      <div className="buttons flex gap-6 items-center font-bold">
        <a href="#" className="bg-red-500 px-4 py-1 rounded-xl">Forms</a>
        <a href="#" className="bg-red-500 px-4 py-1 rounded-xl">Contact Us</a>
        <a href="#" className="bg-red-500 px-4 py-1 rounded-xl">About Us</a>
      </div>
      <div className="get-started mx-2 px-10">
        <select name="language" id="language-dropdown" className="mx-4 py-1">
            <option value="en">English</option>
            <option value="as">Assamese</option>
            <option value="hi">Hindi</option>
        </select>
        <button className="font-bold py-2 px-5 rounded-full cursor-pointer bg-blue-500 hover:bg-green-500">
          Log In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
