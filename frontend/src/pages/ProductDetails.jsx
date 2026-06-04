import { useParams} from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";


function ProductDetails() {
    const { id } = useParams();
    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL || "http://localhost:8000";
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        fetch(`${BASE_URL}/api/products/${id}/`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, [id , BASE_URL]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }
     if (!product) {
        return <div>No product found.</div>;    
    }

    const handleAddToCart = () => {
        if (!localStorage.getItem("access_token")) {
            window.location.href = "/login";
            return;
        }
        addToCart(product.id);
    }

    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">
            <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
                <div className="flex flex-col md:flex-row gap-8">
                    <img
                        src={`${product.image}`}
                        alt={product.name}
                        className="w-full md:w-1/2 object-cover rounded-lg"/>
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-4">{product.name}</h2>
                        <p className="text-gray-600 mb-4">{product.description}</p>
                        <p className="text-3xl font-bold">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</p>
                        <button onClick={handleAddToCart} className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">Add to Cart</button>
                        <div className="mt-6">
                            <a href="/" className="text-blue-600 hover:underline"> &larr; Back to Home</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
    }

export default ProductDetails;
