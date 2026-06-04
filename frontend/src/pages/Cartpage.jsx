import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";


function CartPage() {
    const { cartItems, total, removeFromCart, updateQuantity } = useCart();
    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL || "http://localhost:8000";
    console.log("Cart Items:", cartItems);
   
    return (
        <div className="pt-20 min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>
            {cartItems.length === 0 ? (
                <p className="text-center text-gray-600">Your cart is empty.</p>
            ) : (
                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between mb-6 border-b pb-4">
                            <div className="flex items-center gap-4">
                                {item.product_image &&(
                                    <img src={`${BASE_URL}${item.product_image}`} 
                                    alt={item.product_name}
                                    className="w-20 h-20 object-cover rounded" />
                                )}
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold">{item.product_name}</h2>
                                <p className="text-gray-600">${item.product_price}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button onClick={() => 
                                    updateQuantity(
                                        item.id,
                                         item.quantity - 1)} 
                                         className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
                                         >-
                                            </button>
                                <span>{item.quantity}</span>
                                <button onClick={() => 
                                    updateQuantity(
                                        item.id, 
                                        item.quantity + 1)} 
                                    className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
                                    >+
                                    </button>
                                <button onClick={() => 
                                    removeFromCart
                                    (item.id)}
                                     className="ml-auto px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                                     >Remove
                                     </button>
                            </div>
                        </div>
                    ))} 
                        <div className="border-t pt-4 mt-4 flex items-center justify-between">
                            <h3 className="text-xl font-bold">Total:</h3>
                            <p className="text-2xl font-bold">${total.toFixed(2)}</p>
                            <Link to="/checkout" className="ml-auto px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                                Proceed to Checkout
                            </Link>

                        </div>
                </div>
            )}
        </div>
    );
}

export default CartPage;