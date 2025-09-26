import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="mt-20 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/80 backdrop-blur-xl border-t border-slate-700 shadow-2xl shadow-cyan-500/20 rounded-t-3xl relative overflow-hidden">
            {/* Background animated glow */}
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-200" />

            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-6 gap-4 relative z-10">
                {/* Brand */}
                <div className="flex items-center gap-2">
                    <Link to="/"
                    className="ml-5 text-2xl flex items-center font-bold text-slate-300 hover:text-white transition-colors duration-300">
                    Ardan
                    <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent font-semibold">
                    Dev.
                    </span>
                    </Link>
                </div>

                {/* Links */}
                <nav className="flex gap-6 text-slate-300 font-medium">
                    <Link
                        to="/"
                        className="hover:text-white hover:scale-105 transition-all duration-300"
                    >
                        Home
                    </Link>
                    <Link
                        to="/about"
                        className="hover:text-white hover:scale-105 transition-all duration-300"
                    >
                        About
                    </Link>
                    <a
                        href="/contact"
                        className="hover:text-white hover:scale-105 transition-all duration-300"
                    >
                        Contact
                    </a>
                </nav>
            </div>
        </footer>
    );
}
