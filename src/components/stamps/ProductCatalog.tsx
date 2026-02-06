import { useState } from 'react';
import { motion } from 'framer-motion';

// Trodat images
import trodat4910 from '../../assets/images/stamps/trodat/printy-4910.png';
import trodat4911 from '../../assets/images/stamps/trodat/printy-4911.png';
import trodat4912 from '../../assets/images/stamps/trodat/printy-4912.png';
import trodat4913 from '../../assets/images/stamps/trodat/printy-4913.png';
import trodat9411 from '../../assets/images/stamps/trodat/mobile-9411.png';
import trodat9412 from '../../assets/images/stamps/trodat/mobile-9412.png';

// Modico images
import modico2 from '../../assets/images/stamps/modico/modico-2.png';
import modico3 from '../../assets/images/stamps/modico/modico-3.png';
import modico4 from '../../assets/images/stamps/modico/modico-4.png';
import modico6 from '../../assets/images/stamps/modico/modico-6.png';
import modicoP1 from '../../assets/images/stamps/modico/modico-p1.png';

interface StampProduct {
    id: string;
    name: string;
    size: string;
    brand: 'trodat' | 'modico';
    category: 'office' | 'pocket' | 'round';
    image?: string;
    colors: string[];
    tag?: 'bestseller' | 'new' | 'eco';
}

const products: StampProduct[] = [
    // Trodat products
    {
        id: 'trodat-4910',
        name: 'Printy 4910',
        size: '26×9mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4910,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF'],
        tag: 'bestseller'
    },
    {
        id: 'trodat-4911',
        name: 'Printy 4911',
        size: '38×14mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4911,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF']
    },
    {
        id: 'trodat-4912',
        name: 'Printy 4912',
        size: '47×18mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4912,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF'],
        tag: 'bestseller'
    },
    {
        id: 'trodat-4913',
        name: 'Printy 4913',
        size: '58×22mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4913,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF']
    },
    {
        id: 'trodat-9411',
        name: 'Mobile 9411',
        size: '38×14mm',
        brand: 'trodat',
        category: 'pocket',
        image: trodat9411,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'trodat-9412',
        name: 'Mobile 9412',
        size: '47×18mm',
        brand: 'trodat',
        category: 'pocket',
        image: trodat9412,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    // Modico products
    {
        id: 'modico-2',
        name: 'Modico 2',
        size: '42×15mm',
        brand: 'modico',
        category: 'office',
        image: modico2,
        colors: ['#000000', '#0000FF', '#FF0000'],
        tag: 'new'
    },
    {
        id: 'modico-3',
        name: 'Modico 3',
        size: '49×18mm',
        brand: 'modico',
        category: 'office',
        image: modico3,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'modico-4',
        name: 'Modico 4',
        size: '56×20mm',
        brand: 'modico',
        category: 'office',
        image: modico4,
        colors: ['#000000', '#0000FF', '#FF0000'],
        tag: 'bestseller'
    },
    {
        id: 'modico-6',
        name: 'Modico 6',
        size: '58×22mm',
        brand: 'modico',
        category: 'office',
        image: modico6,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'modico-p1',
        name: 'Modico P1',
        size: '37×14mm',
        brand: 'modico',
        category: 'pocket',
        image: modicoP1,
        colors: ['#000000', '#0000FF', '#FF0000']
    }
];

interface ProductCardProps {
    product: StampProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const brandColors = {
        trodat: 'from-red-500 to-red-600',
        modico: 'from-blue-500 to-blue-600'
    };

    const tagColors = {
        bestseller: 'bg-yellow-100 text-yellow-800',
        new: 'bg-green-100 text-green-800',
        eco: 'bg-emerald-100 text-emerald-800'
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
            <div className="h-56 bg-white p-6 flex items-center justify-center relative border-b border-gray-100">
                {product.tag && (
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${tagColors[product.tag]} capitalize`}>
                        {product.tag === 'bestseller' ? 'Top predaj' : product.tag === 'new' ? 'Novinka' : 'Eko'}
                    </span>
                )}
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                    />
                ) : (
                    <div className={`bg-gradient-to-br ${brandColors[product.brand]} w-24 h-24 rounded-lg flex items-center justify-center`}>
                        <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <rect x="4" y="8" width="16" height="10" rx="2" strokeWidth="1.5" />
                            <path d="M8 8V6C8 4.89543 8.89543 4 10 4H14C15.1046 4 16 4.89543 16 6V8" strokeWidth="1.5" />
                        </svg>
                    </div>
                )}
            </div>

            <div className="p-5">
                <div className={`inline-block px-2 py-0.5 rounded text-xs font-bold mb-2 ${product.brand === 'trodat' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                    {product.brand.toUpperCase()}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{product.size}</p>

                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-medium">Farby:</span>
                    <div className="flex gap-1.5">
                        {product.colors.map((color, index) => (
                            <div
                                key={index}
                                className="w-5 h-5 rounded-full border-2 border-gray-300"
                                style={{ backgroundColor: color }}
                                title={color}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export const ProductCatalog: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedBrand, setSelectedBrand] = useState<string>('all');

    const filteredProducts = products.filter(product => {
        if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
        if (selectedBrand !== 'all' && product.brand !== selectedBrand) return false;
        return true;
    });

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Katalóg <span className="text-gradient">produktov</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Vyberte si z našej širokej ponuky pečiatok
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <div className="flex gap-2 bg-white rounded-xl p-2 shadow-sm">
                        <button
                            onClick={() => setSelectedBrand('all')}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedBrand === 'all'
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Všetky značky
                        </button>
                        <button
                            onClick={() => setSelectedBrand('trodat')}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedBrand === 'trodat'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Trodat
                        </button>
                        <button
                            onClick={() => setSelectedBrand('modico')}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedBrand === 'modico'
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Modico
                        </button>
                    </div>

                    <div className="flex gap-2 bg-white rounded-xl p-2 shadow-sm">
                        <button
                            onClick={() => setSelectedCategory('all')}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedCategory === 'all'
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Všetky
                        </button>
                        <button
                            onClick={() => setSelectedCategory('office')}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedCategory === 'office'
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Kancelárske
                        </button>
                        <button
                            onClick={() => setSelectedCategory('pocket')}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedCategory === 'pocket'
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Vreckové
                        </button>
                    </div>
                </div>

                {/* Products Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </motion.div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">Neboli nájdené žiadne produkty</p>
                    </div>
                )}
            </div>
        </section>
    );
};
