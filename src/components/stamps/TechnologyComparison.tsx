import { Check, X } from 'lucide-react';

interface Feature {
    text: string;
    available: boolean;
}

interface TechnologyCardProps {
    title: string;
    subtitle: string;
    color: 'red' | 'blue';
    features: Feature[];
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({ title, subtitle, color, features }) => {
    const colorClasses = {
        red: 'from-red-50 to-red-100 border-red-200',
        blue: 'from-blue-50 to-blue-100 border-blue-200'
    };

    const badgeClasses = {
        red: 'bg-red-100 text-red-700 border-red-300',
        blue: 'bg-blue-100 text-blue-700 border-blue-300'
    };

    return (
        <div className={`bg-gradient-to-br ${colorClasses[color]} border-2 rounded-2xl p-8 hover:scale-105 transition-transform duration-300`}>
            <div className="flex items-start gap-4 mb-6">
                <div className="bg-white p-3 rounded-xl">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                        <rect x="4" y="8" width="16" height="10" rx="2" stroke={color === 'red' ? '#DC2626' : '#2563EB'} strokeWidth="2" />
                        <path d="M8 8V6C8 4.89543 8.89543 4 10 4H14C15.1046 4 16 4.89543 16 6V8" stroke={color === 'red' ? '#DC2626' : '#2563EB'} strokeWidth="2" />
                    </svg>
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{title}</h3>
                    <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full border ${badgeClasses[color]}`}>
                        {subtitle}
                    </span>
                </div>
            </div>

            <ul className="space-y-3">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <div className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${feature.available ? 'bg-green-500' : 'bg-red-500'
                            }`}>
                            {feature.available ? (
                                <Check className="w-3 h-3 text-white" />
                            ) : (
                                <X className="w-3 h-3 text-white" />
                            )}
                        </div>
                        <span className="text-gray-700 leading-tight">{feature.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export const TechnologyComparison: React.FC = () => {
    const trodatFeatures: Feature[] = [
        { text: 'Mechanický stroček: Osvedčený "cvakací" mechanizmus', available: true },
        { text: 'Dátumovníky: Ideálne pre nastaviteľné dátumy a čísla', available: true },
        { text: 'Vymeniteľné podušky: Jednoduchá výmena farby', available: true },
        { text: '6 farieb atramentu: Čierna, modrá, červená, zelená, fialová, suchá', available: true },
        { text: 'Robustná konštrukcia: Dlhá životnosť aj pri intenzívnom používaní', available: true }
    ];

    const modicoFeatures: Feature[] = [
        { text: 'Flash technológia: Absolútne tichá, funguje na dotyk', available: true },
        { text: 'Rozlíšenie 1200 DPI: Ostré detaily, fotky, tenké linky', available: true },
        { text: 'Olejový atrament: Odtlačok je vodeodolný a trvanlivý', available: true },
        { text: 'Nezničiteľná: Žiadna mechanika, ktorá by sa mohla pokaziť', available: true },
        { text: 'Bez možnosti nastavenia dátumu', available: false }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Porovnanie <span className="text-gradient">technológií</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Ktorá technológia je pre vás tá pravá? Porovnajte si hlavné rozdiely medzi klasickými Trodat a modernými Modico pečiatkami.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <TechnologyCard
                        title="Trodat"
                        subtitle="Mechanická klasika"
                        color="red"
                        features={trodatFeatures}
                    />
                    <TechnologyCard
                        title="Modico"
                        subtitle="Moderná Flash technológia"
                        color="blue"
                        features={modicoFeatures}
                    />
                </div>
            </div>
        </section>
    );
};
