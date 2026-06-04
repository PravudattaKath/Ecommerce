import { useState} from "react";
import { useNavigate } from "react-router-dom";
import { saveToken } from "../utils/auth";




function Signup() {
    const BASE = import.meta.env.VITE_DJANGO_BASE_URL || "http://localhost:8000";
    const [formData, setFormData] = useState({ username: "", email: "", password: "", password2: "" });
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            const response = await fetch(`${BASE}/api/register/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.ok) {
                setMsg("Registration successful!");
                setTimeout(() => {
                    navigate("/login");
                }, 1000);
            } else {
                setMsg(data.username || data.email || data.password || JSON.stringify(data));
            }
        } catch (error) {
            console.error(error);
            setMsg("Signup failed. Please try again.");
        }
    };

    return (
        <div className= " min-h-screen flex items-center justify-center p-6">
            <div className= " max-w-md w-full bg-white p-8 rounded-lg shadow-md">
                <h2 className= " text-2xl font-bold mb-6 text-center">Signup</h2>
                <form onSubmit={handleSubmit} className= " space-y-4">
                <input
                    name="username"
                    onChange={handleChange}
                    value={formData.username}
                    className= " w-full p-2 border rounded"
                    placeholder="Username"
                    required
                />
                <input
                    name="email"
                    onChange={handleChange}
                    value={formData.email}
                    className= " w-full p-2 border rounded mt-4"
                    placeholder="Email"
                    required
                />

                <input
                    name="password"
                    onChange={handleChange}
                    value={formData.password}
                    className= " w-full p-2 border rounded mt-4"
                    placeholder="Password"
                    required
                />
                <input
                    name="password2"
                    onChange={handleChange}
                    value={formData.password2}
                    className= " w-full p-2 border rounded mt-4"
                    placeholder="Confirm Password"
                    required
                />
                <button
                    
                    className= " bg-blue-500 text-white py-2 px-4 rounded mt-4 w-full"
                >
                    Create Account
                </button>
                </form>
                {msg && <p className=" mt-3 text-sm ">{msg}</p>}
            </div>
        </div>
    );
}

export default Signup;