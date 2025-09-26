import { Outlet, NavLink } from "react-router-dom";

export default function ShopLayout() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-10">
        {/* Header Navigation */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
            <NavLink
            to="/shop"
            end
            className={({ isActive }) =>
                `px-5 py-2 rounded-xl font-semibold shadow-md transition-all duration-300 
                ${
                isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg scale-105"
                    : "border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800/70"
                }`
            }
            >
            Katalog
            </NavLink>
        </div>

        {/* Content */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-2xl border border-slate-700">
            <Outlet />
        </div>
        </div>
    );
}
