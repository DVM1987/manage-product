// modal
import { useState, useEffect } from 'react';
import Modal from 'react-modal';
function EditProduct(props) {
   
    const [isOpen, setIsOpen] = useState(false);
    const [product, setProduct] = useState({
        title: '',
        category: '',
        price: '',
        discountPercentage: '',
        stock: '',
        image: '',
        description: ''
    });
    const [categories, setCategories] = useState([]);

    //  using async await
    useEffect(() => {
        const fetchCategories = async () => {
            const response = await fetch('http://localhost:3001/categories');
            const data = await response.json();
            setCategories(data);
        };
        fetchCategories();
    }, []);
       
    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
        console.log(product);
    };

    const openModal = () => {
        console.log(props.product);
        setProduct(props.product);
        setIsOpen(true);
    };
    const closeModal = () => {
        setIsOpen(false);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted');
        // push lên backend
        // update product
        fetch(`http://localhost:3001/products/${props.product.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        })
        .then(response => response.json())
        .then(data => {
            if(data){
                alert('Product updated successfully');
                props.reload();
                closeModal();
            }else{
                alert('Product update failed');
            }
        })
        .catch(error => console.error('Error:', error));
    };              
    // add custom styles to the modal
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
    return (

        <div>
            <button onClick={openModal}> Edit product</button>
            <Modal
                isOpen={isOpen}
                onRequestClose={closeModal}
                style={customStyles}
                contentLabel="Create Product"
            >

                {/* Add form và xuống hàng  */}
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
                            {/* use map to get data from backend */}
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                               

                            </select>
                            </td>
                            
                        </tr>

                        <tr>
                            <td>Price</td>
                            <td><input type="number" placeholder="Price" name="price" value={product.price} onChange={handleChange} /></td>
                            
                        </tr>

                        <tr>
                            <td>Giảm giá  </td>
                            <td><input type="number" placeholder="discountPercentage" name="discountPercentage" value={product.discountPercentage} onChange={handleChange} /></td>
                            
                        </tr>

                        <tr>
                            <td>Số lượng còn lại </td>
                            <td><input type="number" placeholder="stock" name="stock" value={product.stock} onChange={handleChange} /></td>
                            
                        </tr>

                        <tr>
                            <td>Ảnh</td>
                            <td><input type="file" placeholder="image" name="image" value={product.image} onChange={handleChange}   /></td>
                            
                        </tr>
                       {/*  mô tả sp */}
                       <tr> <td>Mô tả</td>
                       <td><textarea name="description" id="description" placeholder="Mô tả" value={product.description} onChange={handleChange}     rows="4" cols="50"></textarea></td>
                       </tr>
                       {/*  thêm button submit và close */}
                       <tr>
                        <td>
                            <button type="submit" onClick={closeModal}>Cancel</button>
                           
                        </td>
                        <td>   
                       
                           <input type="submit" value="Update" />
                       </td>
                       </tr>
                     </tbody>
                   </table>
                </form>
                
            </Modal>
        </div>
    );
}

export default EditProduct;