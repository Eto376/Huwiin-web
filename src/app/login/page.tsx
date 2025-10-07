"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showpassword, setShowpassword] = useState(false);

  const handleLogin = (e: any) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u: any) => u.email === email && u.pass === password
    );

    if (!user) return setError("Имэйл эсвэл нууц үг буруу байна");

    localStorage.setItem("currentUser", JSON.stringify(user));
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-4 text-center">Login</h1>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleLogin} className="flex flex-col space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="border p-2 rounded flex justify-between">
            <input
              type={showpassword ? "text" : "password"}
              placeholder="Password"
              className="flex-grow outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button onClick={() => setShowpassword(!showpassword)}>
              {showpassword ? "Hide" : "Show"}
            </button>
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Login
          </button>
        </form>
        <p className="text-center text-sm mt-3">
          Бүртгэлгүй байна уу?{" "}
          <a href="/signUp" className="text-green-600 underline">
            Signup
          </a>
        </p>
      </div>
    </div>
  );
}
