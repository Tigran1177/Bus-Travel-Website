export const Rate = () => {
  return (
    <div className="flex justify-center px-4 sm:px-6 md:px-10 py-12">
      <div className="w-full max-w-[1100px] flex flex-col sm:flex-row justify-around items-center gap-8 sm:gap-6 md:gap-8 lg:gap-10">

        {/* 1️⃣ Years Experience */}
        <div className="w-full sm:w-[30%] bg-white rounded-2xl shadow-2xl shadow-gray-300 flex flex-col items-center justify-center py-10 sm:py-8 transition-all hover:scale-105 duration-300">
          <p className="text-[#2987FF] text-7xl md:text-8xl font-light">10+</p>
          <p className="text-lg md:text-xl sm:text-base text-[#B9B9BB] mt-2">
            Years Experience
          </p>
        </div>

        {/* 2️⃣ Happy Clients */}
        <div className="w-full sm:w-[30%] bg-white rounded-2xl shadow-2xl shadow-gray-300 flex flex-col items-center justify-center py-10 sm:py-8 transition-all hover:scale-105 duration-300">
          <p className="text-[#2987FF] text-7xl md:text-8xl font-light">12k</p>
          <p className="text-lg md:text-xl sm:text-base text-[#B9B9BB] mt-2">
            Happy Clients
          </p>
        </div>

        {/* 3️⃣ Overall Ratings */}
        <div className="w-full sm:w-[30%] bg-white rounded-2xl shadow-2xl shadow-gray-300 flex flex-col items-center justify-center py-10 sm:py-8 transition-all hover:scale-105 duration-300">
          <p className="text-[#2987FF] text-7xl md:text-8xl font-light">4.8</p>
          <p className="text-lg md:text-xl sm:text-base text-[#B9B9BB] mt-2">
            Overall Ratings
          </p>
        </div>

      </div>
    </div>
  );
};
