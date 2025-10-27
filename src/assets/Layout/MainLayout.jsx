import React from "react";
import "/node_modules/bootstrap/dist/css/bootstrap.min.css";
import "/node_modules/bootstrap/dist/js/bootstrap.bundle.js";
import Home from "../components/Home";
import ProductProvider from "../context/ProductProvider";

export default function MainLayout() {
  return (
    <>
      <ProductProvider>
        <Home />
      </ProductProvider>
    </>
  );
}
