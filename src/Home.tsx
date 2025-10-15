import React from "react";
import Header from "./components/Header";

const Home = () => {
  const handleClick = () => {
    window.location.href = "/houses";
  };
  return (
    <>
      <Header />

      <div className="relative w-full h-screen overflow-hidden bg-gray-950">
        <div className="absolute inset-0 bg-black opacity-70 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-cyan-900/50 z-10"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-20">
          <h1 className="text-7xl md:text-9xl font-bold text-purple-500 drop-shadow-lg">
            Cyberından.com
          </h1>
          <p className="text-2xl md:text-4xl text-purple-400 mt-4 drop-shadow-md">
            Night City'deki yeni evleri keşfet
          </p>

          <button
            onClick={handleClick}
            className="cursor-pointer mt-8 px-8 py-4 bg-purple-400 text-white font-bold rounded-lg shadow-lg hover:bg-purple-700 transition-all duration-600 transform  hover:scale-102 "
          >
            Yeni Evlere Bağlantı Yap
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
