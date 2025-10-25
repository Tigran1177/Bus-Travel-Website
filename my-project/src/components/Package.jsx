export const Package = () => {
  return (
    <div className="flex justify-center px-4 sm:px-6 md:px-10">
      <div id="package" className="w-full max-w-[1200px] flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-14 xl:gap-20 py-10">

        {/* Картинка */}
        <img
          className="w-full lg:w-[45%] h-auto rounded-2xl object-cover"
          src="/Images/showcase.webp"
          alt="Bus Travel Showcase"
        />

        {/* Текстовый блок */}
        <div className="w-full lg:w-[50%] flex flex-col items-center lg:items-start justify-evenly gap-6 text-center lg:text-left">
          <h1 className="font-bold text-4xl md:text-5xl sm:text-3xl leading-tight">
            Ignite Your Wanderlust with Every Bus Ride
          </h1>

          <p className="text-lg md:text-base sm:text-sm text-[#737373] leading-relaxed">
            Traveling by bus offers comfort and stunning views on your way to amazing destinations. 
            With spacious seats and air conditioning, you can relax and enjoy the ride, whether you're 
            heading to a vibrant city or a peaceful getaway. It’s the perfect way to travel affordably 
            and conveniently while experiencing the beauty of the journey.
          </p>

          <p className="text-lg md:text-base sm:text-sm text-[#737373] leading-relaxed">
            Explore the World by Bus with Ease. Hop on a bus and experience the joy of travel at your 
            own pace. From comfortable seating to scenic routes, our buses offer the perfect way to 
            explore cities, nature, and everything in between. Whether it's a quick trip or a long 
            adventure, sit back, relax, and enjoy the ride.
          </p>

<div className="imgbut cursor-pointer flex justify-center items-center"><p className="text-lg font-bold">Book A Bus Now</p></div>
          
        </div>
      </div>
    </div>
  );
};
