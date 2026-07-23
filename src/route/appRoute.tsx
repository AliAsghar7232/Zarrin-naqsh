import { Navigate, Route, Routes } from "react-router-dom";
import App from "../App";
import Products from "../pages/products";
import Home from "../pages/home";
import SinglePageProduct from "../pages/singlePageProduct";
import Notfound from "../component/notfound";


export const Approute = () => {
  return (
    <Routes>
      <Route path="/mainPage" element={<App />}>
        <Route path="home" element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="collProduct/:reeds" element={<SinglePageProduct />} />
      </Route>
      <Route path="/" element={<Navigate to="/mainPage/home" />} />
      <Route path="/mainPage/" element={<Navigate to="/mainPage/home" />} />
      <Route path="*" element={<Notfound />} />
    </Routes>

  );
};
