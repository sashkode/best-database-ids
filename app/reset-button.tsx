'use client';

import { resetDatabase } from "./actions";

export const ResetButton = () => {
    return (
        <button 
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200 active:scale-95 transform" 
          onClick={() => {
            resetDatabase()
          }}
        >
          Reset Database
        </button>
    );
};