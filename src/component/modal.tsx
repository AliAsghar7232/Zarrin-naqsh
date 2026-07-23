import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { FinalModalProps } from "../type/type";
import { getCarpetImage, getNewCarpet } from "../consts/const";

const Modal = (props: FinalModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
      <FontAwesomeIcon
        icon={faClose}
        className="absolute top-5 right-5 text-white text-3xl cursor-pointer z-50"
        onClick={props.onClose}
        
      />

      <img
        src={
          props.onlyImg
            ? getCarpetImage(props.product?.reeds,props.product?.numPic)
            : getNewCarpet(props.nameNewProduct,props.srcImg)
        }
        alt=""
        className="
          w-screen
          h-screen
          object-contain
          select-none
        "
      />
    </div>
  );
};

export default Modal;