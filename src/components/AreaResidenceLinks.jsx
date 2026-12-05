import React from 'react';
import { Link } from 'react-router-dom';
import { GREATER_NOIDA_GROUPS, GREATER_NOIDA_HUB_PATH } from '../data/greaterNoidaResidences';
import { GURUGRAM_LINK_GROUPS } from '../data/gurugramResidenceLinks';
import { GURUGRAM_HUB_PATH } from '../data/gurugramResidences';

// Grouped links to every Residences page in one area (Gurgaon or Greater Noida), so each
// page is one click from the hub and from its neighbours. `current` is left out of the list.
const css = `
.arl { background: #F7F4EF; padding: 80px 20px; font-family: 'Montserrat', sans-serif; }
.arl-wrap { max-width: 1100px; margin: 0 auto; }
.arl h2 { font-family: 'Playfair Display', serif; font-weight: 400; font-size: clamp(28px, 3.4vw, 38px); color: #1A3C34; margin: 0 0 12px; text-align: center; }
.arl-lead { text-align: center; color: #555; font-size: 16px; line-height: 1.7; max-width: 720px; margin: 0 auto 44px; }
.arl-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 36px 40px; margin-top: 32px; }
.arl h3 { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: #8B7355; font-weight: 700; margin: 0 0 14px; }
.arl ul { list-style: none; padding: 0; margin: 0; }
.arl li { margin: 0 0 14px; line-height: 1.45; }
.arl a { color: #1A3C34; font-weight: 600; font-size: 15px; text-decoration: none; border-bottom: 1px solid #C5A572; }
.arl a:hover { color: #8B7355; }
.arl li span { display: block; color: #666; font-size: 13.5px; margin-top: 3px; }
.arl-foot { text-align: center; margin-top: 36px; font-size: 15px; color: #444; }
.arl-foot a { font-weight: 700; }
@media (max-width: 768px) { .arl { padding: 56px 16px; } }
`;

const AREAS = {
  gurugram: {
    groups: GURUGRAM_LINK_GROUPS,
    hub: GURUGRAM_HUB_PATH,
    title: 'Find a Home in Gurgaon',
    foot: (
      <>
        See all our homes on one page: <Link to={GURUGRAM_HUB_PATH}>serviced apartments in Gurgaon</Link>.
        Planning a party or staycation? Book <Link to="/catarina-villa-sushant-lok-3-gurgaon">the Catarina villa</Link>.
      </>
    ),
  },
  'greater-noida': {
    groups: GREATER_NOIDA_GROUPS,
    hub: GREATER_NOIDA_HUB_PATH,
    title: 'More Residences in Greater Noida',
    foot: (
      <>
        See everything on one page: <Link to={GREATER_NOIDA_HUB_PATH}>serviced apartments in Greater Noida</Link>.
        Working in Gurgaon instead? See <Link to={GURUGRAM_HUB_PATH}>our Gurgaon homes</Link>.
      </>
    ),
  },
};

const AreaResidenceLinks = ({ area, current, title, lead }) => {
  const a = AREAS[area];
  return (
    <section className="arl" aria-labelledby={`arl-title-${area}`}>
      <style>{css}</style>
      <div className="arl-wrap">
        <h2 id={`arl-title-${area}`}>{title || a.title}</h2>
        {lead && <p className="arl-lead">{lead}</p>}
        <div className="arl-grid">
          {a.groups.map((g) => {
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
        {current !== a.hub && <p className="arl-foot">{a.foot}</p>}
      </div>
    </section>
  );
};

export default AreaResidenceLinks;
