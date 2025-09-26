import { useState } from "react";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUsername] = useState("emilys");
    const [email, setEmail] = useState("emily.johnson@x.dummyjson.com");
    const [password, setPassword] = useState("emilyspass");
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");
    const { login } = useAuth();
    const nav = useNavigate();

    async function onSubmit(e) {
        e.preventDefault(); setErr(""); setLoading(true);
        try {
        const { data } = await api.post("https://dummyjson.com/auth/login", { username, email, password }, {
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        });
        login(data.accessToken);
        nav("/weather");
        } catch (e) {
        setErr("😎 Hmm… Login gagal. Gunakan email & password contoh dan coba lagi!");
        } finally { setLoading(false); }
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black rounded-4xl">
        {/* Animated gradient background (ubah warna sesuai theme) */}
        <div
            className="absolute inset-0 animate-gradient-x opacity-60 blur-3xl"
            style={{
            background: "linear-gradient(270deg, #1E3A8A, #3B82F6, #06B6D4, #1E3A8A)",
            backgroundSize: "800% 800%",
            }}
        ></div>

        {/* Floating particles */}
        <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
            <span
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full opacity-50 animate-float"
                style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                }}
            ></span>
            ))}
        </div>

        {/* Login form */}
        <div className="relative max-w-sm w-full p-8 bg-black/60 rounded-3xl shadow-2xl backdrop-blur-md border border-white/10 space-y-6 animate-fadeIn">
            <h1 className="text-3xl font-extrabold text-white drop-shadow-lg text-center">
            Login
            </h1>

            <form onSubmit={onSubmit} className="space-y-4">
            <input
                className="input input-bordered w-full bg-transparent border-white/30 placeholder-white/60 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition-all duration-300 rounded-xl"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
            />
            <input
                className="input input-bordered w-full bg-transparent border-white/30 placeholder-white/60 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition-all duration-300 rounded-xl"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            <input
                className="input input-bordered w-full bg-transparent border-white/30 placeholder-white/60 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition-all duration-300 rounded-xl"
                placeholder="Password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <button
                className={`btn w-full rounded-xl text-white font-bold tracking-wide transition-all duration-300 transform ${
                loading ? "btn-disabled bg-gray-600 cursor-not-allowed" : "bg-cyan-500 hover:bg-cyan-400 hover:scale-105"
                }`}
            >
                {loading ? "..." : "Masuk"}
            </button>
            </form>

            <p className="text-center text-white/80">
            Belum punya akun?{" "}
            <a className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors" href="/register">
                Register
            </a>
            </p>

            {err && (
            <div className="alert alert-error bg-red-600 text-white border-none shadow-lg animate-shake">
                {err}
            </div>
            )}
        </div>
        </div>
    );
}