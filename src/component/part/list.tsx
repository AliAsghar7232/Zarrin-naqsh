import { NavLink } from "react-router-dom";
import {

  hoverColor,
  liStyle,
  liStyleHeader,
  mainColor,
} from "../../consts/const";

import { IconMenu2 } from "@tabler/icons-react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";


import Category from "../category";
const List = ({ row, mob }: { row: boolean; mob: boolean }) => {
  const [menu, setMenu] = useState<Boolean>(true);
  return (
    <div className="m-5 relative z-10 ">
      <div className=" absolute lef-10 top-11 w-30 flex justify-center ">
        <IconMenu2
          className={` bg-green-900/70 p-2 rounded-full lg:hidden md:hidden ${!mob && "hidden"} text-amber-500  ${!menu && "rotate-90"}`}
          size={50}
          stroke={1.8}
          onClick={() => setMenu(!menu)}
        />
      </div>

      <ul
        className={`  ml-5 w-fit h-12.5 ${mob && menu && "hidden"}  lg:flex md:flex ${row ? "flex-row mt-20" : "flex-col mt-3"} justify-between `}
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

        <li className="relative group ">
          <NavLink
            to="/mainPage/products"
            className={({ isActive }) =>
              isActive
                ? `${row ? `bg-green-900 ${hoverColor} ${mainColor}  ${liStyleHeader} ` : ` ${liStyle}`} group/link"  `
                : `${row ? `${mainColor}  ${liStyleHeader} ${hoverColor}` : `${liStyle}`} group/link  `
            }
          >
            
            {({ isActive }) => (
              <>
                <p>دسته بندی ها</p>
                 <Category />

                <FontAwesomeIcon
                  icon={faChevronLeft}
                  className={` ${isActive ? "-rotate-90" : "group-hover/link:-rotate-90"} transition-transform duration-300`}
                />
              </>
            )}
            
          </NavLink>
         
        </li>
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
