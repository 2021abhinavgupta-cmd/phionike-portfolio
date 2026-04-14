import { useState, useEffect, useRef } from "react";

const serviceCards = [
  { title: 'Data Audits & Accuracy Checks', icon: '📊', desc: 'Deep dive audits to eliminate data gaps and ensure precision across all operations.' },
  { title: 'Implementation & Handholding', icon: '🤝', desc: 'Dedicated onboarding experts guide you through every step of setup.' },
  { title: 'Analytics & Insights', icon: '📈', desc: 'Turn raw numbers into actionable intelligence with expert-led analysis.' },
  { title: 'Personalised Support', icon: '🎯', desc: '24/7 dedicated ops experts assigned specifically to your business.' },
  { title: 'Monthly Expert Consultations', icon: '💬', desc: 'Regular strategy sessions with industry specialists to optimize your performance.' },
  { title: 'Best Practices & SOPs', icon: '📋', desc: 'Proven frameworks and workflows built from 1000+ restaurant implementations.' },
  { title: 'Custom-built Reports', icon: '📄', desc: 'Tailored KPI dashboards designed around your unique business goals.' },
  { title: 'Prevent Revenue Leakage', icon: '🔒', desc: 'Identify and seal every gap where revenue quietly disappears.' },
  { title: 'Recipe & Menu Management', icon: '🍽️', desc: 'Dynamic costing and multi-level recipe control at your fingertips.' },
];

const softwareFeatures = [
  { title: 'Smart Procurement', desc: 'Auto-generate, share & reconcile purchase requirements across all locations', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80' },
  { title: 'Requisitions & Indents', desc: 'Request and transfer materials between locations based on par levels', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80' },
  { title: 'Recipe Management', desc: 'Manage all multi level recipes centrally with dynamic costing', img: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400&q=80' },
  { title: 'Simplified Stock Taking', desc: 'Reduce time spent on stock taking by 80% with accurate counts', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&q=80' },
  { title: 'Purchase Bill Upload', desc: 'Upload purchase bills to auto-extract details and update inventory', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80' },
  { title: 'Production Planning', desc: 'Auto-generate production plans of recipes at Central Kitchen', img: 'https://images.unsplash.com/photo-1590086783191-a0694c7d1e6e?w=400&q=80' },
  { title: 'Wastage Tracking', desc: 'Track and reduce wastage with real-time insights', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80' },
  { title: 'Integrations', desc: 'Connect with Tally, Zoho Books, Pet Pooja, WhatsApp, Shopify & more', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80' },
  { title: 'AI Analytics & Dashboards', desc: 'Leverage AI-driven analytics to streamline inventory and maximise profitability', img: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=400&q=80' },
  { title: 'Voice Enabled Inventory', desc: 'Voice-powered inventory management for seamless stock-taking', img: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=400&q=80' },
];

const categories = [
  { name: 'Fine Dine', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80' },
  { name: 'Cafes', img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80' },
  { name: 'Cloud Kitchens', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' },
  { name: 'Bars & Pubs', img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80' },
  { name: 'Pizzerias', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80' },
  { name: 'Confectionery', img: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&q=80' },
  { name: 'Bakeries', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80' },
  { name: 'QSR & Kiosks', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
];

const brands = ['The Table', 'The Bombay Canteen', 'Americano', 'Hundo Pizza', 'Izumi', 'Bojee Cafe', 'Le15', 'Mizu', 'Sixteen 33'];

const stats = [
  { value: '₹72L', label: 'Revenue' },
  { value: '5%', label: 'COGS' },
  { value: '₹25L', label: 'Saved' },
  { value: '-90%', label: 'Variance' },
];

export default function App() {
  const [roiRevenue, setRoiRevenue] = useState(60);
  const [roiLocations, setRoiLocations] = useState(3);
  const [roiStaff, setRoiStaff] = useState(2);
  const [roiSalary, setRoiSalary] = useState(25000);
  const [savings, setSavings] = useState('5% COGS');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const monthlySavings = ((roiRevenue * 100000 * 0.05) / 12 + roiStaff * roiLocations * roiSalary * 0.3).toFixed(0);
  const annualSavings = (monthlySavings * 12).toFixed(0);

  const formatCrore = (val) => {
    const n = parseInt(val);
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString()}`;
  };

  return (
    <div style={{ fontFamily: "'Geist', 'DM Sans', sans-serif", background: '#f8fafc', color: '#0f172a' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .nav-link { cursor: pointer; transition: color 0.2s; color: #334155; font-weight: 500; }
        .nav-link:hover { color: #1e40af; }
        .btn-primary { background: #1e40af; color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 600; cursor: pointer; font-size: 14px; transition: all 0.2s; letter-spacing: 0.02em; }
        .btn-primary:hover { background: #1d3fa8; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(30,64,175,0.3); }
        .service-card { background: white; border-radius: 20px; padding: 32px; border: 1px solid #e2e8f0; transition: all 0.3s; cursor: pointer; }
        .service-card:hover { transform: translateY(-4px); box-shadow: 0 20px 48px rgba(0,0,0,0.08); border-color: #bfdbfe; }
        .feature-card { background: white; border-radius: 20px; overflow: hidden; border: 1px solid #e2e8f0; transition: all 0.3s; }
        .feature-card:hover { transform: translateY(-4px); box-shadow: 0 20px 48px rgba(0,0,0,0.1); }
        .category-card { border-radius: 20px; overflow: hidden; position: relative; cursor: pointer; transition: transform 0.3s; aspect-ratio: 1; }
        .category-card:hover { transform: scale(1.03); }
        .category-card img { width: 100%; height: 100%; object-fit: cover; }
        .category-card .overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 100%); display: flex; align-items: flex-end; padding: 20px; }
        .stat-pill { background: white; border-radius: 14px; padding: 16px 20px; text-align: center; border: 1px solid #e2e8f0; }
        .brand-pill { background: white; border: 1px solid #e2e8f0; padding: 10px 20px; border-radius: 100px; font-size: 13px; font-weight: 500; color: #475569; white-space: nowrap; }
        .testimonial-stat { display: flex; align-items: baseline; gap: 8px; margin-bottom: 16px; }
        .roi-slider { width: 100%; accent-color: #1e40af; }
        input[type=range] { -webkit-appearance: none; height: 4px; border-radius: 4px; background: #e2e8f0; outline: none; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #1e40af; cursor: pointer; }
        .animate-fade { animation: fadeUp 0.6s ease forwards; opacity: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .ticker { display: flex; gap: 16px; animation: ticker 20s linear infinite; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: scrolled ? 'rgba(255,255,255,0.95)' : 'white', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f1f5f9', padding: '0 48px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.3s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 36, height: 36, background: '#1e3a8a', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 20, height: 20, border: '2.5px solid white', borderRadius: 3 }} />
          </div>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '0.15em', color: '#1e3a8a' }}>BAROMETER</span>
        </div>
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {['Services', 'Pricing', 'Resources', 'FAQs', 'Login'].map(item => (
            <span key={item} className="nav-link" style={{ fontSize: 15 }}>{item}</span>
          ))}
        </div>
        <button className="btn-primary">BOOK A DEMO</button>
      </nav>

      {/* HERO */}
      <section style={{ padding: '80px 48px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', maxWidth: 1400, margin: '0 auto' }}>
        <div className="animate-fade">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#eff6ff', borderRadius: 100, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: 13, color: '#1d4ed8', fontWeight: 500 }}>Trusted by 1,000+ F&B outlets</span>
          </div>
          <h1 style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, color: '#1e3a8a', marginBottom: 20 }}>
            Smarter Inventory and Cost Control for Modern Restaurants
          </h1>
          <p style={{ fontSize: 22, color: '#2563eb', fontWeight: 600, marginBottom: 20 }}>Backed by Real Operational Expertise</p>
          <p style={{ fontSize: 18, color: '#64748b', lineHeight: 1.7, marginBottom: 36, maxWidth: 560 }}>
            AI-powered, service-first restaurant inventory software that helps reduce wastage, improve stock visibility, optimize COGS, and prevent revenue leakage with live dashboards.
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            <button className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>BOOK A DEMO</button>
            <button style={{ background: 'transparent', border: '1.5px solid #cbd5e1', borderRadius: 12, padding: '14px 28px', fontSize: 16, fontWeight: 500, cursor: 'pointer', color: '#334155', transition: 'all 0.2s' }}>View Demo Report →</button>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 28, boxShadow: '0 24px 64px rgba(0,0,0,0.10)', border: '1px solid #e2e8f0', padding: 28, animation: 'fadeUp 0.8s ease 0.2s forwards', opacity: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
            {stats.map((s, i) => (
              <div key={i} className="stat-pill">
                <p style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4, fontWeight: 500 }}>{s.label}</p>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: '#1e3a8a' }}>{s.value}</h3>
              </div>
            ))}
          </div>
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80" alt="Dashboard" style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 18 }} />
          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            {[
              { label: 'COGS Reduction', val: '20%', color: '#dcfce7', textColor: '#166534' },
              { label: 'Variance Cut', val: '90%', color: '#dbeafe', textColor: '#1e40af' },
              { label: 'Hours Saved/mo', val: '100+', color: '#fef9c3', textColor: '#713f12' },
            ].map((b, i) => (
              <div key={i} style={{ flex: 1, background: b.color, borderRadius: 12, padding: '10px 14px', textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: b.textColor, fontWeight: 500, opacity: 0.8 }}>{b.label}</p>
                <p style={{ fontSize: 20, fontWeight: 700, color: b.textColor }}>{b.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND TICKER */}
      <section style={{ background: '#1e3a8a', padding: '18px 0', overflow: 'hidden' }}>
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 14, fontWeight: 500, letterSpacing: '0.05em' }}>TRUSTED BY INDIA'S BEST F&B BRANDS</p>
        <div style={{ overflow: 'hidden', padding: '0 48px' }}>
          <div className="ticker">
            {[...brands, ...brands].map((b, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 100, padding: '8px 20px', color: 'white', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', border: '1px solid rgba(255,255,255,0.15)' }}>{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE SECTION */}
      <section style={{ padding: '100px 48px', maxWidth: 1400, margin: '0 auto' }}>
        <p style={{ color: '#2563eb', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', marginBottom: 12, textTransform: 'uppercase' }}>OUR SERVICE</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 64, alignItems: 'end' }}>
          <h2 style={{ fontSize: 52, fontWeight: 700, color: '#1e3a8a', lineHeight: 1.1 }}>The software company that goes beyond software</h2>
          <div>
            <p style={{ fontSize: 18, color: '#64748b', lineHeight: 1.7, marginBottom: 24 }}>Dedicated ops experts, data audits, KPI reports, implementation, SOPs, and monthly consulting — all included.</p>
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80" alt="Team" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 20 }} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {serviceCards.map((card, i) => (
            <div key={i} className="service-card">
              <div style={{ fontSize: 32, marginBottom: 16 }}>{card.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1e3a8a', marginBottom: 10 }}>{card.title}</h3>
              <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.6 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOFTWARE SECTION */}
      <section style={{ padding: '100px 48px', background: 'white' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <p style={{ color: '#2563eb', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', marginBottom: 12, textTransform: 'uppercase' }}>OUR SOFTWARE</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 56 }}>
            <h2 style={{ fontSize: 52, fontWeight: 700, color: '#1e3a8a', maxWidth: 600, lineHeight: 1.1 }}>Powerful Web & Mobile Inventory Management</h2>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 16, color: '#64748b', maxWidth: 360, lineHeight: 1.6 }}>Get started instantly with zero hardware installation and easy setup.</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 16, justifyContent: 'flex-end' }}>
                <button style={{ background: '#1e3a8a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 500 }}>View Food Demo</button>
                <button style={{ background: 'transparent', border: '1.5px solid #cbd5e1', borderRadius: 10, padding: '10px 20px', cursor: 'pointer', fontSize: 14, fontWeight: 500 }}>View Bar Demo</button>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
            {softwareFeatures.map((feat, i) => (
              <div key={i} className="feature-card">
                <img src={feat.img} alt={feat.title} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                <div style={{ padding: '18px 16px' }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1e3a8a', marginBottom: 8 }}>{feat.title}</h3>
                  <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.5, marginBottom: 12 }}>{feat.desc}</p>
                  <span style={{ fontSize: 13, color: '#2563eb', fontWeight: 500, cursor: 'pointer' }}>Learn More →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAR SECTION */}
      <section style={{ padding: '100px 48px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 52, fontWeight: 700, color: '#1e3a8a', marginBottom: 24, lineHeight: 1.1 }}>Bar Inventory Management</h2>
            <p style={{ fontSize: 18, color: '#64748b', lineHeight: 1.7, marginBottom: 32 }}>Manage liquor stock in real time, control pour costs, identify variance, and simplify stock taking with our dedicated bar module.</p>
            {[{ label: 'Track liquor stock in real time' }, { label: 'Identify and resolve variances instantly' }, { label: 'Control pour costs and prevent losses' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ color: '#1d4ed8', fontSize: 12 }}>✓</span>
                </div>
                <span style={{ fontSize: 16, color: '#334155', fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop" alt="Bar" style={{ width: '100%', height: 480, objectFit: 'cover', borderRadius: 28, boxShadow: '0 32px 80px rgba(0,0,0,0.15)' }} />
            <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderRadius: 16, padding: '16px 20px', display: 'flex', gap: 24, justifyContent: 'space-around' }}>
              {[{ val: '100+', label: 'Man hours saved/mo' }, { val: '20%', label: 'Reduction in COGS' }, { val: '₹25L', label: 'Annual savings' }].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: 22, fontWeight: 700, color: '#1e3a8a' }}>{s.val}</p>
                  <p style={{ fontSize: 12, color: '#64748b' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM CATEGORIES */}
      <section style={{ padding: '100px 48px', background: 'white' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <p style={{ color: '#2563eb', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', marginBottom: 12, textTransform: 'uppercase' }}>OUR PLATFORM</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 48 }}>
            <h2 style={{ fontSize: 52, fontWeight: 700, color: '#1e3a8a', lineHeight: 1.1 }}>The Restaurant Inventory Solution</h2>
            <p style={{ fontSize: 16, color: '#64748b', maxWidth: 420, lineHeight: 1.6 }}>We empower all types of food and beverage businesses with smart, data-driven solutions to streamline operations and reduce costs.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {categories.map((cat, i) => (
              <div key={i} className="category-card">
                <img src={cat.img} alt={cat.name} />
                <div className="overlay">
                  <span style={{ color: 'white', fontSize: 22, fontWeight: 700 }}>{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{ padding: '100px 48px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop" alt="Testimonial" style={{ width: '100%', height: 520, objectFit: 'cover', borderRadius: 28 }} />
            <div style={{ position: 'absolute', top: 24, left: 24, background: 'white', borderRadius: 16, padding: '16px 20px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
              <p style={{ fontSize: 28, fontWeight: 800, color: '#1e3a8a' }}>MEZCALITA</p>
              <p style={{ fontSize: 12, color: '#64748b' }}>Cantina y Tequila Bar</p>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: 48, fontWeight: 700, color: '#1e3a8a', marginBottom: 24, lineHeight: 1.1 }}>Hear from the Barometer community</h2>
            <p style={{ fontSize: 20, color: '#475569', lineHeight: 1.7, marginBottom: 40, fontStyle: 'italic' }}>"Barometer has been invaluable for our cost management and inventory processes. It has significantly streamlined our operations by simplifying purchase management, inventory control, and identifying cost gaps."</p>
            <p style={{ fontWeight: 600, color: '#1e3a8a', marginBottom: 40 }}>Rizwan Amlani, Partner</p>
            <div style={{ borderLeft: '3px solid #bfdbfe', paddingLeft: 24 }}>
              {[{ val: '100+', label: 'man hours saved/month' }, { val: '20%', label: 'reduction in COGS' }, { val: '90%', label: 'reduction in variance' }, { val: '25%', label: 'increase in profit' }].map((s, i) => (
                <div key={i} className="testimonial-stat">
                  <span style={{ fontSize: 36, fontWeight: 800, color: '#1e3a8a' }}>{s.val}</span>
                  <span style={{ fontSize: 16, color: '#64748b' }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROI CALCULATOR */}
      <section style={{ padding: '100px 48px', background: 'white' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ color: '#2563eb', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', textAlign: 'center', marginBottom: 12, textTransform: 'uppercase' }}>ROI CALCULATOR</p>
          <h2 style={{ fontSize: 52, fontWeight: 700, textAlign: 'center', color: '#1e3a8a', marginBottom: 12 }}>How much could you save?</h2>
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: 16, marginBottom: 56 }}>Fill in your numbers. See your personalised savings — including what you're currently paying staff to do manually.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 32 }}>
            {[
              { label: 'Annual Revenue per Location', val: `₹${roiRevenue}L / year`, min: 10, max: 500, value: roiRevenue, setter: setRoiRevenue, unit: 'L' },
              { label: 'Number of Locations', val: `${roiLocations} locations`, min: 1, max: 50, value: roiLocations, setter: setRoiLocations, unit: '' },
              { label: 'Inventory Staff per Location', val: `${roiStaff} staff`, min: 1, max: 8, value: roiStaff, setter: setRoiStaff, unit: '' },
              { label: 'Monthly Salary per Staff', val: `₹${roiSalary.toLocaleString()}`, min: 10000, max: 80000, value: roiSalary, setter: setRoiSalary, unit: '₹', step: 1000 },
            ].map((s, i) => (
              <div key={i} style={{ background: '#f8fafc', borderRadius: 16, padding: '20px 24px', border: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500, letterSpacing: '0.08em', marginBottom: 4, textTransform: 'uppercase' }}>{s.label}</p>
                <p style={{ fontSize: 22, fontWeight: 700, color: '#1e3a8a', marginBottom: 16 }}>{s.val}</p>
                <input type="range" className="roi-slider" min={s.min} max={s.max} step={s.step || 1} value={s.value} onChange={e => s.setter(parseInt(e.target.value))} style={{ width: '100%' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>{s.unit}{s.min}{s.unit === 'L' ? 'L' : ''}</span>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>{s.unit}{s.max}{s.unit === 'L' ? 'L' : ''}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, marginBottom: 32, justifyContent: 'center' }}>
            {[{ label: 'Conservative', sub: '2% COGS reduction' }, { label: 'Average', sub: '5% COGS reduction' }, { label: 'Aggressive', sub: '8% COGS reduction' }].map((opt, i) => (
              <button key={i} onClick={() => setSavings(`${opt.sub.split('%')[0]}% COGS`)} style={{ flex: 1, padding: '14px 20px', borderRadius: 12, border: savings.includes(opt.sub.split('%')[0]) ? 'none' : '1.5px solid #e2e8f0', background: savings.includes(opt.sub.split('%')[0]) ? '#1e40af' : 'white', color: savings.includes(opt.sub.split('%')[0]) ? 'white' : '#475569', cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s' }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{opt.label}</p>
                <p style={{ fontSize: 12, opacity: 0.8 }}>{opt.sub}</p>
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div style={{ background: '#f8fafc', borderRadius: 16, padding: '24px 28px', border: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Monthly Savings per Location</p>
              <p style={{ fontSize: 42, fontWeight: 800, color: '#1e3a8a' }}>{formatCrore(monthlySavings)}</p>
              <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>Food cost + labour savings combined</p>
            </div>
            <div style={{ background: '#f8fafc', borderRadius: 16, padding: '24px 28px', border: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Total Annual Savings</p>
              <p style={{ fontSize: 42, fontWeight: 800, color: '#1e3a8a' }}>{formatCrore(annualSavings)}</p>
              <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>Across all your locations</p>
            </div>
          </div>

          <div style={{ background: '#1e3a8a', borderRadius: 20, padding: '28px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 4 }}>YOUR RETURN ON INVESTMENT</p>
              <p style={{ color: 'white', fontSize: 40, fontWeight: 800 }}>{formatCrore(annualSavings)} Annual Savings</p>
            </div>
            <button style={{ background: 'white', color: '#1e3a8a', border: 'none', padding: '14px 28px', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>Book a Demo →</button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 48px', background: '#1e3a8a', textAlign: 'center' }}>
        <h2 style={{ fontSize: 48, fontWeight: 700, color: 'white', marginBottom: 16 }}>Ready to take control of your costs?</h2>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.75)', marginBottom: 36 }}>Join 1,000+ restaurants already saving with Barometer</p>
        <button style={{ background: 'white', color: '#1e3a8a', border: 'none', padding: '16px 40px', borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>BOOK A DEMO</button>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#172554', padding: '64px 48px 32px', color: 'white' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, background: 'white', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 18, height: 18, border: '2.5px solid #1e3a8a', borderRadius: 3 }} />
                </div>
                <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.15em' }}>BAROMETER</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>Smarter inventory and cost control for modern restaurants. Backed by real operational expertise.</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                {['📷', '💼', '▶️', '𝕏'].map((icon, i) => (
                  <div key={i} style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 14 }}>{icon}</div>
                ))}
              </div>
            </div>
            {[
              { title: 'Platform', items: ['MATS', 'Smart Procurement', 'Purchase Bill Upload', 'Voice Inventory', 'Indents', 'Recipe Management', 'Stock Taking', 'AI Analytics'] },
              { title: 'Resources', items: ['About Us', 'Blog', 'Customer Stories', 'Careers', 'Contact'] },
              { title: 'Login', items: ['MATS', 'Bar'] },
            ].map((col, i) => (
              <div key={i}>
                <p style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>{col.title}</p>
                {col.items.map((item, j) => (
                  <p key={j} style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 10, cursor: 'pointer' }}>{item}</p>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>© 2026 by Barometer Technologies. All rights reserved.</p>
            <div style={{ display: 'flex', gap: 24 }}>
              {['Terms', 'Privacy', 'EULA'].map((item, i) => (
                <span key={i} style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, cursor: 'pointer' }}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
