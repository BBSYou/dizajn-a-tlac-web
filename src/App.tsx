import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ShopPage } from './pages/ShopPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { CookieConsent } from './components/ui/CookieConsent';

// Service Detail Pages
import { Modelovanie3DPage } from './pages/services/Modelovanie3D';
import { LogoIdentitaPage } from './pages/services/LogoIdentita';
import { GrafickyDizajnPage } from './pages/services/GrafickyDizajn';
import { FotografiaPage } from './pages/services/Fotografia';
import { FiremneTlacovinyPage } from './pages/services/FiremneTlacoviny';
import { VelkoformatovaTlacPage } from './pages/services/VelkoformartovaTlac';
import { DigitalnaTlacPage } from './pages/technologies/DigitalnaTlacPage';
import { GravirovanieLaseromPage } from './pages/technologies/GravirovanieLaseromPage';
import { RezanaReklamaPage } from './pages/technologies/RezanaReklamaPage';
import { SietotlacPage } from './pages/technologies/SietotlacPage';
import { NalepkyEtiketyPage } from './pages/services/NalepkyEtikety';
import { PotlacTextiluPage } from './pages/services/PotlacTextilu';
import { ReklamneTabulePage } from './pages/services/ReklamneTabule';
import { WebstrankyPage } from './pages/services/Webstranky';
import { SocialneSietiPage } from './pages/services/SocialneSieti';
import { OnlineKampanePage } from './pages/services/OnlineKampane';
import { EmailMarketingPage } from './pages/services/EmailMarketing';
import { VyrobaPeciatok } from './pages/services/VyrobaPeciatok';
import { PotlacTriciek } from './pages/services/PotlacTriciek';

function App() {
  return (
    <Router>
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sluzby" element={<ServicesPage />} />

            {/* Premium Featured Services */}
            <Route path="/sluzby/vyroba-peciatok" element={<VyrobaPeciatok />} />
            <Route path="/sluzby/potlac-triciek" element={<PotlacTriciek />} />

            {/* Service Detail Pages - DIZAJN */}
            <Route path="/sluzby/3d-modelovanie" element={<Modelovanie3DPage />} />
            <Route path="/sluzby/logo-firemna-identita" element={<LogoIdentitaPage />} />
            <Route path="/sluzby/graficky-dizajn" element={<GrafickyDizajnPage />} />
            <Route path="/sluzby/produktova-fotografia" element={<FotografiaPage />} />

            {/* Service Detail Pages - TLAČ */}
            <Route path="/sluzby/firemne-tlacoviny" element={<FiremneTlacovinyPage />} />
            <Route path="/sluzby/velkoformatova-tlac" element={<VelkoformatovaTlacPage />} />
            <Route path="/sluzby/digitalna-tlac" element={<DigitalnaTlacPage />} />
            <Route path="/sluzby/gravirovanie-laserom" element={<GravirovanieLaseromPage />} />
            <Route path="/sluzby/rezana-reklama" element={<RezanaReklamaPage />} />
            <Route path="/sluzby/sietotlac" element={<SietotlacPage />} />
            <Route path="/sluzby/nalepky-etikety" element={<NalepkyEtiketyPage />} />
            <Route path="/sluzby/potlac-textilu" element={<PotlacTextiluPage />} />
            <Route path="/sluzby/reklamne-tabule" element={<ReklamneTabulePage />} />

            {/* Service Detail Pages - MARKETING */}
            <Route path="/sluzby/tvorba-webstranok" element={<WebstrankyPage />} />
            <Route path="/sluzby/sprava-socialnych-sieti" element={<SocialneSietiPage />} />
            <Route path="/sluzby/online-kampane" element={<OnlineKampanePage />} />
            <Route path="/sluzby/email-marketing" element={<EmailMarketingPage />} />

            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/obchod" element={<ShopPage />} />
            <Route path="/obchod/:category" element={<CategoryPage />} />
            <Route path="/kontakt" element={<ContactPage />} />
            <Route path="/obchodne-podmienky" element={<TermsPage />} />
            <Route path="/ochrana-sukromia" element={<PrivacyPage />} />
          </Routes>
        </AnimatePresence>
        <CookieConsent />
      </Layout>
    </Router>
  );
}

export default App;
