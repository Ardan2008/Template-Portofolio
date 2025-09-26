import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../lib/axios";
import { useFav } from "../../context/FavContext";

const cache = new Map(); // key: `${q}|${page}` -> data
const LIMIT = 12;

export default function ShopList() {
    const [params, setParams] = useSearchParams();
    const [q, setQ] = useState(params.get("q") || "");
    const [page, setPage] = useState(Number(params.get("page") || 1));
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isFav, toggleFav } = useFav();

    useEffect(() => {
        const sp = new URLSearchParams();
        if (q) sp.set("q", q);
        if (page > 1) sp.set("page", String(page));
        setParams(sp, { replace: true });
    }, [q, page, setParams]);

    async function fetchProducts() {
        const key = `${q}|${page}`;
        if (cache.has(key)) {
        setData(cache.get(key));
        setLoading(false);
        return;
        }
        setLoading(true);
        const skip = (page - 1) * LIMIT;
        const url = q
        ? `/products/search?q=${encodeURIComponent(q)}&limit=${LIMIT}&skip=${skip}`
        : `/products?limit=${LIMIT}&skip=${skip}`;
        const { data } = await api.get(url, { baseURL: "https://dummyjson.com" });
        cache.set(key, data);
        setData(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchProducts().catch(() => setLoading(false));
    }, [q, page]);

    const products = data?.products ?? [];
    const hasPrev = page > 1;
    const hasNext = useMemo(() => {
        if (!data) return true;
        const nextSkip = page * LIMIT;
        return nextSkip < (data.total ?? nextSkip + 1);
    }, [data, page]);

    return (
        <div className="space-y-8 px-4 md:px-8 py-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl">
        {/* Search Bar */}
        <form
            onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            fetchProducts();
            }}
            className="flex items-center gap-2 w-full rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg p-2"
        >
            <input
            className="w-full bg-transparent px-4 py-2 focus:outline-none text-white placeholder:text-white/60"
            placeholder="🔍 Search for products"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            />
            <button
            type="submit"
            className="relative btn rounded-full px-6 py-2 font-semibold text-white overflow-hidden
            bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 bg-[length:200%_200%]
            animate-gradient-x shadow-lg
            hover:scale-99 hover:-translate-y-0.5 
            hover:shadow-[0_0_25px_rgba(56,189,248,0.8)]
            active:scale-95 active:shadow-inner
            transition-all duration-300 ease-out"
            >
            <span className="relative z-10">Search</span>
            {/* Glow layer */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 opacity-0 hover:opacity-30 blur-xl transition-opacity duration-500" />
            </button>
        </form>

        {/* Loading / Empty State */}
        {/* Loading / Empty State */}
        {loading && (
        <div className="h-32 w-full rounded-2xl bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 
        animate-pulse flex items-center justify-center text-cyan-400 font-medium shadow-lg">
            ⏳ Loading products...
        </div>
        )}

        {!loading && products.length === 0 && (
        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 
        shadow-lg p-6 flex flex-col items-center text-center space-y-2">
            <span className="text-4xl">😕</span>
            <h3 className="text-lg font-semibold text-white">Tidak ada produk ditemukan</h3>
            <p className="text-sm text-white/70">Coba gunakan kata kunci lain.</p>
        </div>
        )}

        {/* Product Grid */}
        {!loading && products.length > 0 && (
            <>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {products.map((p) => (
                <div
                    key={p.id}
                    className="card bg-white/10 backdrop-blur-md border border-white/20 shadow-lg 
                    hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] 
                    transition-all rounded-2xl overflow-hidden"
                >
                    <figure className="aspect-[4/3] overflow-hidden">
                    <img
                        src={p.thumbnail}
                        alt={p.title}
                        className="object-cover w-full h-full hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                    />
                    </figure>
                    <div className="card-body text-white">
                    <h3 className="card-title text-lg font-semibold">{p.title}</h3>
                    <p className="text-sm opacity-80 line-clamp-2">
                        {p.description}
                    </p>

                    {/* Price + Favorite */}
                    <div className="flex items-center justify-between pt-3">
                        <span className="px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md">
                        ${p.price}
                        </span>
                        <button
                        className={`btn btn-xs rounded-full shadow-md hover:scale-110 transition-transform ${
                            isFav(p.id)
                            ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white"
                            : "bg-white/20 text-white"
                        }`}
                        onClick={() => toggleFav(p.id)}
                        >
                        {isFav(p.id) ? "★ Fav" : "☆ Fav"}
                        </button>
                    </div>

                    {/* Actions */}
                    <div className="card-actions mt-3">
                        <Link
                            className="btn btn-sm btn-outline rounded-lg hover:bg-base-300 transition-colors"
                            to={`/shop/${p.id}`}
                            >
                            Detail
                        </Link>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="join mt-6 flex justify-center">
                <button
                className="btn join-item rounded-l-lg bg-white/10 text-white hover:bg-white/20 disabled:opacity-40"
                disabled={!hasPrev}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                ⬅ Prev
                </button>
                <button
                className="btn join-item rounded-r-lg bg-white/10 text-white hover:bg-white/20 disabled:opacity-40"
                disabled={!hasNext}
                onClick={() => setPage((p) => p + 1)}
                >
                Next ➡
                </button>
            </div>
            </>
        )}
        </div>
    );
}
