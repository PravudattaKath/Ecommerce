import { useState} from "react";
import { useNavigate } from "react-router-dom";
import { saveToken } from "../utils/auth";




function Login() {
    const BASE = import.meta.env.VITE_DJANGO_BASE_URL || "http://localhost:8000";
    const [formData, setFormData] = useState({ username: "", password: "" });
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            const response = await fetch(`${BASE}/api/token/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.ok) {
                saveToken(data);
                setMsg("Login successful!");
                setTimeout(() => {
                    navigate("/");
                }, 1000);
            } else {
                setMsg(data.detail || "Login failed. Please check your credentials.");
            }
        } catch (error) {
            console.error("Error logging in:", error);
        }
    };

    return (
        <div className= " min-h-screen flex items-center justify-center p-6">
            <div className= " max-w-md w-full bg-white p-8 rounded-lg shadow-md">
                <h2 className= " text-2xl font-bold mb-6 text-center">Login</h2>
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
                    name="password"
                    onChange={handleChange}
                    value={formData.password}
                    className= " w-full p-2 border rounded mt-4"
                    placeholder="Password"
                    required
                />
                <button
                    onClick={handleSubmit}
                    className= " bg-blue-500 text-white py-2 px-4 rounded mt-4 w-full"
                >
                    Login
                </button>
                </form>
                {msg && <p className=" mt-3 text-sm ">{msg}</p>}
                <div className=" mt-4 text-sm">
                    Don't have an account ?{""}
                    <a href="/signup" className=" text-blue-500 hover:underline">Signup</a>
                </div>
            </div>
        </div>
    );
}

export default Login;