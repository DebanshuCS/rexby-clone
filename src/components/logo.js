// src/components/Logo.js
import React from "react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      {/* Logo Icon */}
      <img
        src="/rexby-logo.png" // save your logo image in /public
        alt="Rexby Logo"
        className="w-8 h-8"
      />
      {/* Wordmark */}
      <span
        className="text-2xl font-bold"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        Rexby
      </span>
    </div>
  );
}
