import React from "react";
import Navbar from "./Navbar.js";
import Footer from "./Footer.js";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen w-full text-foreground selection:bg-white/20 selection:text-white font-body overflow-x-hidden">
      {/* Background Video (Fixed) */}
      <div className="fixed inset-0 z-0 h-full w-full bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-60 lg:opacity-70"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
        {/* Cinematic gradient overlay for bottom sections */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-[1]" />
      </div>

      <Navbar />
      
      <main className="relative z-10 w-full pt-32">
        {children}
      </main>

      <Footer />
    </div>
  );
}
