import React from "react";

interface PillProps {
  label: string;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200"
    >
      {label}
    </button>
  );
};

export default Pill;
