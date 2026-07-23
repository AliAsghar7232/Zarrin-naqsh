import { useNavigate } from "react-router-dom";
import { productsFu } from "../consts/ProductsConts";
import type { NumReeds } from "../type/type";
import { getCollImage } from "../consts/const";

const CardColl = ({ reeds, kind, discribeColl }: NumReeds) => {
  const count = productsFu.filter((k) => k.reeds === reeds).length;
  const navigate = useNavigate();
  return (
    <div
      className=" rounded w-70 h-110 mx-auto shadow-2xl shadow-black/50 group overflow-hidden   relative cursor-pointer "
      onClick={() => navigate(`/mainPage/collProduct/${reeds}`)}
    >
      <div className="group-hover:scale-110 transition-transform duration-700  w-90 h-110">
        <img
          alt="زرین نقش کاشان"
          src={getCollImage(reeds)}
          className="w-70 h-100"
        />
      </div>
      <div className="inset-0 bg-white/20 text-center absolute  backdrop-blur-md w-full h-full  translate-y-75 rounded p-1">
        <p className="text-yellow-400 font-bold text-[18px]"> {kind} </p>
        <div className="h-px w-full bg-linear-to-r  from-transparent m-1 via-green-900 to-transparent"></div>
        <p className="text-yellow-400 font-bold text-[18px]">    
          {discribeColl}
        </p>
        <div className="h-px w-full bg-linear-to-r from-transparent m-1 via-green-900 to-transparent"></div>
        <p className="text-yellow-400 font-bold text-[18px]">{count} محصول </p>
      </div>
    </div>
  );
};

export default CardColl;
