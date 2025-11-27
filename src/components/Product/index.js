import { useState } from 'react';
import ProductList from './ProductList';
import CreateProduct from '../CreateProduct';
import './products.css';
function Product() {
    // reload
    const [reload, setReload] = useState(false);
    const handleReload = () => {
        setReload(!reload);
    };
    return (
        <div>
            <h1>Danh sách sản phẩm</h1>
            <CreateProduct handleReload={handleReload} />
            <ProductList reload={reload} handleReload={handleReload} />
        </div>
    );
}

export default Product;