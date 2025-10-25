export const Foother = () => {
  return (
    <div className="">
      <div id="contact" className="bg-[#F3F4F6] flex flex-wrap items-center justify-around mt-20 w-full h-auto py-10 px-5 gap-10">
        {/* Левая часть */}
        <div className="h-auto w-[350px] flex flex-col justify-around gap-4 text-center sm:text-left">
          <p className="text-3xl font-bold">Bus Travell</p>
          <p className="text-[#737373] text-lg">
            Explore the world with ease and excitement through our all-in-one
            bus travel platform. Your journey begins here — where smooth
            planning meets unforgettable road experiences.
          </p>
          <div className="flex justify-center sm:justify-start gap-4 mt-4">
            {/* Instagram */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-9 p-2 rounded-full bg-blue-600 text-white"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 0C5.829 0 5.556.01 4.703.048..." />
            </svg>
            {/* Facebook */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-9 p-2 rounded-full bg-blue-600 text-white"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M16 8.049c0-4.446-3.582-8.05..." />
            </svg>
            {/* YouTube */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-9 p-2 rounded-full bg-blue-600 text-white"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8.051 1.999h.089c.822.003..." />
            </svg>
          </div>
        </div>

        {/* Быстрые ссылки */}
        <div className="w-[180px] flex flex-col justify-evenly text-center sm:text-left gap-2">
          <p className="text-2xl font-bold">Quick Links</p>
          {["Home", "Bus", "Hotels", "Cruise"].map((item) => (
            <p
              key={item}
              className="text-lg text-[#737373] hover:text-[#2987FF] cursor-pointer"
            >
              {item}
            </p>
          ))}
        </div>

        {/* Контакты */}
        <div className="h-auto w-[180px] flex flex-col justify-evenly text-center sm:text-left gap-2">
          <p className="text-xl font-bold">Contact Us</p>
          <p className="text-[#737373]">+374 43677676</p>
          <p className="text-[#737373]">Info@Bustravel</p>
          <p className="text-[#737373]">Agra India</p>
        </div>

        {/* Подписка */}
        <div className="w-[260px] flex flex-col justify-evenly gap-3 text-center sm:text-left">
          <p className="text-2xl font-bold">Subscribe</p>
          <input
            className="w-full h-10 border-2 border-black rounded-md px-2"
            type="text"
            placeholder="Enter your email"
          />
          <button className="w-full h-10 bg-[#2987FF] text-white rounded-md hover:bg-[#1f6cd8]">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};
