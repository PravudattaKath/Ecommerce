import { createContext,useContext,useState,useEffect,useCallback } from "react";
import {authFetch,getAccessToken} from "../utils/auth";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL || "http://localhost:8000";
    const [cartItems, setCartItems] = useState([]);
    const [total ,setTotal] = useState(0);

    const fetchCart = useCallback (async () => {
        try {
            const response = await authFetch(`${BASEURL}/api/cart/`);
           
            const data = await response.json();
            setCartItems(data.items || []);
            setTotal(data.total || 0);
        } catch (error) {
            console.error("Error fetching cart:", error);
        }
    
    });
    
    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addToCart = async (productId, quantity) => {
        try{
            await authFetch(`${BASEURL}/api/cart/add/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ product_id: productId, quantity }),
            });
           await fetchCart(); 
        }
        catch(error){
            console.error("Error adding to cart:", error);
        }
    };

    const removeFromCart = async ( itemId) => {
        try{
            await authFetch(`${BASEURL}/api/cart/remove/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ item_id: itemId }),
            });
        
          await fetchCart(); 
        }
        catch(error){
            console.error("Error removing from cart:", error);
        }
    };
    const updateQuantity = async (Id, quantity) => {
        if (quantity < 1) 
        {
            await removeFromCart(Id);
            return;
        }
        try {
            await authFetch(`${BASEURL}/api/cart/update/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ item_id: Id, quantity }),
            });
            await fetchCart();
        } catch (error) {
            console.error("Error updating cart quantity:", error);
        }
    };

    const clearCart = () => {
        setCartItems([]);
        setTotal(0);
    };

    return (
        <CartContext.Provider value={{ cartItems, total, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );


};


export const useCart = () => useContext(CartContext);   

