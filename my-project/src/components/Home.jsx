export const Home = () => {
  return (
    <div className="flex justify-center">
      <div
        className="
          bg-[url('/Images/B11R-cover-image.avif')]    /* 📱 фон для телефона */
          sm:bg-[url('/Images/B11R-cover-image.avif')] /* 💻 фон для больших экранов */
          bg-cover bg-center
          mt-2.5 h-[85vh] rounded-4xl w-[95%] 
          flex items-center
        "
      >
        {/* Контент слева */}
        <div
          className="
            flex flex-col justify-center text-left 
            gap-4 pl-6 pr-4 md:pl-16 
            max-w-[600px]
          "
        >
          <p className="text-sm sm:text-base md:text-lg">
            BUS YOUR TRAVEL JOURNEY
          </p>

          <h1
            className="
              text-3xl sm:text-5xl md:text-6xl lg:text-7xl 
              font-Inter font-medium
            "
          >
            Where Every Bus Ride Feels Maggiel!
          </h1>

          <button
            className="
              text-white cursor-pointer bg-[#2987FF] 
              flex items-center justify-center 
              text-sm sm:text-lg rounded-3xl
              w-36 h-10 sm:w-40 sm:h-12 mt-4
              hover:bg-[#1a6fe0] transition-colors
            "
          >
            Book a Trip Now
          </button>
        </div>
      </div>
    </div>
  );
};
