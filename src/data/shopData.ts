import { type LucideIcon, Palette, FileText, Sticker, Shirt, Gift } from 'lucide-react';

export interface Product {
    id: string;
    name: string;
    description: string;
    price?: string;
    image: string;
    category: string;
}

export interface Category {
    slug: string;
    title: string;
    description: string;
    icon: LucideIcon;
    gradient: string;
    products: Product[];
}

export const categories: Category[] = [
    {
        slug: 'dekoracie',
        title: 'Dekorácie',
        description: '3D nápisy na stenu, nálepky, betónové písmená, LED nápisy a ďalšie dekoračné prvky',
        icon: Palette,
        gradient: 'from-neon-pink to-pink-600',
        products: [
            {
                id: 'dek-1',
                name: '3D Nápisy na Stenu',
                description: 'Priestorové nápisy z rôznych materiálov - drevo, plexisklo, PVC',
                price: 'od 25€',
                image: '/src/assets/images/shop/shop_category_decorations_1770339371365.png',
                category: 'dekoracie',
            },
            {
                id: 'dek-2',
                name: 'LED Nápisy',
                description: 'Svetelné nápisy s LED osvetlením, ideálne pre interiéry',
                price: 'od 45€',
                image: '/src/assets/images/shop/shop_category_decorations_1770339371365.png',
                category: 'dekoracie',
            },
            {
                id: 'dek-3',
                name: 'Betónové Písmená',
                description: 'Masívne betónové písmená pre moderný dizajn',
                price: 'od 35€',
                image: '/src/assets/images/shop/shop_category_decorations_1770339371365.png',
                category: 'dekoracie',
            },
            {
                id: 'dek-4',
                name: 'Drevené Dekorácie',
                description: 'Ručne vyrezávané drevené dekorácie a nápisy',
                price: 'od 20€',
                image: '/src/assets/images/shop/shop_category_decorations_1770339371365.png',
                category: 'dekoracie',
            },
            {
                id: 'dek-5',
                name: 'Nálepky na Stenu',
                description: 'Veľkoformátové nálepky pre interiérový dizajn',
                price: 'od 15€',
                image: '/src/assets/images/shop/shop_category_decorations_1770339371365.png',
                category: 'dekoracie',
            },
        ],
    },
    {
        slug: 'tlacoviny',
        title: 'Tlačoviny',
        description: 'Kalendáre, diáre, plánovače, zakladače, plagáty a papierové foldery',
        icon: FileText,
        gradient: 'from-amber-gold to-orange-600',
        products: [
            {
                id: 'tla-1',
                name: 'Nástenné Kalendáre',
                description: 'Personalizované nástenné kalendáre vo všetkých formátoch',
                price: 'od 8€',
                image: '/src/assets/images/shop/shop_category_print_1770339384234.png',
                category: 'tlacoviny',
            },
            {
                id: 'tla-2',
                name: 'Diáre a Plánovače',
                description: 'Firemné diáre s vlastným dizajnom a logom',
                price: 'od 12€',
                image: '/src/assets/images/shop/shop_category_print_1770339384234.png',
                category: 'tlacoviny',
            },
            {
                id: 'tla-3',
                name: 'Zakladače a Zošity',
                description: 'Firemné zakladače a zošity s potlačou',
                price: 'od 5€',
                image: '/src/assets/images/shop/shop_category_print_1770339384234.png',
                category: 'tlacoviny',
            },
            {
                id: 'tla-4',
                name: 'Plagáty a Postery',
                description: 'Veľkoformátová tlač plagátov a posterov',
                price: 'od 3€',
                image: '/src/assets/images/shop/shop_category_print_1770339384234.png',
                category: 'tlacoviny',
            },
            {
                id: 'tla-5',
                name: 'Papierové Foldery',
                description: 'Prezentačné foldery a brožúry',
                price: 'od 0.50€',
                image: '/src/assets/images/shop/shop_category_print_1770339384234.png',
                category: 'tlacoviny',
            },
            {
                id: 'tla-6',
                name: 'Vizitky',
                description: 'Profesionálne vizitky s rôznymi povrchmi',
                price: 'od 15€/100ks',
                image: '/src/assets/images/shop/shop_category_print_1770339384234.png',
                category: 'tlacoviny',
            },
        ],
    },
    {
        slug: 'nalepky',
        title: 'Nálepky & Etikety',
        description: 'Produktové nálepky, propagačné nálepky a personalizované etikety',
        icon: Sticker,
        gradient: 'from-azure-blue to-blue-600',
        products: [
            {
                id: 'nal-1',
                name: 'Produktové Nálepky',
                description: 'Nálepky pre označenie produktov a balení',
                price: 'od 0.10€',
                image: '/src/assets/images/shop/shop_category_stickers_1770339414628.png',
                category: 'nalepky',
            },
            {
                id: 'nal-2',
                name: 'Propagačné Nálepky',
                description: 'Reklamné nálepky s logom a dizajnom',
                price: 'od 0.15€',
                image: '/src/assets/images/shop/shop_category_stickers_1770339414628.png',
                category: 'nalepky',
            },
            {
                id: 'nal-3',
                name: 'Personalizované Etikety',
                description: 'Etikety na mieru s vlastným dizajnom',
                price: 'od 0.20€',
                image: '/src/assets/images/shop/shop_category_stickers_1770339414628.png',
                category: 'nalepky',
            },
            {
                id: 'nal-4',
                name: 'Nálepky na Auto',
                description: 'Vonkajšie nálepky odolné voči poveternostným vplyvom',
                price: 'od 5€',
                image: '/src/assets/images/shop/shop_category_stickers_1770339414628.png',
                category: 'nalepky',
            },
            {
                id: 'nal-5',
                name: 'Ochranné Nálepky',
                description: 'Bezpečnostné a ochranné nálepky',
                price: 'od 0.25€',
                image: '/src/assets/images/shop/shop_category_stickers_1770339414628.png',
                category: 'nalepky',
            },
        ],
    },
    {
        slug: 'textil',
        title: 'Potlač Textilu',
        description: 'Tričká, mikiny, pracovné oblečenie s vlastnou potlačou',
        icon: Shirt,
        gradient: 'from-blue-violet to-purple-600',
        products: [
            {
                id: 'tex-1',
                name: 'Tričká s Potlačou',
                description: 'Bavlnené a polyesterové tričká s vlastným dizajnom',
                price: 'od 8€',
                image: '/src/assets/images/shop/shop_category_textile_1770339428879.png',
                category: 'textil',
            },
            {
                id: 'tex-2',
                name: 'Mikiny a Bundičky',
                description: 'Mikiny s kapucňou alebo bez, firemné bundičky',
                price: 'od 18€',
                image: '/src/assets/images/shop/shop_category_textile_1770339428879.png',
                category: 'textil',
            },
            {
                id: 'tex-3',
                name: 'Pracovné Oblečenie',
                description: 'Pracovné odevy s firemným logom',
                price: 'od 15€',
                image: '/src/assets/images/shop/shop_category_textile_1770339428879.png',
                category: 'textil',
            },
            {
                id: 'tex-4',
                name: 'Čiapky a Šiltovky',
                description: 'Čiapky a šiltovky s výšivkou alebo potlačou',
                price: 'od 6€',
                image: '/src/assets/images/shop/shop_category_textile_1770339428879.png',
                category: 'textil',
            },
            {
                id: 'tex-5',
                name: 'Tašky a Batohy',
                description: 'Textilné tašky a batohy s potlačou',
                price: 'od 5€',
                image: '/src/assets/images/shop/shop_category_textile_1770339428879.png',
                category: 'textil',
            },
        ],
    },
    {
        slug: 'reklamne-predmety',
        title: 'Reklamné Predmety',
        description: 'Perá, termosky, reproduktory a ďalšie firemné darčeky + PDF katalógy',
        icon: Gift,
        gradient: 'from-blaze-orange to-red-600',
        products: [
            {
                id: 'rek-1',
                name: 'Perá a Písacie Potreby',
                description: 'Firemné perá, ceruzky a zvýrazňovače',
                price: 'od 0.50€',
                image: '/src/assets/images/shop/shop_category_promo_1770339441619.png',
                category: 'reklamne-predmety',
            },
            {
                id: 'rek-2',
                name: 'Termosky a Hrnčeky',
                description: 'Termosky, hrnčeky a fľaše s potlačou',
                price: 'od 5€',
                image: '/src/assets/images/shop/shop_category_promo_1770339441619.png',
                category: 'reklamne-predmety',
            },
            {
                id: 'rek-3',
                name: 'USB Kľúče',
                description: 'USB flash disky s logom a gravírovaním',
                price: 'od 4€',
                image: '/src/assets/images/shop/shop_category_promo_1770339441619.png',
                category: 'reklamne-predmety',
            },
            {
                id: 'rek-4',
                name: 'Powerbanky',
                description: 'Prenosné nabíjačky s firemným dizajnom',
                price: 'od 12€',
                image: '/src/assets/images/shop/shop_category_promo_1770339441619.png',
                category: 'reklamne-predmety',
            },
            {
                id: 'rek-5',
                name: 'Reproduktory',
                description: 'Bluetooth reproduktory s potlačou',
                price: 'od 15€',
                image: '/src/assets/images/shop/shop_category_promo_1770339441619.png',
                category: 'reklamne-predmety',
            },
            {
                id: 'rek-6',
                name: 'Notebooky a Bloky',
                description: 'Firemné notebooky a poznámkové bloky',
                price: 'od 3€',
                image: '/src/assets/images/shop/shop_category_promo_1770339441619.png',
                category: 'reklamne-predmety',
            },
        ],
    },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
    return categories.find(cat => cat.slug === slug);
};
