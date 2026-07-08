import { useState, useEffect } from "react";


const Products = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API = "https://fakestoreapi.com/products";

  const FakeApi = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    FakeApi();
  }, []);

  if (loading) return <h2 className="loading">Loading...</h2>;

  if (error) return <h2 className="error">{error}</h2>;

  return (
    <div className="container">
      <h1 className="heading">Fake Store Products</h1>

      <div className="product-grid">
        {product.map((item) => (
          <div className="card" key={item.id}>
            <div className="image-box">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="content">
              <h2>{item.title}</h2>

              <p className="category">{item.category}</p>

              <div className="price-rating">
                <span className="price">${item.price}</span>
                <span className="rating">⭐ {item.rating.rate}</span>
              </div>

              <button>Buy Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
