import { useState } from "react";
import Modal from "../modal";

import type { newImg } from "../../type/type";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ImgCard from "../imgCard";
import { Navigation, Pagination, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
const NewProduct = ({imgColl,describtion,diriction,navigationId,nameNewProduct}:{nameNewProduct:string,imgColl:newImg[] ,describtion:string,diriction:boolean,navigationId:string}) => {
  const [selectedProduct, setSelectedProduct] = useState<newImg | null>();
  return (
    <div className="pr-15 flex flex-col items-center  justify-center ">
    
      <div className={`md:gap-10 flex justify-around ${diriction ? " md:flex-row lg:flex-row":"lg:flex-row-reverse md:flex-row-reverse" } flex-col  w-3/4`}>
        <div className="rounded-2xl shadow-black shadow-2xl w-80 h-100 relative ">
          <FontAwesomeIcon
            icon={faChevronRight}
            className={`absolute lg:-right-8 -right-4 top-50 next-btn-${navigationId} cursor-pointer`}
          />
          <Swiper
            className="my-swiper"
            slidesPerView={1}
            spaceBetween={5}
            loop
            speed={500}
            centeredSlides
            modules={[Navigation, Pagination, EffectFade]}
            navigation={{
              nextEl: `.next-btn-${navigationId}`,
              prevEl: `.prev-btn-${navigationId}`,
            }}
            effect="fade"
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 1,
              },
              1024: {
                slidesPerView: 1,
              },
            }}
            grabCursor
          >
            {imgColl.map((n) => (
              <SwiperSlide key={n.id}>
                <ImgCard srcImg={n.img} nameNewProduct={nameNewProduct} onClick={() => setSelectedProduct(n)} />
              </SwiperSlide>
            ))}
          </Swiper>
          <FontAwesomeIcon
            icon={faChevronLeft}
            className={`absolute lg:-left-8 -left-4  top-50 prev-btn-${navigationId} cursor-pointer`}
          />
        </div>
        <div className="rounded justify-center text-shadow-2xs w-90 h-100 p-2 flex items-center">
          <p className="text-justify">
           {describtion}
          </p>
        </div>
      </div>
      {selectedProduct && (
        <Modal
          onlyImg={false}
          onClose={() => setSelectedProduct(null)}
          srcImg={selectedProduct.img}
          nameNewProduct={nameNewProduct}
        />
      )}
    </div>
  );
};

export default NewProduct;
