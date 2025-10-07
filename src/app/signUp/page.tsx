"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [showpassword, setShowpassword] = useState(false);

  const handleSignup = (e: any) => {
    e.preventDefault();
    setError("");

    if (!email || !password) return setError("Бүх талбарыг бөглөнө үү");
    if (password !== confirm) return setError("Нууц үг таарахгүй байна");

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u: any) => u.email === email)) {
      return setError("Имэйл бүртгэгдсэн байна");
    }

    users.push({ email, pass: password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Бүртгэл амжилттай! Та одоо нэвтэрч болно.");
    router.push("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-4 text-center">Signup</h1>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleSignup} className="flex flex-col space-y-4">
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
          <div className="border p-2 rounded flex justify-between">
            <input
              type={showpassword ? "text" : "password"}
              placeholder="Confirm Password"
              className="flex-grow outline-none"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
            <button onClick={() => setShowpassword(!showpassword)}>
              {showpassword ? "Hide" : "Show"}
            </button>
          </div>
          <button
            type="submit"
            className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
          >
            Signup
          </button>
        </form>
        <p className="text-center text-sm mt-3">
          Аль хэдийн бүртгэлтэй юу?{" "}
          <a href="/login" className="text-blue-500 underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
