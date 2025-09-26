import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        `px-3 py-2 rounded-lg transition-all duration-300 font-medium ${
        isActive
            ? "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-transparent bg-clip-text"
            : "text-slate-300 hover:text-white hover:scale-105"
        }`;

    return (
        <nav className="navbar bg-slate-900/80 backdrop-blur-lg border-b border-slate-800 sticky top-0 z-50 shadow-xl">
        <div className="navbar-start">
            {/* Mobile Dropdown */}
            <div className="dropdown md:hidden">
            <button
                className="btn btn-ghost text-white text-2xl"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={open}
            >
                ☰
            </button>
            {open && (
                <ul className="menu menu-sm dropdown-content mt-3 p-3 shadow-2xl bg-slate-800 rounded-xl w-52 transition-all duration-300 origin-top animate-fade-in">
                <li>
                    <NavLink to="/" onClick={() => setOpen(false)} className={linkClass}>
                    Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about" onClick={() => setOpen(false)} className={linkClass}>
                    About
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact" onClick={() => setOpen(false)} className={linkClass}>
                    Contact
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/shop" onClick={() => setOpen(false)} className={linkClass}>
                    Shop
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/project" className={linkClass}>
                    Projects
                    </NavLink>
                </li>
                </ul>
            )}
            </div>

            {/* Logo */}
            <Link
            to="/"
            className="ml-5 text-2xl flex items-center font-bold text-slate-300 hover:text-white transition-colors duration-300"
            >
            <img
                src="src/assets/logo.png"
                alt="Logo"
                className="w-14 h-14 object-contain ml-1"
                title="ArdanDev"
            />
            Ardan
            <span className="flex items-center bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent font-semibold">
                Dev.
            </span>
            </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden md:flex">
            <ul className="menu menu-horizontal px-1 gap-2">
            <li>
                <NavLink to="/" className={linkClass}>
                Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/about" className={linkClass}>
                About
                </NavLink>
            </li>
            <li>
                <NavLink to="/contact" className={linkClass}>
                Contact
                </NavLink>
            </li>
            <li>
                <NavLink to="/shop" className={linkClass}>
                Shop
                </NavLink>
            </li>
            <li>
                <NavLink to="/project" className={linkClass}>
                Projects
                </NavLink>
            </li>
            </ul>
        </div>

        {/* Right Side */}
        <div className="navbar-end flex items-center gap-4">
            <Link
            to="/login"
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 text-white font-bold py-2 px-4 rounded-3xl transition-all"
            >
            Login
            </Link>
        </div>
        </nav>
    );
}
