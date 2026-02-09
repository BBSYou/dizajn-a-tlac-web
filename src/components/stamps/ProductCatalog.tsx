import { useState } from 'react';
import { motion } from 'framer-motion';

// Trodat images
import trodat4910 from '../../assets/images/stamps/trodat/Trodat_Printy_4910.jpg';
import trodat4911 from '../../assets/images/stamps/trodat/Trodat_Printy_4911.jpg';
import trodat4912 from '../../assets/images/stamps/trodat/Trodat_Printy_4912.jpg';
import trodat4913 from '../../assets/images/stamps/trodat/Trodat_Printy_4913.jpg';
import trodat4915 from '../../assets/images/stamps/trodat/Trodat_Printy_4915.jpg';
import trodat4921 from '../../assets/images/stamps/trodat/Trodat_Printy_4921.jpg';
import trodat4922 from '../../assets/images/stamps/trodat/Trodat_Printy_4922.jpg';
import trodat4923 from '../../assets/images/stamps/trodat/Trodat_Printy_4923.jpg';
import trodat4924 from '../../assets/images/stamps/trodat/Trodat_Printy_4924.jpg';
import trodat4926 from '../../assets/images/stamps/trodat/Trodat_Printy_4926.jpg';
import trodat4928 from '../../assets/images/stamps/trodat/Trodat_Printy_4928.jpg';
import trodat5204 from '../../assets/images/stamps/trodat/Trodat_Professional_5204.jpg';
import trodat5206 from '../../assets/images/stamps/trodat/Trodat_Professional_5206.jpg';
import trodat4810 from '../../assets/images/stamps/trodat/Trodat_Printy_4810_dater.jpg';

// Modico images
import modico2 from '../../assets/images/stamps/modico/modico-2.png';
import modico3 from '../../assets/images/stamps/modico/modico-3.png';
import modico4 from '../../assets/images/stamps/modico/modico-4.png';
import modico5 from '../../assets/images/stamps/modico/modico5.png';
import modico6 from '../../assets/images/stamps/modico/modico-6.png';
import modico10 from '../../assets/images/stamps/modico/modico10.png';
import modico12 from '../../assets/images/stamps/modico/modico12.png';
import modico14 from '../../assets/images/stamps/modico/modico14.png';
import modicoP1 from '../../assets/images/stamps/modico/modico-p1.png';
import modicoP3 from '../../assets/images/stamps/modico/modicoP3.png';
import modicoP4 from '../../assets/images/stamps/modico/modicoP4.png';
import modicoR45 from '../../assets/images/stamps/modico/modicoR45.png';


interface StampProduct {
    id: string;
    name: string;
    size: string;
    brand: 'trodat' | 'modico' | 'accessories';
    category: 'office' | 'pocket' | 'round' | 'professional' | 'wooden' | 'accessories' | 'special';
    image?: string;
    colors?: string[];
    price?: string;
    tag?: 'bestseller' | 'new' | 'eco' | 'sale';
}

const products: StampProduct[] = [
    // 1. Samonamáčacie plastové pečiatky (Trodat Printy)
    {
        id: 'trodat-4910',
        name: 'Printy 4910',
        size: '26×9mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4910,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF'],
        price: '14,04 €',
        tag: 'bestseller'
    },
    {
        id: 'trodat-4911',
        name: 'Printy 4911',
        size: '38×14mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4911,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF'],
        price: '17,10 €'
    },
    {
        id: 'trodat-4912',
        name: 'Printy 4912',
        size: '47×18mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4912,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF'],
        price: '20,71 €',
        tag: 'bestseller'
    },
    {
        id: 'trodat-4913',
        name: 'Printy 4913',
        size: '58×22mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4913,
        colors: ['#000000', '#0000FF', '#FF0000', '#00FF00', '#800080', '#FFFFFF'],
        price: '24,75 €'
    },
    {
        id: 'trodat-4915',
        name: 'Printy 4915',
        size: '70×25mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4915,
        price: '31,73 €'
    },
    {
        id: 'trodat-4916',
        name: 'Printy 4916',
        size: '70×10mm',
        brand: 'trodat',
        category: 'office',
        price: '23,69 €'
    },
    {
        id: 'trodat-4917',
        name: 'Printy 4917',
        size: '50×10mm',
        brand: 'trodat',
        category: 'office',
        price: '22,31 €'
    },
    {
        id: 'trodat-4921',
        name: 'Printy 4921',
        size: '12×12mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4921,
        price: '12,90 €'
    },
    {
        id: 'trodat-4922',
        name: 'Printy 4922',
        size: '20×20mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4922,
        price: '18,53 €'
    },
    {
        id: 'trodat-4923',
        name: 'Printy 4923',
        size: '30×30mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4923,
        price: '22,04 €'
    },
    {
        id: 'trodat-4924',
        name: 'Printy 4924',
        size: '40×40mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4924,
        price: '31,88 €'
    },
    {
        id: 'trodat-4925',
        name: 'Printy 4925',
        size: '82×25mm',
        brand: 'trodat',
        category: 'office',
        price: '32,55 €'
    },
    {
        id: 'trodat-4926',
        name: 'Printy 4926',
        size: '75×38mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4926,
        price: '37,37 €'
    },
    {
        id: 'trodat-4927',
        name: 'Printy 4927',
        size: '60×40mm',
        brand: 'trodat',
        category: 'office',
        price: '34,39 €'
    },
    {
        id: 'trodat-4928',
        name: 'Printy 4928',
        size: '60×33mm',
        brand: 'trodat',
        category: 'office',
        image: trodat4928,
        price: '30,78 €'
    },
    {
        id: 'trodat-4929',
        name: 'Printy 4929',
        size: '50×30mm',
        brand: 'trodat',
        category: 'office',
        price: '29,96 €'
    },
    {
        id: 'trodat-4931',
        name: 'Printy 4931',
        size: '70×30mm',
        brand: 'trodat',
        category: 'office',
        price: '33,73 €'
    },
    {
        id: 'trodat-4941',
        name: 'Printy 4941',
        size: '41×24mm',
        brand: 'trodat',
        category: 'office',
        price: '24,08 €'
    },

    // 2. Kovové profesionálne pečiatky (Trodat Professional)
    {
        id: 'trodat-5204',
        name: 'Professional 5204',
        size: '56×26mm',
        brand: 'trodat',
        category: 'professional',
        image: trodat5204,
        price: '30,00 €',
        tag: 'sale'
    },
    {
        id: 'trodat-5205',
        name: 'Professional 5205',
        size: '70×25mm',
        brand: 'trodat',
        category: 'professional',
        price: '32,00 €',
        tag: 'sale'
    },
    {
        id: 'trodat-5206',
        name: 'Professional 5206',
        size: '56×33mm',
        brand: 'trodat',
        category: 'professional',
        image: trodat5206,
        price: '30,00 €',
        tag: 'sale'
    },
    {
        id: 'trodat-5207',
        name: 'Professional 5207',
        size: '60×40mm',
        brand: 'trodat',
        category: 'professional',
        price: '56,51 €'
    },
    {
        id: 'trodat-5208',
        name: 'Professional 5208',
        size: '68×47mm',
        brand: 'trodat',
        category: 'professional',
        price: '44,00 €',
        tag: 'sale'
    },

    // 3. Mobilné a vreckové pečiatky (Mobile Printy)
    {
        id: 'trodat-9411',
        name: 'Mobile 9411',
        size: '37×14mm',
        brand: 'trodat',
        category: 'pocket',
        colors: ['#000000', '#0000FF', '#FF0000'],
        price: '17,10 €'
    },
    {
        id: 'trodat-9412',
        name: 'Mobile 9412',
        size: '47×18mm',
        brand: 'trodat',
        category: 'pocket',
        colors: ['#000000', '#0000FF', '#FF0000'],
        price: '19,53 €'
    },
    {
        id: 'trodat-9413',
        name: 'Mobile 9413',
        size: '59×23mm',
        brand: 'trodat',
        category: 'pocket',
        price: '22,90 €'
    },

    // 4. Drevené pečiatky
    {
        id: 'wood-3520',
        name: 'Drevená 35×20',
        size: '35×20mm',
        brand: 'trodat', // Using trodat brand for now as they are in the trodat section of request
        category: 'wooden',
        price: '10,58 €'
    },
    {
        id: 'wood-4520',
        name: 'Drevená 45×20',
        size: '45×20mm',
        brand: 'trodat',
        category: 'wooden',
        price: '12,05 €'
    },
    {
        id: 'wood-5515',
        name: 'Drevená 55×15',
        size: '55×15mm',
        brand: 'trodat',
        category: 'wooden',
        price: '14,13 €'
    },
    {
        id: 'wood-6020',
        name: 'Drevená 60×20',
        size: '60×20mm',
        brand: 'trodat',
        category: 'wooden',
        price: '15,60 €'
    },
    {
        id: 'wood-r30',
        name: 'Drevená R30',
        size: 'Ø 30mm',
        brand: 'trodat',
        category: 'wooden',
        price: '12,05 €'
    },
    {
        id: 'wood-r35',
        name: 'Drevená R35',
        size: 'Ø 35mm',
        brand: 'trodat',
        category: 'wooden',
        price: '14,13 €'
    },
    {
        id: 'wood-r40',
        name: 'Drevená R40',
        size: 'Ø 40mm',
        brand: 'trodat',
        category: 'wooden',
        price: '15,60 €'
    },

    // 5. Špeciálne pečiatky
    {
        id: 'special-date',
        name: 'Dátumovka',
        size: 'výška 3,8mm',
        brand: 'trodat',
        category: 'special',
        image: trodat4810,
        price: '6,67 €'
    },
    {
        id: 'special-relief',
        name: 'Reliéfna pečiatka',
        size: 'na otázku',
        brand: 'trodat',
        category: 'special',
        price: 'Ponuka'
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
        id: 'modico-5',
        name: 'Modico 5',
        size: '63×24mm',
        brand: 'modico',
        category: 'office',
        image: modico5,
        colors: ['#000000', '#0000FF', '#FF0000']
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
        id: 'modico-10',
        name: 'Modico 10',
        size: '89×44mm',
        brand: 'modico',
        category: 'office',
        image: modico10,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'modico-12',
        name: 'Modico 12',
        size: '80×62mm',
        brand: 'modico',
        category: 'office',
        image: modico12,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'modico-14',
        name: 'Modico 14',
        size: '98×69mm',
        brand: 'modico',
        category: 'office',
        image: modico14,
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
    },
    {
        id: 'modico-p3',
        name: 'Modico P3',
        size: '49×15mm',
        brand: 'modico',
        category: 'pocket',
        image: modicoP3,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'modico-p4',
        name: 'Modico P4',
        size: '57×20mm',
        brand: 'modico',
        category: 'pocket',
        image: modicoP4,
        colors: ['#000000', '#0000FF', '#FF0000']
    },
    {
        id: 'modico-r45',
        name: 'Modico R45',
        size: 'Ø 42mm',
        brand: 'modico',
        category: 'round',
        image: modicoR45,
        colors: ['#000000', '#0000FF', '#FF0000']
    },

    // Accessories
    {
        id: 'acc-pad',
        name: 'Podušky',
        size: 'náhradné',
        brand: 'accessories',
        category: 'accessories',
        price: 'na otázku' // Pricing varies
    },
    {
        id: 'acc-ink',
        name: 'Atramenty',
        size: 'doplnkové',
        brand: 'accessories',
        category: 'accessories',
        price: 'na otázku'
    },
    {
        id: 'acc-rubber',
        name: 'Gumy/Štočky',
        size: 'náhradné',
        brand: 'accessories',
        category: 'accessories',
        price: 'od 5,61 €'
    }
];

interface ProductCardProps {
    product: StampProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const brandColors = {
        trodat: 'from-red-500 to-red-600',
        modico: 'from-blue-500 to-blue-600',
        accessories: 'from-gray-500 to-gray-600'
    };

    const tagColors = {
        bestseller: 'bg-yellow-100 text-yellow-800',
        new: 'bg-green-100 text-green-800',
        eco: 'bg-emerald-100 text-emerald-800',
        sale: 'bg-red-100 text-red-800'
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
                        {product.tag === 'bestseller' ? 'Top predaj' : product.tag === 'sale' ? 'Akcia' : product.tag === 'new' ? 'Novinka' : 'Eko'}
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
                        {product.brand === 'accessories' ? (
                            <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        ) : (
                            <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <rect x="4" y="8" width="16" height="10" rx="2" strokeWidth="1.5" />
                                <path d="M8 8V6C8 4.89543 8.89543 4 10 4H14C15.1046 4 16 4.89543 16 6V8" strokeWidth="1.5" />
                            </svg>
                        )}
                    </div>
                )}
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <div className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${product.brand === 'trodat' ? 'bg-red-100 text-red-700' :
                        product.brand === 'modico' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                        }`}>
                        {product.brand.toUpperCase()}
                    </div>
                </div>

                <h3 className="font-bold text-lg text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.size}</p>

                {product.price && (
                    <div className="text-xl font-bold text-gray-900 mb-3">
                        {product.price}
                    </div>
                )}

                {product.colors && (
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium">Farby:</span>
                        <div className="flex gap-1.5">
                            {product.colors.map((color, index) => (
                                <div
                                    key={index}
                                    className="w-4 h-4 rounded-full border border-gray-200"
                                    style={{ backgroundColor: color }}
                                    title={color}
                                />
                            ))}
                        </div>
                    </div>
                )}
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
                <div className="flex flex-col gap-6 mb-12">
                    {/* Brand Filter */}
                    <div className="flex flex-wrap justify-center gap-2">
                        <div className="flex bg-white rounded-xl p-1 shadow-sm overflow-x-auto max-w-full">
                            <button
                                onClick={() => setSelectedBrand('all')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${selectedBrand === 'all'
                                    ? 'bg-gray-900 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                Všetky značky
                            </button>
                            <button
                                onClick={() => setSelectedBrand('trodat')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${selectedBrand === 'trodat'
                                    ? 'bg-red-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                Trodat
                            </button>
                            <button
                                onClick={() => setSelectedBrand('modico')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${selectedBrand === 'modico'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                Modico
                            </button>
                            <button
                                onClick={() => setSelectedBrand('accessories')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${selectedBrand === 'accessories'
                                    ? 'bg-gray-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                Príslušenstvo
                            </button>
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-2">
                        <div className="flex flex-wrap justify-center gap-2 bg-white rounded-xl p-2 shadow-sm">
                            {[
                                { id: 'all', label: 'Všetky' },
                                { id: 'office', label: 'Kancelárske' },
                                { id: 'pocket', label: 'Vreckové' },
                                { id: 'professional', label: 'Profesionálne' },
                                { id: 'wooden', label: 'Drevené' },
                                { id: 'round', label: 'Okrúhle' },
                                { id: 'special', label: 'Špeciálne' },
                                { id: 'accessories', label: 'Doplnky' }
                            ].map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedCategory === cat.id
                                        ? 'bg-gray-900 text-white'
                                        : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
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
