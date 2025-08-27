import React, { useEffect, useState } from "react";
import Select from "react-select";
import "./MiniProject.css";

export default function MiniProject() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch products from fakestoreapi
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);

        // Extract unique categories
        const uniqueCategories = [...new Set(data.map((item) => item.category))];
        setCategories(uniqueCategories.map((cat) => ({ value: cat, label: cat })));
      });
  }, []);

  // Filter products by selected category
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory.value)
    : products;

  return (
    <div className="container">
      {/* Header with React Select */}
      <header className="header">
        <h1>Product Store</h1>
        <div className="select-box">
          <Select
            options={categories}
            placeholder="Select Category"
            value={selectedCategory}
            onChange={setSelectedCategory}
            isClearable
          />
        </div>
      </header>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.title} className="card-img" />
            <div className="card-body">
              <h3 className="card-title">{product.title}</h3>
              <p className="card-price">${product.price}</p>
              <p className="card-category">{product.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
