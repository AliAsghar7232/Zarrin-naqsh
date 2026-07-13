import { faClose } from "@fortawesome/free-solid-svg-icons";
import type { FinalModalProps } from "../type/type";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const Modal = (props: FinalModalProps) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-10">
      <div className="bg-emerald-50 rounded-xl p-6 relative">
        <FontAwesomeIcon
          icon={faClose}
          size="1x"
          className="absolute top-2 right-1 cursor-pointer"
          onClick={props.onClose}
        />

        <img
          src={
            props.onlyImg
           
              ? `/img/carpet/${props.product?.reeds}/${props.product?.numPic}.jpg`
              : props.srcImg
          }
          className="w-105 h-135"
        />
      </div>
    </div>
  );
};
export default Modal;
