import { useContext } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { ProductContext } from "../context/productContext";

function NavBar() {
  let { setProducts, allProducts } = useContext(ProductContext);
  let menFunc = () => {
    let mensProduct = allProducts.filter(
      (product) => product.category === "men's clothing"
    );
    setProducts(mensProduct);
  };
  let womenFunc = () => {
    let womensProduct = allProducts.filter(
      (product) => product.category === "women's clothing"
    );
    setProducts(womensProduct);
  };
  let techFunc = () => {
    let womensProduct = allProducts.filter(
      (product) => product.category === "electronics"
    );
    setProducts(womensProduct);
  };
  const allFunc = () => {
    setProducts(allProducts);
  };
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={allFunc}>Home</Nav.Link>
            <Nav.Link onClick={menFunc}>Men</Nav.Link>
            <Nav.Link onClick={womenFunc}>Women</Nav.Link>
            <Nav.Link onClick={techFunc}>Tech</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default NavBar;
