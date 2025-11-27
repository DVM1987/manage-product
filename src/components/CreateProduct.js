import ProductModal from './ProductModal';

function CreateProduct({ handleReload }) {
    const handleCreate = (product) => {
        return fetch('http://localhost:3001/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        })
        .then(response => response.json())
        .then(data => {
            if(data){
                alert('Product created successfully');
                return true;
            }else{
                alert('Product creation failed');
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
            buttonLabel="+ Create Product"
            onSubmit={handleCreate}
            onSuccess={handleReload}
        />
    );
}

export default CreateProduct;
