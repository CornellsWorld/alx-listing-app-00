// components/common/Categories.tsx
"use client";

import { Home, Bed, Mountain, Trees, Bath, Hotel, Tent, Sun, Filter, List } from "lucide-react";

const categories = [
  { label: "All", icon: Home },
  { label: "Top Villa", icon: Hotel },
  { label: "Free Reschedule", icon: Sun },
  { label: "Book Now, Pay later", icon: Bed },
  { label: "Self Checkin", icon: Bath },
  { label: "Instant Book", icon: Mountain },
];

export default function Categories() {
  return (
    <div className="w-full bg-white border-y py-3">
      <div className="max-w-7xl mx-auto flex items-center gap-6 px-4 overflow-x-auto scrollbar-hide">
        
        {/* Category Items */}
        <div className="flex items-center gap-6">
          {categories.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="flex items-center gap-2 text-gray-600 hover:text-black transition font-medium whitespace-nowrap"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        

       
      </div>
    </div>
  );
}
