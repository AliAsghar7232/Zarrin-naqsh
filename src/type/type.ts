export type size = "small" | "medium" | "large";

export type color = "green" | "red" | "purple" | "blue" | "yellow" | "disable";

export type types = "button" | "submit" | "reset";
export type ButtonPropType = {
  onClick?: () => void;
  types: types;
  color: color;
  size: size;
  text: string;
};

export type Shoulder = "1200 شانه" | "700 شانه" | "500 شانه" | "طرح 700 شانه";
export type pileYarn = "BCF" | "تاپس" | "آکریلیک";
export type BgClr =
  | "روناسی"
  | "سورمه ای"
  | "فیلی"
  | "کرم"
  | "نقره ای"
  | "نسکافه ای";
export type reeds = "700ac" | "700bcf" | "700verjin" | "1200ac" | "500bcf";
export type NumReeds = {
  id: number;
  reeds: reeds;
  kind: string;
  discribeColl: string;
};
export type Product = {


  room: "living" | "bedroom" | "kitchen";

  style: "classic" | "modern" | "neoClassic";

  shape: "rect" | "round" | "oval";

  collection: "luxury" | "jahiziye" | "export";

  color: "navy" | "cream" | "gray";

  isNew: boolean;

  isBestSeller: boolean;

  isReadyToShip: boolean;
}
export type cardPropeType = {
  id: number;
  price: string;
  Shoulder: Shoulder;
  pileYarn: pileYarn;
  bgClr?: BgClr;
  designName: string;
  numPic: number;
  reeds: reeds;
  picks: number;
  onClick?: () => void;
   openMobile?:number
   onClockCard?:()=>void;
  
};
export type ProductModal = Pick<cardPropeType, "reeds" | "numPic">;

export type ModalProps = {
  onlyImg: true;
  product: ProductModal;
  onClose: () => void;
};

export type ImgModal = {
  onlyImg: false;
  srcImg: string;
  onClose: () => void;
  product?: ProductModal;
  nameNewProduct:string;
};
export type FinalModalProps = ImgModal | ModalProps;
export type newImg = {
  img: string;
  id?: number;
  
};
export type CategoryType =  {
  room:string[]
  color:string[]
  style:string[]
  collentios:string[]
}
export type CategoryKey = keyof CategoryType
