export default function Home() {
    const products = Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        name: `Vivo X300 ${i + 1}`,
        price: '$999',
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    }));

    return (
        <div className="w-full">
            {/* Hero Section */}
            <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden">
                <img
                    alt="Vivo X300 Full Page"
                    src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <h1 className="text-2xl md:text-5xl lg:text-6xl font-extrabold text-white text-center px-4 drop-shadow-2xl tracking-tight">
                        Upgrade Your Mobile Experience.
                    </h1>
                </div>
            </div>

            {/* Product Section */}
            <div className="bg-white py-12 px-2">
                <div className="w-full max-w-[1600px] mx-auto">
                    <h2 className="text-xl font-bold text-gray-900 mb-8 px-4 border-l-4 border-indigo-600 ml-4">Trending Now</h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 px-4">
                        {products.map((product) => (
                            <div key={product.id} className="group flex flex-col bg-gray-50 rounded-xl overflow-hidden hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
                                <div className="aspect-square w-full overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-3">
                                    <h3 className="text-xs font-bold text-gray-800 truncate mb-1">{product.name}</h3>
                                    <p className="text-sm font-black text-indigo-600 mb-3">{product.price}</p>
                                    <button className="w-full bg-gray-900 text-white py-2 rounded-lg text-[10px] font-bold uppercase tracking-tighter hover:bg-indigo-600 transition-colors">
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
