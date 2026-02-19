import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        // filter price >= 10
        const filteredProducts = data.products.filter(
          (prod) => prod.price >= 10
        );
        setProducts(filteredProducts);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <table border="2" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price (₹)</th>
            <th>Rating</th>
            <th>Return Policy</th>
            <th>Shipping</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td>₹{prod.price}</td>
              <td>{prod.rating} ⭐</td>
              <td>{prod.returnPolicy || "7 Days Return"}</td>
              <td>{prod.shippingInformation || "Free Delivery"}</td>
              <td>
                <a
                  href={prod.thumbnail}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={prod.thumbnail}
                    alt={prod.title}
                    width="60"
                    style={{ cursor: "pointer" }}
                  />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
