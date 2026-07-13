

const ImgCard = ({srcImg,onClick}:{srcImg:string,onClick: ()=>void}) => {
  return (
    <div className="h-100 w-80 rounded-2xl ">
      <img src={srcImg} className="w-full h-full object-cover rounded-2xl" onClick={onClick} />
    </div>
  )
}

export default ImgCard
