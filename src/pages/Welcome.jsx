import React from "react";

import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Welcome = () => {
  const nav = useNavigate();

  return (
    <div className="flex flex-col justify-end h-[650px]">
      <div>
        <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 mb-4">Lorem ipsum dolor sit amet...</p>

        <Button className="bg-purple-600 mb-2" onClick={() => nav("/signup")}>
          Create Account
        </Button>

        <Button
          className="bg-purple-300 text-black"
          onClick={() => nav("/login")}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
};

export default Welcome;
