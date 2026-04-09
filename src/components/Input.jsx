import React from "react";

const Input = ({
  label,
  type = "text",
  placeholder,
  name,
  onChange,
  value,
}) => {
  return (
    <div className="mb-4">
      <label className="text-sm text-purple-600 font-medium">
        {label}
      </label>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full mt-1 p-2 border rounded-lg outline-none"
      />
    </div>
  );
};

export default Input;
