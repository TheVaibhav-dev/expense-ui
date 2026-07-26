import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
    FaLock,
    FaEnvelope,
    FaEye,
    FaEyeSlash,
    FaChartPie,
    FaChartLine
} from "react-icons/fa";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();
const handleLogin = async () => {

    if (!email || !password) {
        alert("Please enter Email and Password");
        return;
    }

    try {

        const response = await api.post("/Auth/login", {
            email,
            password
        });

        const loginData = response.data.data;

        localStorage.setItem("token", loginData.token);
        localStorage.setItem("userId", loginData.userId);
        localStorage.setItem("email", loginData.email);
        localStorage.setItem("role", loginData.role);

        navigate("/dashboard");

    }
    catch (error) {

        console.log(error);

        alert("Invalid Email or Password");

    }

};

    return (

        <div className="min-h-screen bg-slate-100">

            <div className="grid min-h-screen lg:grid-cols-2">

                {/* LEFT SIDE */}

                <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-16">

                        <div className="max-w-xl">

                            <h1 className="text-5xl font-extrabold text-white leading-tight">

                                Expense Tracker

                                <br />

                                Pro

                            </h1>

                            <p className="mt-6 text-blue-100 text-lg leading-8">

                                Manage your money smarter.

                                Track every expense.

                                Analyze every transaction.

                                Build a better financial future.

                            </p>
                            <div className="mt-12 space-y-6">

                                <div className="flex items-center gap-4">

                                    <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">

                                        <FaChartPie className="text-white text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-white font-semibold text-lg">

                                            Smart Analytics

                                        </h3>

                                        <p className="text-blue-100">

                                            Visualize every transaction.

                                        </p>

                                    </div>

                                </div>


                                <div className="flex items-center gap-4">

                                    <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">

                                        <FaLock className="text-white text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-white font-semibold text-lg">

                                            Secure Authentication

                                        </h3>

                                        <p className="text-blue-100">

                                            JWT protected login.

                                        </p>

                                    </div>

                                </div>


                                <div className="flex items-center gap-4">

                                    <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">

                                        <FaChartLine className="text-white text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-white font-semibold text-lg">

                                            Monthly Reports

                                        </h3>

                                        <p className="text-blue-100">

                                            Beautiful charts & insights.

                                        </p>

                                    </div>

                                </div>

                            </div>
                        </div>

                </div>
                

                {/* RIGHT SIDE */}

                <div className="flex items-center justify-center p-8 bg-white">

                    <div className="w-full max-w-md">
                        <div className="w-full max-w-md">

                        <div className="bg-white rounded-3xl shadow-2xl p-10">

                            <div className="flex justify-center mb-6">

                                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl">

                                    🔒

                                </div>

                            </div>

                            <h2 className="text-3xl font-bold text-center text-gray-800">

                                Welcome Back

                            </h2>

                            <p className="text-center text-gray-500 mt-2 mb-8">

                                Sign in to continue

                            </p>

                            <div className="space-y-5">

                                <div>

                                    <label className="block mb-2 font-medium text-gray-700">

                                        Email

                                    </label>

                                    <div className="flex items-center border rounded-xl px-4 py-3 focus-within:border-blue-600">

                                        <FaEnvelope className="text-gray-400 mr-3"/>

                                        <input

                                            type="email"

                                            value={email}

                                            onChange={(e)=>setEmail(e.target.value)}

                                            placeholder="Enter your email"

                                            className="w-full outline-none"

                                        />

                                    </div>

                                </div>

                                <div>

                                        <label className="block mb-2 font-medium text-gray-700">

                                           Password

                                        </label>

                                        <div className="flex items-center border rounded-xl px-4 py-3 focus-within:border-blue-600">

                                            <FaLock className="text-gray-400 mr-3"/>

                                            <input

                                                type={showPassword ? "text":"password"}

                                                value={password}

                                                onChange={(e)=>setPassword(e.target.value)}

                                                placeholder="Enter password"

                                                className="w-full outline-none"

                                            />

                                        <button

                                        type="button"

                                            onClick={()=>setShowPassword(!showPassword)}

                                        >

                                        {

                                        showPassword

                                        ?

                                        <FaEyeSlash className="text-gray-500"/>

                                        :

                                        <FaEye className="text-gray-500"/>

                                        }

                                    </button>

                                    </div>

                                </div>

                                <div className="flex justify-between text-sm">

                                    <label className="flex items-center gap-2">

                                            <input

                                                type="checkbox"

                                                checked={rememberMe}

                                                onChange={()=>setRememberMe(!rememberMe)}

                                            />

                                            Remember Me

                                        </label>

                                    <a
                                        href="#"
                                        className="text-blue-600 hover:underline">

                                        Forgot Password?

                                    </a>

                                </div>

                                <button onClick={handleLogin} className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:scale-[1.02] hover:shadow-xl duration-300">Sign In</button>

                                <p className="text-center text-gray-600">

                                    Don't have an account?

                                    <span className="text-blue-600 cursor-pointer ml-2">

                                        Register

                                    </span>

                                </p>

                            </div>

                        </div>

                    </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;