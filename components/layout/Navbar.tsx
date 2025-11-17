// components/Navbar.tsx
import React from "react";

interface NavbarProps {
  brand: string;
  links: { name: string; href: string }[];
}

const Navbar: React.FC<NavbarProps> = ({ brand, links }) => {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">{brand}</div>
      <ul className="flex space-x-4">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="hover:text-gray-300">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
