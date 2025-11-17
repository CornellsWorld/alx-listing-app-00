import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="logo text-xl font-bold">MyLogo</div>
      <nav className="flex gap-4">
        <a href="#" className="hover:text-purple-600">Rooms</a>
        <a href="#" className="hover:text-purple-600">Mansion</a>
        <a href="#" className="hover:text-purple-600">Countryside</a>
      </nav>
      <div className="flex gap-4">
        <input 
          type="text" 
          placeholder="Search..." 
          className="border rounded px-2 py-1"
        />
        <button className="px-4 py-1 bg-purple-600 text-white rounded">Sign In</button>
        <button className="px-4 py-1 border rounded">Sign Up</button>
      </div>
    </header>
  );
};

export default Header;
