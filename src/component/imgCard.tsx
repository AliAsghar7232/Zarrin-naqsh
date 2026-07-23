import { getNewCarpet } from "../consts/const"


const ImgCard = ({srcImg,onClick,nameNewProduct}:{srcImg:string,onClick: ()=>void,nameNewProduct:string}) => {
  return (
    <div className="h-100 w-80 rounded-2xl ">
      <img src={getNewCarpet(nameNewProduct,srcImg) } className="w-full h-full object-cover rounded-2xl" onClick={onClick} />
    </div>
    
  )
  
}

export default ImgCard
