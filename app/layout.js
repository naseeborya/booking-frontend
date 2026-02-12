"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./globals.css";
import { getUserFromSession } from "../lib/session"; // <-- relative import works now

export default function RootLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const user = getUserFromSession();

    console.log("Layout user:", user);

    if (!user && window.location.pathname !== "/login") {
      router.push("/login");
    }
  }, []);

  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
