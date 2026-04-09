import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

const Login = () => {
  const nav = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    if (!storedUser) {
      alert("No account found. Please signup first.");
      return;
    }

    if (
      form.email === storedUser.email &&
      form.password === storedUser.password
    ) {
      alert("Login successful");
      nav("/account");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-2">
        Signin to your PopX account
      </h1>

      <p className="text-gray-500 mb-4">
        Lorem ipsum dolor sit amet...
      </p>

      <Input
        label="Email Address"
        name="email"
        value={form.email}
        placeholder="Enter email"
        onChange={handleChange}
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={form.password}
        placeholder="Enter password"
        onChange={handleChange}
      />

      <Button
        className={`${
          form.email && form.password
            ? "bg-purple-600"
            : "bg-gray-400"
        }`}
        onClick={handleSubmit}
      >
        Login
      </Button>
    </div>
  );
};

export default Login;