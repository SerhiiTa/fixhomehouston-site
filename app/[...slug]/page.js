import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE } from '@/lib/site';
import { allPages, getPage, pageKind, pageH1, bodyWithoutH1, faqItems, posts, brandPages, brandName, areaPages, areaName, casesForArea } from '@/lib/content';
import { SmsConsent, Wave, BookCard, PriceBoard, BrandChips, Areas, Benefits, LocationMap, CtaBand } from '@/components/Sections';
import Services from '@/components/Services';
import LeadForm from '@/components/LeadForm';
import EstimateForm from '@/components/EstimateForm';
import AreaDetails from '@/components/AreaDetails';
import { AREA_DATA } from '@/lib/areas-data';

export const dynamicParams = false;

const toPath = (slug) => '/' + slug.join('/') + '/';

export function generateStaticParams() {
  return allPages.filter((p) => p.path !== '/').map((p) => ({ slug: p.path.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPage(toPath(slug));
  if (!p) return {};
  const ad = AREA_DATA[p.path];
  const description = ad ? ad.meta || `Appliance repair in ${ad.name}, Houston TX (ZIP ${ad.zips.join(', ')}). Refrigerator, washer, dryer, dishwasher, oven and cooktop repair. $65 diagnostic applied to repair. Call ${SITE.phone}.` : p.description;
  const meta = {
    title: p.seoTitle,
    description: description || undefined,
    alternates: { canonical: p.path },
    openGraph: { title: p.seoTitle, description: description || undefined, url: p.path, type: p.type === 'post' ? 'article' : 'website', ...(p.thumb ? { images: [p.thumb] } : {}) },
  };
  return meta;
}

const Crumbs = ({ p }) => (
  <p className="crumbs">
    <Link href="/">Home</Link> /{' '}
    {p.type === 'post' ? <><Link href="/appliance-issues-and-fixes/">Guides</Link> / </> : null}
    {pageKind(p) === 'brand' ? <><Link href="/brands-we-service-repair/">Brands</Link> / </> : null}
    {pageKind(p) === 'area' ? <><Link href="/#areas">Service areas</Link> / </> : null}
    {pageH1(p)}
  </p>
);

function JsonLd({ p }) {
  const blocks = [];
  const ad = AREA_DATA[p.path];
  const faq = ad ? ad.faq.map(([q, a]) => ({ q, a })) : faqItems(p.body);
  if (ad) blocks.push({ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Appliance repair', name: `Appliance repair in ${ad.name}, Houston TX`, url: SITE.url + p.path, provider: { '@type': 'LocalBusiness', name: SITE.name, telephone: SITE.phone, url: SITE.url }, areaServed: [{ '@type': 'Place', name: `${ad.name}, Houston, TX` }, ...ad.zips.map((z) => ({ '@type': 'Place', name: `ZIP ${z}, TX` }))] });
  if (p.slug === 'free-estimate') blocks.push({ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Free online appliance repair estimate', name: 'Free online appliance repair estimate', url: SITE.url + p.path, description: 'Free price range for an appliance repair, prepared online from the customer details and photos. No home visit. Answer within 24 hours on business days.', provider: { '@type': 'LocalBusiness', name: SITE.name, telephone: SITE.phone, url: SITE.url }, areaServed: [{ '@type': 'City', name: 'Houston, TX' }, { '@type': 'City', name: 'Katy, TX' }], availableChannel: { '@type': 'ServiceChannel', serviceUrl: SITE.url + p.path, name: 'Online form' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: SITE.url + p.path } });
  if (faq.length) blocks.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  if (p.type === 'post') blocks.push({ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, datePublished: p.date, dateModified: p.modified, image: p.thumb ? SITE.url + p.thumb : undefined, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name }, mainEntityOfPage: SITE.url + p.path });
  return blocks.map((b, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(b) }} />);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = getPage(toPath(slug));
  if (!p) notFound();
  const kind = pageKind(p);
  const body = bodyWithoutH1(p.body);
  const isContacts = p.slug === 'contacts' || p.slug === 'coupon';
  const isEstimate = p.slug === 'free-estimate';
  const isGuides = p.slug === 'appliance-issues-and-fixes';
  const isBrands = p.slug === 'brands-we-service-repair';
  const isService = ['fridge-repair', 'washer-repair', 'dryer-repair', 'dishwasher-repair', 'oven-repair', 'cooktop-repair', 'range-stove-repair', 'ice-maker-repair'].includes(p.slug);

  return (
    <>
      <JsonLd p={p} />
      <section className="hero small">
        <div className="wrap">
          <div style={{ flex: '1 1 520px', minWidth: 0 }}>
            <Crumbs p={p} />
            <h1>{pageH1(p)}</h1>
            {isEstimate ? (
              <>
                <p className="lead">Send the model label photo and symptoms. We text you a price range within 24 hours. Online only, no phone estimates, no home visits.</p>
                <div className="cta-row"><a className="btn red" href="#estimate-form">Get my free estimate</a></div>
                <p className="fine">Need a technician instead? <Link href="/contacts/#request">Schedule a repair</Link>. {SITE.diagnostic}</p>
              </>
            ) : p.type === 'post' ? <p className="fine">Updated {p.modified}</p> : (
              <>
                <p className="lead">{kind === 'area' ? `Same-day appliance repair for homeowners in ${areaName(p)}.` : 'Same-day appliance repair in Houston and Katy, Texas.'}</p>
                <div className="cta-row">
                  {isContacts ? <a className="btn red" href="#request">Schedule a Repair</a> : <Link className="btn red" href="/contacts/#request">Schedule a Repair</Link>}
                  <a className="btn ghost" href={`tel:${SITE.tel}`}>Call {SITE.phone}</a>
                </div>
                <p className="fine">{SITE.diagnostic}</p>
                <SmsConsent className="sms light" />
              </>
            )}
          </div>
        </div>
        <Wave />
      </section>

      <div className="narrow content">
        {isContacts ? (
          <div className="contact-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: 36 }}>
            <div style={{ flex: '1 1 340px', minWidth: 0 }}>
              <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />
              <h2 style={{ fontSize: 28, margin: '8px 0 10px' }}>Call or visit</h2>
              <p><a href={`tel:${SITE.tel}`} style={{ fontSize: 26, fontFamily: 'Zilla Slab,serif', fontWeight: 700 }}>{SITE.phone}</a></p>
              <p>{SITE.street}<br />{SITE.city}, {SITE.region} {SITE.zip}<br />{SITE.hours}</p>
              <p className="meta">{SITE.diagnostic}</p>
              <SmsConsent />
            </div>
            <div id="request" className="card-book" style={{ flex: '1 1 340px' }}>{p.slug === 'coupon' ? <div className="coupon-applied"><span>✓ Coupon applied</span><b>$25 OFF</b></div> : null}<h2>Request a repair</h2><p>Tell us what is wrong and we call you back.</p><LeadForm /><p className="meta">Not ready for a visit? <Link href="/free-estimate/">Get a free online estimate</Link> (online only, no home visit).</p></div>
          </div>
        ) : (
          <>
            {p.type === 'post' && p.thumb ? <img src={p.thumb} alt="" style={{ width: '100%', borderRadius: 18, marginBottom: 24 }} /> : null}
            {isEstimate ? <EstimateForm /> : null}
            <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />
            {kind === 'area' ? <AreaDetails path={p.path} /> : null}
            {kind === 'area' && casesForArea(p.path).length ? (
              <section className="cases">
                <h2>Recent repairs in {areaName(p)}</h2>
                <div className="post-grid">
                  {casesForArea(p.path).map((x) => (
                    <Link className="post-card" key={x.path} href={x.path}>
                      {x.thumb ? <img src={x.thumb} alt="" loading="lazy" /> : null}
                      <span>{x.title}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        )}
      </div>

      {isGuides ? (
        <div className="wrap content"><div className="post-grid">
          {posts.map((x) => (
            <Link className="post-card" key={x.path} href={x.path}>
              {x.thumb ? <img src={x.thumb} alt="" loading="lazy" /> : null}
              <span>{x.title}</span>
            </Link>
          ))}
        </div></div>
      ) : null}

      {isBrands ? <BrandChips title="Choose your brand" /> : null}
      {kind === 'area' ? <Services title={`Appliances we repair in ${areaName(p)}`} /> : null}
      {(kind === 'area' || kind === 'brand' || isService) ? <Benefits /> : null}
      {(kind === 'area' || kind === 'brand' || isService) ? <PriceBoard /> : null}
      {(kind === 'area' || isService) ? <BrandChips /> : null}
      {p.type === 'post' ? <Services title="Need it fixed?" sub="Choose your appliance and we will give you a quote before any work starts." /> : null}
      {!isContacts ? <Areas /> : <LocationMap />}
      <CtaBand />
    </>
  );
}
