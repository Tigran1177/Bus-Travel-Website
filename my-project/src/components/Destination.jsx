export const Destination = () => {
  return (
    <div className="flex flex-col items-center px-4 sm:px-6 md:px-12 py-12">
      {/* Заголовок */}
      <div className="max-w-[1100px] text-center mb-12">
        <p className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug">
          Discover Peace, Culture, and Devotion with Our Temple Bus
          <span className="block sm:inline ml-0 sm:ml-4 text-[#2987FF]">Travel</span>
        </p>
        <p className="text-base sm:text-lg text-[#737373] mt-4">
          Witness Stunning Landscapes from the Comfort of Your Bus Seat
        </p>
      </div>

      {/* Карточки */}
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-8 max-w-[1100px] w-full">
        
        {/* 1️⃣ Your Road Your Story */}
        <div className="bg-white w-full sm:w-[300px] rounded-2xl shadow-2xl shadow-gray-300 flex flex-col items-center justify-between p-6 hover:-translate-y-2 transition-all duration-300 hover:bg-[#f9f9f9]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            fill="#2987FF"
            viewBox="0 0 16 16"
            className="mb-4"
          >
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
          </svg>
          <p className="text-xl sm:text-2xl font-bold text-center mb-2">
            Your Road <br /> <span className="text-[#2987FF]">Your Story</span>
          </p>
          <p className="text-sm sm:text-base text-center text-[#555]">
            Experience the freedom of travel with our comfortable and reliable
            bus trips. Enjoy stunning views along the way while relaxing in
            spacious seats.
          </p>
        </div>

        {/* 2️⃣ Coastal Wonders */}
        <div className="bg-white w-full sm:w-[300px] rounded-2xl shadow-2xl shadow-gray-300 flex flex-col items-center justify-between p-6 hover:-translate-y-2 transition-all duration-300 hover:bg-[#f9f9f9]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            fill="#2987FF"
            viewBox="0 0 16 16"
            className="mb-4"
          >
            <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849" />
          </svg>
          <p className="text-xl sm:text-2xl font-bold text-center mb-2">
            Coastal <span className="text-[#2987FF]">Wonders</span>
          </p>
          <p className="text-sm sm:text-base text-center text-[#555]">
            Embark on a journey through mesmerizing coastal views — pristine beaches,
            stunning cliffs, and breathtaking ocean horizons.
          </p>
        </div>

        {/* 3️⃣ Historic Landmarks */}
        <div className="bg-white w-full sm:w-[300px] rounded-2xl shadow-2xl shadow-gray-300 flex flex-col items-center justify-between p-6 hover:-translate-y-2 transition-all duration-300 hover:bg-[#f9f9f9]">
          <div className="flex gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#2987FF" viewBox="0 0 16 16">
              <path d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#2987FF" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M7.022 1.566a1.13 1.13 0 0 1 1.96 0l6.857 11.667c.457.778-.092 1.767-.98 1.767H1.144c-.889 0-1.437-.99-.98-1.767z" />
            </svg>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-center mb-2">
            Historic <span className="text-[#2987FF]">Landmarks</span>
          </p>
          <p className="text-sm sm:text-base text-center text-[#555]">
            Explore the charm of historic landmarks on curated tours — from
            ancient wonders to modern icons, every stop tells a story.
          </p>
        </div>

      </div>
    </div>
  );
};
