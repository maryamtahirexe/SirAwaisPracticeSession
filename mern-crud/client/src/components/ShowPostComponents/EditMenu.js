"use client";

import { useState } from "react";

function EditMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <p>
        <button
          className="text-gray-500 hover:text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </p>

      {menuOpen && (
        <div className="action-menu flex flex-col bg-white border rounded-lg shadow-lg p-2 right-0 pt-2">
          <button
            onClick={editItem}
            className="text-blue-500 hover:text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-100 focus:outline-none"
          >
            Edit
          </button>
          <button
            // onClick={deleteItem}
            className="text-red-500 hover:text-red-700 px-4 py-2 rounded-lg hover:bg-red-100 focus:outline-none mt-1"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default EditMenu;
