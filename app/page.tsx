"use client";
import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) {
      alert("Please enter a city");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=29a0a080520a151ea5a09582b5d466ed&units=metric`
      );

      const data = await res.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert("City not found");
        setWeather(null);
      }
    } catch (error) {
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 text-white relative overflow-hidden">

      {/* Floating Image */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/1163/1163624.png"
        className="absolute top-10 left-10 w-20 animate-bounce opacity-80"
      />

      <img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        className="absolute bottom-10 right-10 w-24 animate-pulse opacity-80"
      />

      {/* Heading */}
      <div className="text-center animate-fadeIn">
        <h1 className="text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white drop-shadow-lg">
          🌦️ Weather App
        </h1>

        <p className="text-xl mb-6 text-blue-100 tracking-wide">
          Know the weather of your city
        </p>
      </div>

      {/* Search Box */}
      <div className="backdrop-blur-md bg-white/20 p-4 rounded-xl shadow-lg flex gap-2 transition transform hover:scale-105">
        <input
          className="p-2 rounded border outline-none text-black"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          onClick={getWeather}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="mt-4 text-lg animate-pulse">Fetching weather...</p>
      )}

      {/* Weather Card */}
      {weather && weather.main && (
        <div className="mt-8 backdrop-blur-lg bg-white/30 text-white rounded-2xl shadow-2xl p-6 w-80 text-center transform hover:scale-105 transition duration-500 animate-fadeIn">

          <h2 className="text-2xl font-semibold mb-2">
            {weather.name}
          </h2>

          <img
            className="mx-auto"
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <p className="text-3xl font-bold">
            {weather.main.temp}°C
          </p>

          <p className="capitalize mb-4">
            {weather.weather[0].description}
          </p>

          <div className="flex justify-between text-sm">
            <p>💧 {weather.main.humidity}%</p>
            <p>🌬️ {weather.wind.speed} km/h</p>
          </div>

        </div>
      )}

      {/* Custom Animation */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 1.2s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </div>
  );
}