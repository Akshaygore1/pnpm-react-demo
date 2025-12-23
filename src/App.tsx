import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState<any>(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);
  return (
    <div className="App">
      <h1>Products</h1>
      <div className="products">
        {products ? (
          products.map((product: any) => (
            <div key={product.id} className="product">
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
              <h4>${product.price}</h4>
            </div>
          ))
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

export default App;
