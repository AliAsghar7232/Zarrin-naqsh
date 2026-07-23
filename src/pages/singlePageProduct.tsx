import { useParams } from "react-router-dom";
import { productsFu } from "../consts/ProductsConts";
import Card from "../component/card";
import NavHeader from "../component/part/navHeader";
import { useMemo, useState } from "react";
import type { cardPropeType } from "../type/type";
import Modal from "../component/modal";
import Footer from "../component/part/footer";

const SinglePageProduct = () => {
  const { reeds } = useParams<{ reeds: string }>();

  const product = useMemo(
    () => productsFu.filter((p) => p.reeds === reeds),
    [reeds],
  );
  const [selectedProduct, setSelectedProduct] = useState<cardPropeType | null>(
    null,
  );
  return (
    <div>
      <NavHeader />
      <div className="grid lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6  grid-cols-2 md:grid-cols-3  mb-5 gap-4">
        {product.length>0 ? (
          product.map((k) => (
            <Card {...k} key={k.id} onClick={() => setSelectedProduct(k)} />
          ))
        ) : (
          <div className="col-span-full flex justify-center items-center h-96">
          <p className="text-2xl text-black">محصولی موجود نیست</p>
          </div>
        )}
        {selectedProduct && (
          <Modal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          onlyImg={true}  
          />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SinglePageProduct;
