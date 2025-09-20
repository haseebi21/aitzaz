"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-800">
          The Beauty of Rivers
        </h1>
        <p className="mt-4 text-lg text-gray-700">
          Rivers are the lifelines of our planet, bringing water, food, and life 
          to millions. They connect cities, nurture nature, and inspire peace.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-700 text-white rounded-lg shadow hover:bg-blue-800 transition">
          Explore Rivers
        </button>
      </section>

      {/* Rivers Info Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-800">Indus River</h3>
          <p className="mt-2 text-gray-600">
            One of the longest rivers in Asia, flowing through Pakistan with 
            historical and cultural importance.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-800">Nile River</h3>
          <p className="mt-2 text-gray-600">
            The world’s longest river, flowing through Africa and supporting 
            civilizations for thousands of years.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-800">Amazon River</h3>
          <p className="mt-2 text-gray-600">
            Known for its vast rainforest ecosystem, it carries more water than 
            any other river on Earth.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Rivers of the World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;