import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

const Signup = () => {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill required fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));

    nav("/account");
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">
        Create your PopX account
      </h1>

      <Input name="name" label="Full Name" onChange={handleChange} />
      <Input name="phone" label="Phone number" onChange={handleChange} />
      <Input name="email" label="Email address" onChange={handleChange} />
      <Input name="password" type="password" label="Password" onChange={handleChange} />
      <Input name="company" label="Company name" onChange={handleChange} />

      <div className="mb-4">
        <p className="mb-2">Are you an Agency?</p>
        <div className="flex gap-4">
          <label>
            <input
              type="radio"
              name="agency"
              value="Yes"
              checked={form.agency === "Yes"}
              onChange={handleChange}
            /> Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              value="No"
              checked={form.agency === "No"}
              onChange={handleChange}
            /> No
          </label>
        </div>
      </div>

      <Button className="bg-purple-600" onClick={handleSubmit}>
        Create Account
      </Button>
    </div>
  );
};

export default Signup;