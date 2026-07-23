import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getCarpetImage, overlayColor } from "../consts/const";
import type { cardPropeType } from "../type/type";
import { faEye, faPlus } from "@fortawesome/free-solid-svg-icons";


const Card = ({
  id,
  price,
  Shoulder,
  pileYarn,
  bgClr,
  designName,
  reeds,
  numPic,
  picks,
  onClick,
 openMobile
 ,onClockCard
  
}: cardPropeType) => {

 const isOpen = openMobile === id;
  return (
    <div onClick={onClockCard} className=" shadow-md/50 shadow-black  hover:shadow-3xl rounded lg:w-55 w-45 h-70 relative  group cursor-pointer overflow-hidden">
      <div className="w-full h-full">
        <img
         src={getCarpetImage(reeds, numPic)}
          alt="فرش زرین نقش کاشان"
          className={`lg:group-hover:scale-107 ${isOpen && "scale-107 "} object-cover w-full h-full scale-100 transition-all duration-500`}
        />
      </div>
      <div className={`${isOpen && "top-20"} flex w-40 justify-around items-center h-8 rounded-4xl bg-black/40 backdrop-blur-sm absolute -top-10  lg:group-hover:top-20 transition-all duration-500 left-3`}>
        <FontAwesomeIcon
          icon={faEye}
          className="text-white hover:scale-100 transition-all scale-80 "
          size="2x"
          onClick={onClick}
        />
        <div className="hover:scale-105 transition-all scale-90 flex group/card mr-1">
          <FontAwesomeIcon icon={faPlus} className="text-white" size="1x" />
          <p className="text-white text-[10px]  ">افزودن به سبد خرید</p>
        </div>
      </div>
      <div
        className={`inset-0 ${overlayColor} absolute pl-2 rounded
    inset-0
     ${isOpen ? "translate-y-40" :"translate-y-full"}
    
    
    lg:group-hover:translate-y-45
    transition-transform
   
    duration-500`}
      >
        <p className="text-sm">قیمت : {price} تومان</p>
        <p className="text-sm">شانه : {Shoulder}</p>
        <p className="text-sm">جنس نخ : {pileYarn}</p>
        <p className="text-sm">زمینه: {bgClr}</p>
        <p className="text-sm">نام طرح: {designName}</p>
        <p className="text-sm">تراکم : {picks}</p>
      </div>
    </div>
  );
};

export default Card;
