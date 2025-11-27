import { useState, useEffect } from "react";
import EditProduct from '../EditProduct';
function ProductList({ reload, handleReload }) {
  const [products, setProducts] = useState([]);
  // useEffect(() => {
  //     fetch('http://localhost:3001/products')
  //         .then(response => response.json())
  //         .then(data => setProducts(data))
  //         .catch(error => console.error('Error fetching products:', error));
  // }, []);
  // use async await
  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("http://localhost:3001/products");
      const data = await response.json();
      setProducts(data);
    };
    fetchProducts();
  }, [reload]);
//   truyểm sang cho createProduct.js
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (confirmDelete) {
      fetch(`http://localhost:3001/products/${id}`, {
        method: 'DELETE',
      })
        .then(response => response.json())
        .then(data => {
          if (data) {
            alert('Product deleted successfully');
            setProducts(products.filter(product => product.id !== id)); // xóa sản phẩm khỏi danh sách
            handleReload();
          } else {
            alert('Product deletion failed');
          }
        })
        .catch(error => {
          console.error('Error:', error);
          alert('Product deletion failed');
        });
    }
  };
  return (
    <div className="product-list">
      {products.map((product) => (
        <div key={product.id} className="product-item">
          <div className="product-image">
            <img src={product.thumbnail} alt={product.title} />
          </div>

          <h4 className="product-title">{product.title}</h4>
          <p className="product-price">{product.price}</p>
          <p className="product-discount">{product.discountPercentage}%</p>
          
          
          <EditProduct product={product} reload={handleReload} />
          
          <button className="product-button" onClick={() => handleDelete(product.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
