import { useContext, useState } from "react";
import Card from "react-bootstrap/Card";
import { ProductContext } from "../context/productContext";

function Cards() {
  const [show, setShow] = useState(true);
  let { products } = useContext(ProductContext);

  const toggleShow = (id) => {
    setShow((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <div className="d-flex flex-wrap justify-content-center">
        {products.map((product) => (
          <div key={product.id} className="d-flex m-4">
            <Card style={{ width: "18rem" }}>
              <img src={product.image} alt="" />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text
                  className={!show[product.id] ? "card-text text-truncate" : ""}
                  style={{ maxWidth: "250px" }}
                >
                  {product.description}
                </Card.Text>
                <a
                  style={{ color: "red", cursor: "pointer" }}
                  onClick={() => {
                    toggleShow(product.id);
                  }}
                >
                  {show[product.id] ? "Show less" : "Show more"}
                </a>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </>
  );
}

export default Cards;
