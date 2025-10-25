export const Abouth = () => {
  return (
    <div className="mt-15 flex justify-center">
      <div
        id="abouth"
        className="w-[95%] md:w-[90%] lg:w-[85%] flex flex-col items-center"
      >
        {/* Заголовок */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center sm:text-left">
          Popular Destination
        </h1>

        {/* Подзаголовок */}
        <p className="text-base sm:text-lg text-[#737373] text-center sm:text-left mt-2">
          Discover the Most Loved Destination Around the Globe
        </p>

        {/* Контейнер карточек */}
        <div className="flex flex-col sm:flex-row justify-center gap-10 mt-10">
          {/* Карточка 1 */}
          <div className="w-[100%] sm:w-[280px] md:w-[300px] lg:w-[350px] h-[50vh] flex flex-col">
            <img
              className="rounded-2xl w-full h-[65%] object-cover"
              src="/Images/card.jpg"
              alt=""
            />
            <div className="flex justify-between items-center mt-3">
              <div className="w-[75%]">
                <p className="font-bold text-xl">
                  Sacred Calm at Badrinath Temple.
                </p>
                <p className="text-base text-[#737373]">
                  Badrinath, Uttarakhand, India
                </p>
              </div>
              <span className="text-white text-lg px-5 py-1 rounded-2xl bg-[#2987FF]">
                4.7
              </span>
            </div>
          </div>

          {/* Карточка 2 */}
          <div className="w-[100%] sm:w-[280px] md:w-[300px] lg:w-[350px] h-[50vh] flex flex-col">
            <img
              className="rounded-2xl w-full h-[65%] object-cover"
              src="/Images/card2.jpg"
              alt=""
            />
            <div className="flex justify-between items-center mt-3">
              <div className="w-[75%]">
                <p className="font-bold text-xl">
                  Sacred Calm at Badrinath Temple.
                </p>
                <p className="text-base text-[#737373]">
                  Badrinath, Uttarakhand, India
                </p>
              </div>
              <span className="text-white text-lg px-5 py-1 rounded-2xl bg-[#2987FF]">
                4.7
              </span>
            </div>
          </div>

          {/* Карточка 3 */}
          <div className="w-[100%] sm:w-[280px] md:w-[300px] lg:w-[350px] h-[50vh] flex flex-col">
            <img
              className="rounded-2xl w-full h-[65%] object-cover"
              src="/Images/card3.webp"
              alt=""
            />
            <div className="flex justify-between items-center mt-3">
              <div className="w-[75%]">
                <p className="font-bold text-xl">
                  Sacred Calm at Badrinath Temple.
                </p>
                <p className="text-base text-[#737373]">
                  Badrinath, Uttarakhand, India
                </p>
              </div>
              <span className="text-white text-lg px-5 py-1 rounded-2xl bg-[#2987FF]">
                4.7
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
