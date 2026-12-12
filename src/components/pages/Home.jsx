import React from 'react';
import SEO from '../SEO';
import Header from '../Header';
import Hero from '../Hero';
import LuxurySection from '../LuxurySection';
import ApartmentTypes from '../ApartmentTypes';
import CuisineSection from '../CuisineSection';
import ServicesSection from '../ServicesSection';
import HospitalitySection from '../HospitalitySection';
import DiscoverSection from '../DiscoverSection';
import FaqSection from '../FaqSection';
import ContactSection from '../ContactSection';
import ReservationSeparator from '../ReservationSeparator';
import Footer from '../Footer';
import ExpatPopupBar from '../ExpatPopupBar';
import CatarinaCallout from '../CatarinaCallout';
import { SANDANE_ORGANIZATION_SCHEMA } from '../../utils/schemaHelper';

const homeSchema = SANDANE_ORGANIZATION_SCHEMA;

// Catarina, our villa in Gurugram, from the homepage: one line per thing people book it for.
const CATARINA_HOME_LINKS = [
    ['/catarina/party-villa-gurgaon', 'Party villa in Gurgaon'],
    ['/catarina/staycation-gurgaon', 'Staycation villa'],
    ['/catarina/villa-on-rent-for-one-day-gurgaon', 'Villa on rent for one day'],
    ['/catarina/birthday-party-venue-gurgaon', 'Birthday party venue'],
    ['/catarina/small-party-venue-gurgaon', 'Small party venue'],
    ['/catarina/rooftop-party-venue-gurgaon', 'Rooftop party'],
    ['/catarina/private-theatre-party-gurgaon', 'Private theatre'],
    ['/catarina/office-party-venue-gurgaon', 'Office party'],
    ['/catarina/corporate-offsite-venue-gurgaon', 'Corporate offsite'],
    ['/catarina/pet-friendly-villa-gurgaon', 'Pet-friendly villa'],
];

const Home = () => {
    return (
        <div className="home">
            <SEO
                title="Sandane Homes | Boutique Hotels & Expat Serviced Apartments"
                description="Boutique hotels in Greater Noida for short stays, and entire furnished 3–5 BHK homes and villas in Gurugram and Greater Noida, leased to companies for expat staff and families."
                canonical="https://www.sandanehomes.com/"
                ogImage="https://www.sandanehomes.com/residences-og.jpg"
                schema={homeSchema}
            />
            <Header />
            <Hero />
            <LuxurySection />
            <ApartmentTypes />
            <CatarinaCallout
                eyebrow="Parties & staycations in Gurugram"
                title="Catarina: a Private Party & Staycation Villa in Gurgaon"
                text="Our 5 BHK villa in Sushant Lok 3, near Golf Course Road, is booked by the day, the night or the month, for up to 20 guests. The whole house is yours: a rooftop lawn, a bar lounge, a home theatre and five ensuite bedrooms, for birthdays, house parties, staycations, offsites and shoots."
                links={CATARINA_HOME_LINKS}
            />
            <ReservationSeparator />
            <CuisineSection />

            <HospitalitySection />
            <DiscoverSection />
            <FaqSection />
            <ContactSection />
            <Footer />
            <ExpatPopupBar />
        </div>
    );
};

export default Home;
