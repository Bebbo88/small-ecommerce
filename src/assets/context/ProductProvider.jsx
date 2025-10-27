import React, { useEffect, useState } from "react";
import { ProductContext } from "../context/productContext";

export default function ProductProvider({ children }) {
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);

  async function getAllData() {
    try {
      let res = await fetch("https://fakestoreapi.com/products");
      let finalData = await res.json();
      setAllProducts(finalData);
      setProducts(finalData);
      console.log(finalData);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getAllData();
  }, []);

  return (
    <>
      <ProductContext.Provider value={{ products, setProducts, allProducts }}>
        {children}
      </ProductContext.Provider>
    </>
  );
}
