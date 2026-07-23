import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { CategoryKey } from "../type/type";
import { category } from "../consts/const";

const CategoriLi = ({ colName }: { colName: CategoryKey }) => {
  return (
    <div
      className=" group/uper w-full h-full border-b-gray-700 border flex justify-between p-1 group/fontAwesome hover:bg-green-900 bg-green-800/80 text-amber-500 transition-all duration-200 relative"
    >
      <p>{colName}</p>

      <FontAwesomeIcon
        icon={faChevronDown}
        className="group-hover/fontAwesome:rotate-90 transition-transform duration-300"
      />

      <div
        className="absolute top-0 border transition-all duration-200  bg-green-800/80 text-amber-500  right-full border-b-black w-full group-hover/uper:flex h-fit  hidden justify-center items-center flex-col"
      >
        {
        category[colName].map((item) => (
          <div className="border hover:bg-green-900/80 transition-all duration-200 w-full border-b-black p-2" key={item}>
        
            {item}
          </div>
        ))
        }
      </div>
    </div>
  );
};

export default CategoriLi;
