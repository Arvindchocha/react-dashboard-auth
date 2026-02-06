import { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
      const [name, setName] = useState();
    const {login , setLogin  } = useAuth();
    const navigate = useNavigate();

    useEffect(()=>{
        console.log("setLogin changed:", setLogin);
        if(setLogin){
            navigate("/dashboard");
        }
    },[setLogin, navigate]);

    const handleLogin = () =>{
        if(!name) return;
        login(name);
        navigate("/dashboard");
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded shadow w-80">
                <h2 className="text-xl font-bold mb-4">Login</h2>
                <input
                    className="border w-full p-2 mb-4"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button
          onClick={handleLogin}
          className={`bg-blue-600 text-white w-full py-2 rounded ${
    name ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
  }`}
        >
          Login
        </button>
            </div>
        </div>
    )
}