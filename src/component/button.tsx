import { colors, sizes } from "../consts/const";
import type { ButtonPropType } from "../type/type";

export const Button = ({ types, color, size, text,onClick }: ButtonPropType) => {

  return (
    <div>
      <button onClick={onClick} type={types} className={`${sizes[size]}  ${colors[color]} text-[11px] rounded  p-1`}>
        {text}
      </button>
    </div>
  );
};
