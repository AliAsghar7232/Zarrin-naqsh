
import type { CategoryType, NumReeds } from "../type/type";

export const sizes = {
  small: "w-24 h-8 text-[13px]",
  medium: "w-30 h-10 text-[15px]",
  large: "w-36 h-12 text-[15px]",
};
export const colors = {
  green:
    "bg-green-300/70 text-black hover:bg-green-400/70 transition-all cursor-pointer",
  red: "bg-red-700/70 font-bold hover:bg-green-400/70 transition-all duration-300 cursor-pointer",
  purple:
    "bg-purple-700/70 font-bold hover:bg-purple-400/70 transition-all duration-300 cursor-pointer",
  yellow:
    "bg-amber-500 font-bold hover:bg-amber-600 transition-all duration-300 cursor-pointer",
  blue: "bg-blue-300/70 hover:bg-blue-400/70 transition-all duration-300 font-bold cursor-pointer",
  disable: "bg-gray-100/50 cursor-not-allowed ",
};
export const hoverColor = "hover:bg-green-900";
export const mainColor = "bg-green-800/70 ";
export const overlayColor = "bg-green-400/90";
export const liStyleHeader =
  "transition-all duration-300 h-10 border pr-2 pl-2 text-amber-400 flex items-center rounded";
export const liStyle =
  "text-gray-400 hover:text-amber-400 transition-all duration-300";
("text-sm border border-yellow-300  rounded cursor-pointer transition-all duration-300 p-2 h-10 text-amber-400");
export const numReeds: NumReeds[] = [
  {
    id: 1,
    reeds: "1200ac",
    kind: "1200 شانه",

    discribeColl: "تراکم بالا، ظرافت بی نظیر",
  },
  {
    id: 2,
    reeds: "500bcf",
    kind: "500 شانه BCF",

    discribeColl: "انتخابی هوشمندانه و مقرون بصرفه",
  },
  {
    id: 3,
    reeds: "700ac",
    kind: "700 شانه اکریلیک",

    discribeColl: "رنگ ها و طرح های اصیل و درخشان",
  },
  {
    id: 4,
    reeds: "700verjin",
    kind: "700 شانه ورجین",

    discribeColl: "نرم و لطیف و لوکس",
  },
  {
    id: 5,
    reeds: "700bcf",
    kind: "700 شانه BCF",

    discribeColl: "مقاوم ، با دوام و اقتصادی",
  },
];

const image = import.meta.glob("/src/assets/img/**/*", {
  eager: true,
  import: "default",
});

export const getNewCarpet = (nameNewProduct: string, srcImg: string) => {
  const extensision = ["jpg", "png", "webp", "jpeg"];
  for (const exi of extensision) {
    const path = `/src/assets/img/newproducts/${nameNewProduct}/${srcImg}.${exi}`;
    if (image[path]) return image[path] as string;
  }
  return "";
};
export const getCarpetImage = (reeds: string, numPic: number | string) => {
  const extensision = ["jpg", "png", "webp", "jpeg"];
  for (const exi of extensision) {
    const path = `/src/assets/img/carpet/${reeds}/${numPic}.${exi}`;
    if (image[path]) return image[path] as string;
  }
  return "";
};
export const getCollImage = (reeds: string) => {
  const extensision = ["jpg", "png", "webp", "jpeg"];
  for (const exi of extensision) {
    const path = `/src/assets/img/other/${reeds}.${exi}`;
    if (image[path]) return image[path] as string;
  }
  return "";
};
/*دسته بندی سایت*/
export const category : CategoryType = {
  room:["پذیرایی","آشپزخانه","اتاق خواب"],
  color:["نسکافه ای","سرمه ای","نقره ای","فیلی","روناسی","دودی"],
  style:["کلاسیک","نئوکلاسیک","مدرن","سنتی","طلاکوب"],
  collentios:["لوکس","جهزیه","اکسپورت","فانتزی"]
}