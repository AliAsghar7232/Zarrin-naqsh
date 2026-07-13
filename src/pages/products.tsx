import { useState } from "react";
import Card from "../component/card";
import { productsFu } from "../consts/ProductsConts";

import NavHeader from "../component/part/navHeader";
import type { ProductModal } from "../type/type";
import Modal from "../component/modal";
import Footer from "../component/part/footer";

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductModal | null>(
    null,
  );
  return (
    <div>
      <NavHeader />
      <div className="grid lg:grid-cols-6  grid-cols-2 md:grid-cols-3   gap-2">
        {productsFu.map((k) => (
          <Card {...k} key={k.id}   onClick={() => setSelectedProduct(k)} />
        ))}
        {selectedProduct && (
          <Modal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onlyImg = {true}
          />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Products;
