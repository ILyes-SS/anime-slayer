import React, { useId } from "react";

const TextInput = ({ value, onChange, placeholder, label, type }) => {
  const id = useId();
  return (
    <div className="max-w-xl mb-3 mx-auto px-4 sm:px-0">
      <label htmlFor={id} className="block text-gray-200 dark:text-gray-400 text-sm font-medium mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          required
          placeholder={placeholder}
          className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400 transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-gray-100 hover:border-gray-400 dark:hover:border-gray-500 shadow-sm"
          name={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type={type}
        />
      </div>
    </div>
  );
};

export default TextInput;
