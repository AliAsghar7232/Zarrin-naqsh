import { NavLink } from "react-router-dom";
import {
  hoverColor,
  liStyle,
  liStyleHeader,
  mainColor,
} from "../../consts/const";

import { IconMenu2 } from "@tabler/icons-react";
import { useState } from "react";
const List = ({ row ,mob}: { row: boolean ,mob:boolean}) => {
  const [menu, setMenu] = useState<Boolean>(true);
  return (
    <div className="relative">
      <div className=" absolute lef-10 top-11 w-30 flex justify-center">
        <IconMenu2
          className={` lg:hidden md:hidden ${!mob && "hidden"} text-white ${!menu && "rotate-90"}`}
          size={32}
          stroke={1.8}
          onClick={() => setMenu(!menu)}
        />
      </div>

      <ul
        className={`  ml-5 w-fit h-12.5 ${mob && menu && "hidden"}  lg:flex md:flex ${row ? "flex-row mt-20" : "flex-col mt-3"} justify-between gap-2`}
      >
        <NavLink
          to="/mainPage/home"
          className={({ isActive }) =>
            isActive
              ? `${row ? `bg-green-900 ${mainColor}  ${liStyleHeader} ` : ` ${liStyle}`} `
              : `${row ? `${mainColor}  ${liStyleHeader} ${hoverColor}` : `${liStyle}`} `
          }
        >
          <li>درباره ما</li>
        </NavLink>
        <NavLink
          to="/mainPage/products"
          className={({ isActive }) =>
            isActive
              ? `${row ? `bg-green-900 ${hoverColor} ${mainColor}  ${liStyleHeader} ` : ` ${liStyle}`} `
              : `${row ? `${mainColor}  ${liStyleHeader} ${hoverColor}` : `${liStyle}`} `
          }
        >
          <li>فروشگاه</li>
        </NavLink>
        <NavLink
          to="/mainPage/home"
          className={({ isActive }) =>
            isActive
              ? `${row ? `bg-green-900 ${hoverColor} ${mainColor}  ${liStyleHeader} ` : ` ${liStyle}`} `
              : `${row ? `${mainColor}  ${liStyleHeader} ${hoverColor}` : `${liStyle}`} `
          }
        >
          <li>تماس با ما</li>
        </NavLink>
        <NavLink
          to="/mainPage/home"
          className={({ isActive }) =>
            isActive
              ? `${row ? `bg-green-900 ${hoverColor} ${mainColor}  ${liStyleHeader} ` : ` ${liStyle}`} `
              : `${row ? `${mainColor}  ${liStyleHeader} ${hoverColor}` : `${liStyle}`} `
          }
        >
          <li>دسته بندی ها</li>
        </NavLink>
        <NavLink
          to="/mainPage/home"
          className={({ isActive }) =>
            isActive
              ? `${row ? `bg-green-900 ${hoverColor} ${mainColor}  ${liStyleHeader} ` : ` ${liStyle}`} `
              : `${row ? `${mainColor}  ${liStyleHeader} ${hoverColor}` : `${liStyle}`} `
          }
        >
          <li>صفحه نخست</li>
        </NavLink>
      </ul>
    </div>
  );
};

export default List;
