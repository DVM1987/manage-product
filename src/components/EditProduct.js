import ProductModal from './ProductModal';

function EditProduct(props) {
    const handleUpdate = (updatedProduct) => {
        // Ensure we use the ID from the product being edited
        const productId = props.product.id; 
        
        return fetch(`http://localhost:3001/products/${productId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        })
        .then(response => response.json())
        .then(data => {
            if(data){
                alert('Product updated successfully');
                return true;
            }else{
                alert('Product update failed');
                return false;
            }
        })
        .catch(error => {
            console.error('Error:', error);
            return false;
        });
    };

    return (
        <ProductModal 
            buttonLabel="Edit product"
            initialProduct={props.product}
            onSubmit={handleUpdate}
            onSuccess={props.reload}
            isEdit={true}
        />
    );
}

export default EditProduct;
