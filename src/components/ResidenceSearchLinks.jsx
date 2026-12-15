import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import { indexedResidenceSearchPages } from '../data/residenceSearchPages';
import './pages/ResidenceSearchPage.css';

// "Find the right home" links to the pages in residenceSearchPages.js, so visitors
// (and Google) can reach them from the Residences pages.
// city: 'gurugram' shows Gurgaon pages plus the pages that cover both cities.
const LABELS = {
  'long-stay-serviced-apartments-gurgaon': 'Long stay serviced apartments, Gurgaon',
  'fully-furnished-house-for-rent-gurgaon': 'Fully furnished house for rent, Gurgaon',
  '3-bhk-4-bhk-fully-furnished-flat-for-rent-gurgaon': '3 BHK & 4 BHK furnished flats, Gurgaon',
  'corporate-guest-house-gurgaon': 'Corporate guest house, Gurgaon',
  'serviced-apartments-dlf-cyber-city-gurgaon': 'Serviced apartments near DLF Cyber City',
  'serviced-apartments-golf-course-road-gurgaon': 'Serviced apartments, Golf Course Extension Road',
  'fully-furnished-house-for-rent-greater-noida': 'Fully furnished house for rent, Greater Noida',
  'corporate-guest-house-greater-noida': 'Corporate guest house, Greater Noida',
  'company-lease-apartments-delhi-ncr': 'Company lease apartments for employees',
  'about-residences-by-sandane-homes': 'Quick facts about Residences',
  'expat-employee-housing-guide-gurgaon': 'Guide for HR: housing expat employees',
  'how-it-works-for-hr': 'How it works for HR teams',
  'serviced-homes-cyber-city-golf-course-road-gurgaon': 'Homes near Cyber City & Golf Course Road',
  'serviced-homes-near-imt-manesar': 'Homes for IMT Manesar employees',
  'serviced-homes-greater-noida-industrial-area': 'Homes near Greater Noida industrial areas',
  'serviced-homes-noida-sector-62-81': 'Homes near Noida Sectors 62–81',
};

// The two Gurgaon landing pages lead the list, with the words people search for,
// so Google sees which page answers "serviced apartments in Gurgaon" and
// "corporate housing in Gurgaon" rather than spreading them over blog posts.
const GURUGRAM_LEAD_LINKS = [
  { to: '/residences/gurgaon', text: 'Serviced apartments in Gurgaon for expats' },
  { to: '/gurugram-corporate-housing', text: 'Corporate housing in Gurgaon' },
];

const ResidenceSearchLinks = ({ city }) => {
  const pages = indexedResidenceSearchPages.filter((p) => !city || p.city === city || p.city === 'ncr');
  const lead = city === 'gurugram' ? GURUGRAM_LEAD_LINKS : [];
  return (
    <section className="rsp-related rsp-related-hub" aria-labelledby="rsp-find-title">
      <h2 id="rsp-find-title">Find the right home</h2>
      <ul>
        {lead.map((l) => (
          <li key={l.to}>
            <Link to={l.to}>{l.text} <FaArrowRight aria-hidden="true" /></Link>
          </li>
        ))}
        {pages.map((p) => (
          <li key={p.slug}>
            <Link to={`/${p.slug}`}>{LABELS[p.slug] || p.h1} <FaArrowRight aria-hidden="true" /></Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ResidenceSearchLinks;
