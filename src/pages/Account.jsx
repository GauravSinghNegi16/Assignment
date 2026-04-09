import { useEffect, useState } from "react";
import profileImg from "../assets/profile.avif";

const Account = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    setUser(data);
  }, []);

  if (!user) return <p>No user data</p>;

  return (
    <div className="h-full flex flex-col">
      <h1 className="font-semibold text-lg mb-4">Account Settings</h1>

      <div className="flex items-center gap-3 pb-4 border-b">
        <img
          src={profileImg}
          className="w-14 h-14 rounded-full object-cover"
          alt="profile"
        />

        <div>
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>Company: {user.company || "N/A"}</p>
        <p>Agency: {user.agency}</p>
      </div>

      <div className="flex-1 border-b border-dashed mt-6"></div>
    </div>
  );
};

export default Account;