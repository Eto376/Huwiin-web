"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const current = localStorage.getItem("currentUser");
    if (!current) router.push("/login");
    else setUser(JSON.parse(current));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 space-y-4">
      <h1 className="text-3xl font-bold">Welcome, {user.email}</h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
      >
        Logout
      </button>
      <Link href="/homePage">
        <h1 className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Цааш нэвтрэх
        </h1>
      </Link>
    </div>
  );
}
