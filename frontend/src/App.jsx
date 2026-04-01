export default function App() {
  const brands = [
    "Google",
    "Spotify",
    "Adobe",
    "Notion",
    "Airbnb",
    "Razorpay",
    "Swiggy",
    "CRED",
  ];

  const work = [
    {
      title: "Nova Health",
      desc: "Designed an AI-first patient platform that simplified care journeys and improved trust.",
      tags: "UX Strategy • Product Design • Dashboard",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Flow Commerce",
      desc: "Built a frictionless B2B ordering experience focused on conversion and speed.",
      tags: "UI/UX • Design System • SaaS",
      img: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Atlas Analytics",
      desc: "Turned complex operational data into executive-friendly decision dashboards.",
      tags: "Data UX • Dashboard • Visualization",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const blogs = [
    "Designing products users actually trust",
    "How data dashboards improve decisions",
    "Why storytelling matters in SaaS design",
  ];

  return (
    <div className="bg-[#f5f4ef] text-[#111] min-h-screen">
      {/* NAVBAR */}
      <nav className="px-12 py-8 flex justify-between items-center sticky top-0 bg-[#f5f4ef]/90 backdrop-blur-md z-50">
        <h1 className="text-3xl font-bold tracking-widest text-cyan-500">
          PHiONiKE 
        </h1>
        <button className="border border-cyan-400 px-6 py-3 rounded-full text-sm tracking-wide hover:bg-cyan-400 hover:text-white transition">
          LET’S BUILD
        </button>
      </nav>

      {/* HERO */}
      <section className="px-12 pt-20 pb-28 grid md:grid-cols-2 gap-12 items-center min-h-[80vh]">
        <div>
          <h1 className="text-7xl font-bold leading-[1.05]">
            We craft
            <br />
            digital products
            <br />
            <span className="text-pink-500">people remember</span>
          </h1>
        </div>

        <p className="text-2xl text-gray-600 leading-relaxed">
          From bold ideas to polished interfaces, we design products that blend
          business goals, human behavior, and beautiful experiences into one
          seamless journey.
        </p>
      </section>

      {/* BRANDS */}
      <section className="px-12 py-24 border-t border-gray-300">
        <h2 className="text-center text-4xl font-semibold mb-14">
          Brands that trusted our vision
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand, i) => (
            <div
              key={i}
              className="border border-gray-300 rounded-2xl py-10 text-center text-2xl font-semibold text-gray-500 hover:bg-white transition"
            >
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section className="px-12 py-28">
        <h2 className="text-5xl font-bold mb-16">Selected Work</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {work.map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[380px] object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="p-8">
                <h3 className="text-4xl font-bold mb-4">{item.title}</h3>
                <p className="text-xl text-gray-600 mb-4">{item.desc}</p>
                <p className="text-gray-500">{item.tags}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-12 py-28 bg-white">
        <h2 className="text-5xl font-bold mb-16">Our Process</h2>
        <div className="space-y-10 text-2xl text-gray-700">
          <div>01 • Discover the opportunity</div>
          <div>02 • Shape the product direction</div>
          <div>03 • Design elegant user journeys</div>
          <div>04 • Build systems that scale</div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="px-12 py-28">
        <h2 className="text-5xl font-bold mb-12">What clients say</h2>
        <div className="bg-white rounded-3xl p-12 shadow-sm">
          <p className="text-3xl leading-relaxed text-gray-700">
            “The team transformed our fragmented workflows into a product
            experience that customers genuinely loved using.”
          </p>
          <p className="mt-8 text-xl text-gray-500">— Product Lead, Nova</p>
        </div>
      </section>

      {/* BLOGS */}
      <section className="px-12 py-28 bg-white">
        <h2 className="text-5xl font-bold mb-16">Latest Insights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-3xl p-8 hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-semibold mb-4">{blog}</h3>
              <p className="text-gray-500">5 min read</p>
            </div>
          ))}
        </div>
      </section>

      {/* DARK EXPERTISE */}
      <section className="bg-[#111] text-white px-12 py-28">
        <h2 className="text-5xl font-bold mb-16 text-center">
          What we do best
        </h2>

        <div className="space-y-12 text-3xl text-gray-300">
          <div className="border-b border-gray-700 pb-8">
            Product Strategy • UX Research • Experience Mapping
          </div>
          <div className="border-b border-gray-700 pb-8">
            UI Systems • Design Language • Motion Interactions
          </div>
          <div className="border-b border-gray-700 pb-8">
            Frontend Experiences • React Apps • Dashboards
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-12 py-32 text-center">
        <h2 className="text-6xl font-bold mb-8">
          Let’s build something unforgettable
        </h2>
        <p className="text-2xl text-gray-600 mb-10">
          Strategy, design, and systems crafted for ambitious teams.
        </p>
        <button className="bg-black text-white px-10 py-4 rounded-full text-lg hover:scale-105 transition">
          Start a Project
        </button>
      </section>
    </div>
  );
}