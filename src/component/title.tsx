const Title = ({ title,yellow }: { title: string , yellow?:boolean}) => {
  return (
    <div className=" flex flex-col items-center   m-4 p-10 justify-center ">
      <h2 className={`font-bold mb-8 text-xl lg:text-2xl font-estedad z-20 ${yellow && "text-white"}`}> {title} </h2>
    </div>
  );
};

export default Title;
