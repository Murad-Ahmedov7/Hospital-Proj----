
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination"; 
import Card from "../../components/Card";
import { Navigation, Autoplay, Pagination } from "swiper/modules";


export default function FeaturedProducts({slides}) {
  return (
    <>
        <div className="flex flex-col justify-center items-center h-[20%] gap-7 ">
            <p className="text-gray-600 text-2xl font-bold">Best Items  </p>
            <p className="font-bold text-5xl">Our Featured Products</p>
    
          </div>
    
          <div className="flex gap-5 items-center justify-center font-semibold">
            <p>All</p>
            <p>Cardiology</p>
            <p>Neurology</p>
            <p>Pediatrics</p>
            <p>Gynecology</p>
    
          </div>
    
    
            <Swiper
              modules={[Navigation, Autoplay,Pagination]}
              slidesPerView={3} 
              navigation
       
              loop
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
                pagination={{ clickable: true }}
                
              className="w-[90%] flex justify-center items-center relative"
              
            >
              {slides.map((s, i) => (
                <SwiperSlide key={i}>
                  <Card s={s}/>
                </SwiperSlide>
              ))}
            </Swiper>
    
    </>
  )
}
