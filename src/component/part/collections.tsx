import { numReeds } from "../../consts/const";
import CardColl from "../cardColl";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/navigation";
import "swiper/css";
import { Navigation } from "swiper/modules";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
const Collections = () => {
  return (
    <div className=" flec justify-center items-center w-full h-120 flex gap-3">
      <div className="hidden lg:flex gap-4 justify-center w-full ">
       
        {
          numReeds.map((k,index)=><CardColl key={index} {...k} />)
        }
      </div>
      <div className="w-70 md:w-145 shadow-black shadow-2xl text-center h-fit relative lg:hidden">
        <FontAwesomeIcon
          icon={faChevronRight}
          className={`absolute -right-8 top-50 next-btn cursor-pointer`}
        />
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          breakpoints={{
             768: {
                slidesPerView: 2,
                spaceBetween :15,
              }
          }}
        >
          {numReeds.map((k) => (
            <SwiperSlide>
              <CardColl key={k.id} {...k} />
            </SwiperSlide>
          ))}
        </Swiper>
        <FontAwesomeIcon
          icon={faChevronLeft}
          className={`absolute -left-8 top-50 prev-btn cursor-pointer`}
        />
      </div>
    </div>
  );
};

export default Collections;
{
  /* {Array.from({ length: 5 }, (_, index) => (
          <CardColl key={index} />
        ))} */
}
