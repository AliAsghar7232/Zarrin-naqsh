import { useState } from "react";
import Card from "../component/card";
import { productsFu } from "../consts/ProductsConts";

import NavHeader from "../component/part/navHeader";
import type { cardPropeType, ProductModal } from "../type/type";
import Modal from "../component/modal";
import Footer from "../component/part/footer";
import FilterProducts from "../component/filterProducts";

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductModal | null>(
    null,
  );
  const [openCard,setOpenCard ] = useState<number>()
   const handleClick = (k:cardPropeType)=>{
    if(window.innerWidth<768)
setOpenCard(k.id)
   
  }
  return (
    <>
    
    <div className="border relative">
      <NavHeader />
    
        <FilterProducts />

        
      <div className="grid border lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 grid-cols-2 md:grid-cols-3 h-500  gap-2">
        {productsFu.map((k) => (
          <Card {...k} key={k.id} openMobile={openCard} onClockCard={()=>handleClick(k)}  onClick={() => setSelectedProduct(k) }/>
        ))}
        {selectedProduct && (
          <Modal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onlyImg = {true}
          />
        )}
      </div>
      </div>
      <Footer />
    
    </>
  );
};

export default Products;
