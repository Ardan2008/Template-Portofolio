import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/axios";
import { useFav } from "../../context/FavContext";

export default function ProductDetail() {
    const { id } = useParams();
    const [p, setP] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isFav, toggleFav } = useFav();

    useEffect(() => {
        (async () => {
        try {
            const { data } = await api.get(`/products/${id}`, {
            baseURL: "https://dummyjson.com",
            });
            setP(data);
        } finally {
            setLoading(false);
        }
        })();
    }, [id]);

    if (loading) return <div className="skeleton h-32 w-full" />;
    if (!p) return <div className="alert alert-error">Produk tidak ditemukan.</div>;

    return (
        <div className="grid gap-6 px-4 md:px-10 py-6">
        {/* Back Button */}
        <div className="flex items-center">
            <Link
            to="/shop"
            className="btn btn-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow-md hover:scale-105 transition-transform"
            >
            ← Kembali
            </Link>
        </div>

        {/* Product Card */}
        <div className="card bg-base-200/60 backdrop-blur-md border border-base-300 shadow-xl rounded-2xl overflow-hidden">
            <div className="card-body grid gap-8 md:grid-cols-2">
            {/* Image */}
            <figure className="w-full aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                <img
                src={p.thumbnail}
                alt={p.title}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
            </figure>

            {/* Details */}
            <div className="space-y-5">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {p.title}
                </h2>
                <p className="opacity-80 leading-relaxed">{p.description}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                <span className="badge badge-lg bg-gradient-to-r from-green-400 to-green-600 text-white shadow-sm">
                    💲 ${p.price}
                </span>
                <span className="badge badge-lg bg-gradient-to-r from-purple-400 to-purple-600 text-white shadow-sm">
                    🏷 {p.brand}
                </span>
                <span className="badge badge-lg bg-gradient-to-r from-pink-400 to-pink-600 text-white shadow-sm">
                    📦 {p.category}
                </span>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                <button
                    className={`btn rounded-xl shadow-md hover:scale-105 transition-transform ${
                    isFav(p.id)
                        ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white"
                        : "btn-outline"
                    }`}
                    onClick={() => toggleFav(p.id)}
                >
                    {isFav(p.id) ? "★ Favorit" : "☆ Favorit"}
                </button>

                <a
                    href={p?.images?.[0] || p.thumbnail}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline rounded-xl hover:bg-base-300 shadow-md"
                >
                    🔍 Lihat Gambar
                </a>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
}