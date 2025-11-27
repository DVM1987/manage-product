import { useState, useEffect } from 'react';
import Modal from 'react-modal';

const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
    },
};

const defaultProductState = {
    title: '',
    category: '',
    price: '',
    discountPercentage: '',
    stock: '',
    image: '',
    description: ''
};

function ProductModal({ buttonLabel, initialProduct, onSubmit, onSuccess, isEdit = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const [product, setProduct] = useState(defaultProductState);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('http://localhost:3001/categories');
                const data = await response.json();
                setCategories(data);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchCategories();
    }, []);

    const openModal = () => {
        if (initialProduct) {
            setProduct(initialProduct);
        } else {
            setProduct(defaultProductState);
        }
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
    };

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(product)
            .then((success) => {
                if (success) {
                    onSuccess();
                    closeModal();
                }
            });
    };

    return (
        <div>
            <button onClick={openModal}>{buttonLabel}</button>
            <Modal
                isOpen={isOpen}
                onRequestClose={closeModal}
                style={customStyles}
                contentLabel={isEdit ? "Edit Product" : "Create Product"}
                ariaHideApp={false}
            >
                <form onSubmit={handleSubmit}>
                    <table>
                        <tbody>
                            <tr>
                                <td>Title</td>
                                <td><input type="text" placeholder="Title" name="title" value={product.title} onChange={handleChange} /></td>
                            </tr>
                            <tr>
                                <td>Danh mục</td>
                                <td>
                                    <select name="category" id="category" value={product.category} onChange={handleChange}>
                                        <option value="">Select Category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td>Price</td>
                                <td><input type="number" placeholder="Price" name="price" value={product.price} onChange={handleChange} /></td>
                            </tr>
                            <tr>
                                <td>Giảm giá</td>
                                <td><input type="number" placeholder="discountPercentage" name="discountPercentage" value={product.discountPercentage} onChange={handleChange} /></td>
                            </tr>
                            <tr>
                                <td>Số lượng còn lại</td>
                                <td><input type="number" placeholder="stock" name="stock" value={product.stock} onChange={handleChange} /></td>
                            </tr>
                            <tr>
                                <td>Ảnh</td>
                                <td><input type="text" placeholder="image url" name="image" value={product.image} onChange={handleChange} /></td>
                            </tr>
                            <tr>
                                <td>Mô tả</td>
                                <td><textarea name="description" id="description" placeholder="Mô tả" value={product.description} onChange={handleChange} rows="4" cols="50"></textarea></td>
                            </tr>
                            <tr>
                                <td>
                                    <button type="button" onClick={closeModal}>Cancel</button>
                                </td>
                                <td>
                                    <input type="submit" value={isEdit ? "Update" : "Tạo mới"} />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </form>
            </Modal>
        </div>
    );
}

export default ProductModal;

