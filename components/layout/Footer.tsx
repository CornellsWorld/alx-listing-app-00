import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 p-4 text-center text-sm text-gray-600">
      &copy; {new Date().getFullYear()} MyPropertyApp. All rights reserved.
    </footer>
  );
};

export default Footer;
