"use client";
import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-800 via-pink-600 to-indigo-700 text-white font-sans">
      {/* Header */}
      <header className="text-center py-10">
        <h1 className="text-5xl font-extrabold text-yellow-300 drop-shadow-lg animate-pulse">
          ✨ Magic Library ✨
        </h1>
        <p className="text-lg mt-2">By Samra Manak</p>
      </header>

      {/* Home Section */}
      <section className="text-center px-6 py-10">
        <h2 className="text-3xl font-semibold mb-4">Welcome to the World of Magic Books</h2>
        <p className="max-w-2xl mx-auto mb-8">
          Step into the Magic Library — a place where every book glows with mystery and wonder.
          Unlock stories of dreams, fantasy, and ancient secrets waiting just for you.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Image
            src="/lib1.jpg"
            alt="Magical Library"
            width={350}
            height={230}
            className="rounded-2xl shadow-xl hover:scale-105 transition-transform"
          />
          <Image
            src="/lib2.jpg"
            alt="Books of Light"
            width={350}
            height={230}
            className="rounded-2xl shadow-xl hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white/10 text-center py-10 px-6 mx-4 mt-10 rounded-2xl">
        <h2 className="text-3xl font-semibold mb-4">About Magic Library</h2>
        <p className="max-w-2xl mx-auto text-lg">
          The <span className="text-yellow-300 font-bold">Magic Library</span> is a dream project by{" "}
          <span className="font-bold text-pink-300">Samra Manak</span>. 
          It celebrates the beauty of knowledge, stories, and imagination. 
          Here, every book holds a spark of magic, and every reader becomes a dreamer.
        </p>
        <div className="mt-6 flex justify-center">
          <Image
            src="/books.jpg"
            alt="Magic Books"
            width={400}
            height={250}
            className="rounded-2xl shadow-2xl"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="text-center py-10">
        <h2 className="text-3xl font-semibold mb-4">Contact Me</h2>
        <p className="text-lg mb-4">
          Want to visit the Magic Library or share your favorite spellbook?
        </p>
        <p className="text-xl font-bold text-yellow-300">📞 | Samra Manak</p>
        <div className="flex justify-center mt-6">
          <Image
            src="/boo.jpg"
            alt="Contact Magic"
            width={350}
            height={230}
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 mt-10 bg-white/10 rounded-t-2xl">
        <p className="text-sm">© 2025 Magic Library by Samra Manak</p>
      </footer>
    </div>
  );
}
