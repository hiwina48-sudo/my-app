import { useState, useEffect } from "react";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  const filteredProducts = products.filter((item) => {
    if (filter === "cheap") {
      return item.price < 24;
    }
    return true;
  });

  return (
    <div>
      <h1>Product List</h1>

      <div className="filter-chips">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "cheap" ? "active" : ""}
          onClick={() => setFilter("cheap")}
        >
          Cheap &lt; $24
        </button>
      </div>

      <div className="product-container">
        {filteredProducts.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} width="120" />
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
            <p>Category: {item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
