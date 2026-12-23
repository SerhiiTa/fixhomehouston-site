import Link from 'next/link';
import { SITE, PRICES, AREAS, AREAS_EXTRA } from '@/lib/site';
import { brandPages, brandName, getPage } from '@/lib/content';
import LeadForm from './LeadForm';
import REVIEWS from '@/content/reviews.json';

export function Seal() {
  return (
    <svg className="seal" viewBox="0 0 160 160" role="img" aria-label="$65 diagnostic applied toward repair">
      <defs><path id="sealpath" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" /></defs>
      <circle cx="80" cy="80" r="76" fill="#A63D2F" stroke="#E3C27E" strokeWidth="3" />
      <circle cx="80" cy="80" r="64" fill="none" stroke="#E3C27E" strokeWidth="1.5" strokeDasharray="2 4" />
      <text fontFamily="Zilla Slab,serif" fontWeight="700" fontSize="14" fill="#FBF7EC" letterSpacing="2"><textPath href="#sealpath">$65 DIAGNOSTIC · APPLIED TO REPAIR ·</textPath></text>
      <polygon fill="#E3C27E" points="80,52 86,70 105,70 90,81 96,100 80,89 64,100 70,81 55,70 74,70" />
    </svg>
  );
}

export function Wave({ color = '#F5EEDD' }) {
  return (
    <svg className="wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,56 L0,30 C240,0 480,0 720,22 C960,44 1200,48 1440,18 L1440,56 Z" fill={color} />
    </svg>
  );
}

export function BookCard({ title = 'Request a repair' }) {
  return (
    <div className="card-book">
      <Seal />
      <h2>{title}</h2>
      <p>Tell us what is wrong and we call you back. {SITE.diagnostic}</p>
      <LeadForm compact />
      <p className="fine">Not ready for a visit? <Link href="/free-estimate/">Get a free online estimate</Link>.</p>
    </div>
  );
}

export function Trust() {
  return (
    <div className="trust"><div className="wrap">
      <div className="it">Licensed &amp; insured</div>
      <div className="it">16+ years of experience</div>
      <div className="it">Estimate before repairs</div>
      <div className="it">$65 diagnostic, credited</div>
    </div></div>
  );
}

export function PriceBoard() {
  return (
    <section className="s" id="pricing"><div className="wrap">
      <div className="head"><h2 className="t">What repairs cost in Houston</h2></div>
      <p className="sub">Starting prices for the problems we see every week. Your exact price depends on the make, the model and the part.</p>
      <div className="grid g3">
        {PRICES.map((g) => (
          <div className="board" key={g.title}><div className="in">
            <h3>{g.title}</h3><p className="incl">{g.incl}</p>
            {g.rows.map(([n, p]) => <div className="row" key={n}>{n}<i /><b>{p}</b></div>)}
          </div></div>
        ))}
      </div>
      <div className="diag"><span><b>$65 diagnostic fee.</b> It is applied toward the cost of your repair.</span><Link className="btn red" href="/contacts/#request">Book a diagnostic</Link></div>
      <p className="note">Prices are starting estimates and vary with the complexity of the repair and the make and model of the appliance.</p>
    </div></section>
  );
}

export function BrandChips({ title = 'From everyday appliances to premium built-ins' }) {
  return (
    <section className="s" id="brands"><div className="wrap">
      <div className="brandline"><h2>{title}</h2></div>
      <div className="chips">
        {brandPages.map((b) => <Link className="chip" key={b.path} href={b.path}>{brandName(b)}</Link>)}
      </div>
    </div></section>
  );
}

export function Areas() {
  return (
    <section className="areas" id="areas"><div className="wrap">
      <h2 className="t">Houston, Katy &amp; nearby neighborhoods.</h2>
      <p style={{ margin: '12px 0 0', fontSize: 19 }}>Proudly serving homeowners across Houston and Katy, including {AREAS_EXTRA.length > 1 ? `${AREAS_EXTRA.slice(0, -1).join(', ')} and ${AREAS_EXTRA[AREAS_EXTRA.length - 1]}` : AREAS_EXTRA.join('')}.</p>
      <ul>
        {AREAS.filter(([, p]) => getPage(p)).map(([n, p]) => <li key={p}><Link href={p}>{n}</Link></li>)}
        {AREAS_EXTRA.map((n) => <li key={n}><span>{n}</span></li>)}
      </ul>
    </div></section>
  );
}

function GoogleG({ size = 20 }) {
  return (
    <svg className="gmark" width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Google" xmlns="http://www.w3.org/2000/svg">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

export function Reviews() {
  return (
    <section className="s" id="reviews"><div className="wrap">
      <div className="head"><h2 className="t">Honest reviews from real customers</h2></div>
      <div className="g-rating">
        <span className="stars" aria-hidden="true">★★★★★</span>
        <b>{SITE.rating}</b>
        <span className="g-src"><GoogleG size={22} /> on Google · {SITE.ratingCount} reviews</span>
      </div>
      {REVIEWS.length ? (
        <div className="rev-grid">
          {REVIEWS.map((r, i) => (
            <figure className="rev" key={i}>
              <div className="rev-top"><div className="stars" aria-label={`${r.stars || 5} out of 5 stars`}>{'★'.repeat(r.stars || 5)}</div><GoogleG size={22} /></div>
              <blockquote>{r.text}</blockquote>
              <figcaption><b>{r.name}</b>{r.date ? <span>{r.date}</span> : null}<span className="src">Posted on Google</span></figcaption>
            </figure>
          ))}
        </div>
      ) : null}
      <p style={{ marginTop: 22 }}><a className="btn navy" href={SITE.reviewsUrl} target="_blank" rel="noopener noreferrer">Read all reviews on Google</a></p>
    </div></section>
  );
}

export function LocationMap() {
  return (
    <section className="s" id="location"><div className="wrap">
      <div className="head"><h2 className="t">Find us</h2></div>
      <div className="loc">
        <div className="loc-card">
          <h3>{SITE.name}</h3>
          <p>{SITE.street}<br />{SITE.city}, {SITE.region} {SITE.zip}</p>
          <p>{SITE.hours}</p>
          <p><a href={`tel:${SITE.tel}`}><b>{SITE.phone}</b></a></p>
          <p className="g-mini"><span className="stars" aria-hidden="true">★★★★★</span> {SITE.rating} on Google ({SITE.ratingCount})</p>
          <a className="btn red" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
        <div className="loc-map">
          <iframe title={`Map: ${SITE.name}, ${SITE.street}, ${SITE.city}`} src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </div></section>
  );
}

export function CtaBand({ title = 'Appliance down? Give us a call.' }) {
  return (
    <section className="cta"><div className="wrap">
      <div><h2>{title}</h2><p>Describe the problem and we give you a time. {SITE.diagnostic}</p></div>
      <div style={{ textAlign: 'center' }}><a className="phone" href={`tel:${SITE.tel}`}>{SITE.phone}</a></div>
    </div><div className="wrap"><SmsConsent className="sms light" /></div></section>
  );
}

export function SmsConsent({ className = 'sms' }) {
  return (
    <p className={className}>
      By calling or texting {SITE.phone}, you agree to receive calls and SMS messages from {SITE.legalName}. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out or HELP for help. See our <Link href="/privacy-policy/">Privacy Policy</Link> and <Link href="/terms/">Terms of Service</Link>.
    </p>
  );
}

export function Benefits() {
  const items = [
    ['Licensed, insured & EPA-certified', 'Licensed for refrigeration work, EPA-certified to handle refrigerants, and covered by business insurance.'],
    ['16+ years of experience', 'Hands-on repair of everyday appliances and premium built-ins, from refrigerators to ranges.'],
    ['Warranty on every repair', 'From 3 to 12 months on parts and from 3 to 12 months on labor, depending on the appliance brand.'],
    ['Clear price first', 'You get a diagnosis and a quote before any work starts. The $65 diagnostic is applied toward the repair.'],
  ];
  return (
    <section className="s" id="why"><div className="wrap">
      <div className="head"><h2 className="t">Why homeowners choose {SITE.name}</h2></div>
      <div className="grid g4">
        {items.map(([t, d]) => <div className="benefit" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </div></section>
  );
}
