import React from 'react';
import { Link } from 'react-router-dom';
import { GREATER_NOIDA_GROUPS, GREATER_NOIDA_HUB_PATH } from '../data/greaterNoidaResidences';

// Grouped links to every Greater Noida & Noida Residences page, so each one is reachable
// from the hub and from its neighbours. `current` is left out of the list.
const css = `
.gnl { background: #F7F4EF; padding: 80px 20px; font-family: 'Montserrat', sans-serif; }
.gnl-wrap { max-width: 1100px; margin: 0 auto; }
.gnl h2 { font-family: 'Playfair Display', serif; font-weight: 400; font-size: clamp(28px, 3.4vw, 38px); color: #1A3C34; margin: 0 0 12px; text-align: center; }
.gnl-lead { text-align: center; color: #555; font-size: 16px; line-height: 1.7; max-width: 720px; margin: 0 auto 44px; }
.gnl-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 36px 40px; }
.gnl h3 { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: #8B7355; font-weight: 700; margin: 0 0 14px; }
.gnl ul { list-style: none; padding: 0; margin: 0; }
.gnl li { margin: 0 0 14px; line-height: 1.45; }
.gnl a { color: #1A3C34; font-weight: 600; font-size: 15px; text-decoration: none; border-bottom: 1px solid #C5A572; }
.gnl a:hover { color: #8B7355; }
.gnl li span { display: block; color: #666; font-size: 13.5px; margin-top: 3px; }
.gnl-hub { text-align: center; margin-top: 36px; font-size: 15px; color: #444; }
.gnl-hub a { font-weight: 700; }
@media (max-width: 768px) { .gnl { padding: 56px 16px; } }
`;

const GreaterNoidaResidenceLinks = ({ current, title = 'More Residences in Greater Noida', lead, showHubLink = true }) => (
  <section className="gnl" aria-labelledby="gnl-title">
    <style>{css}</style>
    <div className="gnl-wrap">
      <h2 id="gnl-title">{title}</h2>
      {lead && <p className="gnl-lead">{lead}</p>}
      <div className="gnl-grid">
        {GREATER_NOIDA_GROUPS.map((g) => {
          const links = g.links.filter(([path]) => path !== current);
          if (!links.length) return null;
          return (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {links.map(([path, label, line]) => (
                  <li key={path}>
                    <Link to={path}>{label}</Link>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      {showHubLink && current !== GREATER_NOIDA_HUB_PATH && (
        <p className="gnl-hub">
          See everything on one page: <Link to={GREATER_NOIDA_HUB_PATH}>serviced apartments in Greater Noida</Link>.
          Working in Gurgaon instead? See <Link to="/residences/gurgaon">our Gurgaon homes</Link>.
        </p>
      )}
    </div>
  </section>
);

export default GreaterNoidaResidenceLinks;
