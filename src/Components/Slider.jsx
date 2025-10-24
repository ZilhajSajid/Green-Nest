import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
const Slider = () => {
  const slides = [
    {
      id: 1,
      title: "Bring Greenery to Your Home",
      subtitle: "Explore our collection of indoor plants",
      image: "https://picsum.photos/1200/400?random=1",
    },
    {
      id: 2,
      title: "Air-Purifying Plants",
      subtitle: "Breathe fresh and clean air every day",
      image: "https://picsum.photos/1200/400?random=2",
    },
    {
      id: 3,
      title: "Decorate with Nature",
      subtitle: "Stylish plant pots & accessories",
      image: "https://picsum.photos/1200/400?random=3",
    },
  ];

  return (
    <div className="w-full h-[400px] mt-5">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="h-full flex flex-col items-center justify-center text-center bg-green-50"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-green-700">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl text-gray-800 mt-2">
                {slide.subtitle}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
