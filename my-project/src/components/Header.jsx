import { useState } from "react";

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center">
      <div className="items-center mt-5 flex bg-[#2987FF] sm:bg-[#FFFFFF] md:bg-[#FFFFFF] justify-between w-[90%] h-20 px-4 relative rounded-2xl shadow-md">
        {/* ЛОГОТИП */}
        <span className="text-2xl font-black text-white md:text-black">
          Bus Travelar
        </span>

        {/* НАВИГАЦИЯ (видна только на больших экранах) */}
        <div className="hidden md:flex items-center justify-around space-x-6">
          <a className="text-lg font-normal text-black" href="#home">Home</a>
          <a className="text-lg font-normal text-black" href="#abouth">About</a>
          <a className="text-lg font-normal text-black" href="#tour">Tour</a>
          <a className="text-lg font-normal text-black" href="#package">Package</a>
          <a className="text-lg font-normal text-black" href="#contact">Contact</a>
        </div>

        {/* КНОПКА BOOK TRIP (всегда видна) */}
        <button className="hidden md:flex text-white bg-[#2987FF] items-center text-xl justify-center rounded-3xl w-35 h-10">
          Book Trip
        </button>

        {/* БУРГЕР-КНОПКА (только на телефонах) */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            // крестик
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="M2 2l12 12M14 2L2 14" stroke="white" strokeWidth="2" />
            </svg>
          ) : (
            // бургер
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
            </svg>
          )}
        </button>

        {/* МОБИЛЬНОЕ МЕНЮ */}
        {open && (
          <div className="absolute top-20 left-0 w-full bg-[#2987FF] flex flex-col items-center space-y-4 py-6 sm:hidden z-10">
            <a className="text-lg text-white" href="#home">Home</a>
            <a className="text-lg text-white" href="#abouth">About</a>
            <a className="text-lg text-white" href="#tour">Tour</a>
            <a className="text-lg text-white" href="#package">Package</a>
            <a className="text-lg text-white" href="#contact">Contact</a>
            <button className="bg-[#2987FF] text-white rounded-3xl w-35 h-10">
              Book Trip
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
