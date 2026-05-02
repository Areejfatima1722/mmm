"use client";
import { useState } from "react";

export default function Page(){
  const [page,setPage]=useState<"home" | "destinations" | "gallery" | "about" | "contact">("home");

  const img={
    home:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    destinations:"https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    gallery:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    about:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-blue-100">
      <nav className="flex justify-between p-4 bg-blue-600 text-white">
        <h1>Travel</h1>
        <div className="flex gap-6">
          {["home","destinations","gallery","about","contact"].map(p=>(
            <button key={p} onClick={()=>setPage(p as "home" | "destinations" | "gallery" | "about" | "contact")}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-blue-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}