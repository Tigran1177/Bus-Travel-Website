import { useState } from "react";

export const Tour = () => {
  const [showInfo1, setShowInfo1] = useState(false);
  const [showInfo2, setShowInfo2] = useState(false);
  const [showInfo3, setShowInfo3] = useState(false);

  return (
    <div className="mt-40 lg:mt-32 md:mt-24 sm:mt-20">
      <div id="tour" className="w-full max-w-[1200px] mx-auto h-auto flex flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <h1 className="text-4xl lg:text-3xl md:text-2xl sm:text-xl font-bold text-center">
          Bus Travel, the Easy Way!
        </h1>
        <span className="text-lg lg:text-base md:text-sm sm:text-xs text-[#787C7F] mt-5 text-center">
          Effortless planning for Your Next Adventure
        </span>

        {/* Карточки */}
        <div className="w-full max-w-[1000px] mt-10 flex flex-col lg:flex-row justify-between items-center gap-6 md:gap-4 sm:gap-3">
          
          {/* Первый блок */}
          <div
            className="relative w-full lg:w-1/3 md:w-4/5 sm:w-full"
            onMouseEnter={() => setShowInfo1(true)}
            onMouseLeave={() => setShowInfo1(false)}
          >
            <div className="w-full h-55 md:h-50 sm:h-45 bg-[#F3F4F6] rounded-2xl flex flex-col justify-around p-4">
              <svg className="text-[#2987FF] w-7 h-7 transition-transform transform hover:translate-x-1"
                xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M2 15.5V2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.74.439L8 13.069l-5.26 2.87A.5.5 0 0 1 2 15.5M8.16 4.1a.178.178 0 0 0-.32 0l-.634 1.285a.18.18 0 0 1-.134.098l-1.42.206a.178.178 0 0 0-.098.303L6.58 6.993c.042.041.061.1.051.158L6.39 8.565a.178.178 0 0 0 .258.187l1.27-.668a.18.18 0 0 1 .165 0l1.27.668a.178.178 0 0 0 .257-.187L9.368 7.15a.18.18 0 0 1 .05-.158l1.028-1.001a.178.178 0 0 0-.098-.303l-1.42-.206a.18.18 0 0 1-.134-.098z"/>
              </svg>
              <p className="text-xl md:text-lg sm:text-base font-bold">Seamless Booking Process</p>
            </div>

            {showInfo1 && (
              <div className="absolute flex flex-col  justify-around top-full left-1/2 -translate-x-1/2 mt-[-260px] w-130 lg:w-80  h-64 bg-[#2987FF] shadow-lg rounded-xl p-4 text-sm text-gray-700 animate-fadeIn z-10">
                <svg className="text-white w-7 h-7 transition-transform transform hover:translate-x-1"
                  xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M2 15.5V2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.74.439L8 13.069l-5.26 2.87A.5.5 0 0 1 2 15.5M8.16 4.1a.178.178 0 0 0-.32 0l-.634 1.285a.18.18 0 0 1-.134.098l-1.42.206a.178.178 0 0 0-.098.303L6.58 6.993c.042.041.061.1.051.158L6.39 8.565a.178.178 0 0 0 .258.187l1.27-.668a.18.18 0 0 1 .165 0l1.27.668a.178.178 0 0 0 .257-.187L9.368 7.15a.18.18 0 0 1 .05-.158l1.028-1.001a.178.178 0 0 0-.098-.303l-1.42-.206a.18.18 0 0 1-.134-.098z"/>
                </svg>
                <p className="text-2xl md:text-xl sm:text-lg text-white mt-2">Seat Booking, one Click Away</p>
                <p className="text-lg md:text-base sm:text-sm text-white mt-2">From booking tickets to tracking your bus in real-time, everything is just a click away.</p>
              </div>
            )}
          </div>

          {/* Второй блок */}
          <div
            className="relative w-full lg:w-1/3 md:w-4/5 sm:w-full"
            onMouseEnter={() => setShowInfo2(true)}
            onMouseLeave={() => setShowInfo2(false)}
          >
            <div className="w-full h-55 md:h-50 sm:h-45 bg-[#F3F4F6] rounded-2xl flex flex-col justify-around p-4">
              <div className="flex">
                <svg className="w-7 h-7 text-[#2987FF] transition-transform transform hover:translate-x-1"
                  xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z"/>
                </svg>
                <svg className="text-[#2987FF] w-7 h-7 transition-transform transform hover:translate-x-1"
                  xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M7.022 1.566a1.13 1.13 0 0 1 1.96 0l6.857 11.667c.457.778-.092 1.767-.98 1.767H1.144c-.889 0-1.437-.99-.98-1.767z"/>
                </svg>
              </div>
              <p className="text-xl md:text-lg sm:text-base font-bold">Tailored Itineraries</p>
            </div>

            {showInfo2 && (
              <div className="absolute flex flex-col justify-around top-full left-1/2 -translate-x-1/2 mt-[-260px] w-80 h-64 bg-[#2987FF] shadow-lg rounded-xl p-4 text-sm text-gray-700 animate-fadeIn z-10">
                <div className="flex">
                  <svg className="w-7 h-7 text-white transition-transform transform hover:translate-x-1"
                    xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z"/>
                  </svg>
                  <svg className="text-white w-7 h-7 transition-transform transform hover:translate-x-1"
                    xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M7.022 1.566a1.13 1.13 0 0 1 1.96 0l6.857 11.667c.457.778-.092 1.767-.98 1.767H1.144c-.889 0-1.437-.99-.98-1.767z"/>
                  </svg>
                </div>
                <p className="text-2xl md:text-xl sm:text-lg text-white mt-2">Customized Plans Just for You</p>
                <p className="text-lg md:text-base sm:text-sm text-white mt-2">Everyone travels differently — that's why we create plans just for you.</p>
              </div>
            )}
          </div>

          {/* Третий блок */}
          <div
            className="relative w-full lg:w-1/3 md:w-4/5 sm:w-full"
            onMouseEnter={() => setShowInfo3(true)}
            onMouseLeave={() => setShowInfo3(false)}
          >
            <div className="w-full h-55 md:h-50 sm:h-45 bg-[#F3F4F6] rounded-2xl flex flex-col justify-around p-4">
              <svg className="text-[#2987FF] w-7 h-7 transition-transform transform hover:translate-x-1"
                xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8.5 2.687c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783"/>
              </svg>
              <p className="text-xl md:text-lg sm:text-base font-bold">Expert Local Insights</p>
            </div>

            {showInfo3 && (
              <div className="absolute flex flex-col justify-around top-full left-1/2 -translate-x-1/2 mt-[-260px] w-80 h-64 bg-[#2987FF] shadow-lg rounded-xl p-4 text-sm text-gray-700 animate-fadeIn z-10">
                <svg className="text-white w-7 h-7 transition-transform transform hover:translate-x-1"
                  xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8.5 2.687c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783"/>
                </svg>
                <p className="text-2xl md:text-xl sm:text-lg text-white mt-2">Insider Tips and Recommendations</p>
                <p className="text-lg md:text-base sm:text-sm text-white mt-2">From the best boarding points to local travel hacks, our insights are powered by real people.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};