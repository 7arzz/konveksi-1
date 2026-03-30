import { useState } from "react";

// ─── Tailwind config is loaded via CDN in index.html; we use inline style for custom colors ───
// All custom colors from the design system are mapped as CSS variables below

const COLORS = {
  primary: "#af101a",
  primaryContainer: "#d32f2f",
  onPrimary: "#ffffff",
  primaryFixed: "#ffdad6",
  onPrimaryFixed: "#410003",
  onPrimaryFixedVariant: "#930010",
  surface: "#f9f9f9",
  surfaceContainerLowest: "#ffffff",
  surfaceContainerLow: "#f3f3f3",
  surfaceContainer: "#eeeeee",
  surfaceContainerHigh: "#e8e8e8",
  surfaceContainerHighest: "#e2e2e2",
  onSurface: "#1a1c1c",
  onSurfaceVariant: "#5b403d",
  outlineVariant: "#e4beba",
  outline: "#8f6f6c",
  error: "#ba1a1a",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Plus Jakarta Sans', sans-serif; background: #f9f9f9; color: #1a1c1c; }

  .material-symbols-outlined {
    font-family: 'Material Symbols Outlined';
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    vertical-align: middle;
  }

  .hero-gradient { background: linear-gradient(135deg, #af101a 0%, #d32f2f 100%); }

  /* Scrollbar hide */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

  /* Animations */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  .animate-fade-in-up { animation: fadeInUp 0.6s ease forwards; }
  .pulse { animation: pulse 2s ease-in-out infinite; }

  /* Sidebar transition */
  .sidebar-hidden { transform: translateX(-100%); }
  .sidebar-visible { transform: translateX(0); }
  .sidebar-transition { transition: transform 0.3s ease-in-out; }
`;

// ─── Icon Component ───────────────────────────────────────────────────────────
const Icon = ({
  name,
  size = 24,
  fill = false,
  className = "",
  style = {},
}) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={{
      fontSize: size,
      fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' ${size}`,
      ...style,
    }}
  >
    {name}
  </span>
);

// ─── Shared Components ────────────────────────────────────────────────────────
const TopNav = ({ onNavigate, currentPage }) => (
  <nav
    style={{
      background: "rgba(255,255,255,0.85)",
      backdropFilter: "blur(12px)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      boxShadow: "0 20px 40px rgba(26,28,28,0.04)",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: 1400,
        margin: "0 auto",
        padding: "16px 32px",
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 900,
          fontFamily: "Manrope",
          letterSpacing: "-0.05em",
          cursor: "pointer",
        }}
        onClick={() => onNavigate("landing")}
      >
        Atelier Konveksi
      </div>
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {[
          ["catalog", "Catalog"],
          ["landing", "Process"],
          ["catalog", "Materials"],
          ["landing", "Showcase"],
        ].map(([page, label]) => (
          <span
            key={label}
            onClick={() => onNavigate(page)}
            style={{
              color: currentPage === page ? COLORS.primary : "#71717a",
              fontWeight: 700,
              fontFamily: "Manrope",
              cursor: "pointer",
              borderBottom:
                currentPage === page && label === "Catalog"
                  ? `2px solid ${COLORS.primary}`
                  : "none",
              paddingBottom: 2,
              fontSize: 14,
              transition: "color 0.2s",
            }}
          >
            {label}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <button
          onClick={() => onNavigate("order")}
          className="hero-gradient"
          style={{
            color: "#fff",
            border: "none",
            padding: "10px 24px",
            borderRadius: 12,
            fontWeight: 700,
            fontFamily: "Manrope",
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          Order Now
        </button>
      </div>
    </div>
  </nav>
);

const Footer = () => (
  <footer
    style={{
      background: "#fafafa",
      padding: "48px 32px",
      borderTop: "1px solid #e5e5e5",
    }}
  >
    <div
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 40,
      }}
    >
      <div>
        <div
          style={{
            fontWeight: 900,
            fontFamily: "Manrope",
            fontSize: 18,
            marginBottom: 12,
          }}
        >
          Atelier Konveksi
        </div>
        <p style={{ fontSize: 13, color: "#71717a", lineHeight: 1.6 }}>
          Precision tailoring and industrial efficiency combined for your
          textile visions.
        </p>
        <p style={{ fontSize: 12, color: "#a1a1aa", marginTop: 16 }}>
          © 2024 Modern Atelier Konveksi.
        </p>
      </div>
      {[
        {
          title: "Resources",
          links: ["Fabric Guide", "Wholesale", "Sustainability"],
        },
        { title: "Legal", links: ["Privacy Policy", "Terms of Service"] },
        { title: "Contact", links: ["Jl. Industri No. 42, Jakarta South"] },
      ].map(({ title, links }) => (
        <div key={title}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#a1a1aa",
              marginBottom: 20,
            }}
          >
            {title}
          </div>
          {links.map((l) => (
            <div
              key={l}
              style={{
                fontSize: 13,
                color: "#71717a",
                marginBottom: 12,
                cursor: "pointer",
              }}
            >
              {l}
            </div>
          ))}
        </div>
      ))}
    </div>
  </footer>
);

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const LandingPage = ({ onNavigate }) => {
  const features = [
    {
      icon: "architecture",
      title: "1. Design",
      desc: "Collaborate with our designers to finalize patterns, silhouettes, and technical specifications for your collection.",
    },
    {
      icon: "texture",
      title: "2. Fabric",
      desc: "Select from our curated library of premium textiles, ethically sourced from the world's finest mills.",
    },
    {
      icon: "straighten",
      title: "3. Stitch",
      desc: "Our master tailors execute every piece with precision, followed by a rigorous 15-point quality control check.",
    },
  ];
  const products = [
    {
      label: "Bespoke",
      name: "Executive Wool Blazer",
      sub: "Signature Fit • Italian Wool",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8KNzr1N4u4fO5JtwA_JT-12iLqf1aCWQn_Flbz7uGQF_UyDmVrkEj3jCRf5Ezj__YYu9DCMCZlR5GRFH2Fk1-FqfJMBPV1Fw9rdrS5kh8R-TOv9Z5npevYfwXu46OVwZfBEXWFq6wVJvJWcAU26ZI2X12Y8IDGBIhefHKcA_jIz2QF3aGHKzg_dSI3pb1rk5IYtt5DoHP4grbfv9U3oXa4HjP6lTKgFWrFTioZRv_ZdQeq7mC-tu3QndGSs9Hv6Q1VcXHUB0GXaY",
    },
    {
      label: "Essentials",
      name: "Artisan Oxford Shirt",
      sub: "Pima Cotton • Reinforced Stitching",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPADsnAx2zwm_FAcb00Ajxf3aml3Vc7iT2pkx8rJhRnoVKJ_gXbHE-7_pcaE4Y3vLmuE3WzDd445pWiSs05LtM_78XyIVwf_Rt-cnp1zjPU_oHKplz2HaXB4j99XlNqB7jCQzi0Nb0LFx3cV4GA8OOzYlTI5UZp1_o-bBjB_xSsmEKuRyrEBK6jjJqt-wpII7zKes8IuEPzUeOghwiK9Jgipfk4VGCm_0oOYyKU1pydWSFIe7uu0hWHkLRPwpoDklDvBdN4ANmnVI",
    },
    {
      label: "Seasonal",
      name: "Camel Trench Coat",
      sub: "Sustainable Cashmere • Satin Lining",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_8v-JvD5VuHjouxsYrTALZ-wG5GiEkFKH7sWs0gpDrXN9yLXKPXLWMQykSgvl4CgN5QbNr73MZyHoILyvcfZ0DJMDr-qt5bYFSsJkdbrAJzAkJC1L-uSPbiVf4R-FoWOufTRpVKYj-RbaWhZGPWtSLhro3q80la6NOrQ8Uo8_rsMlnG6p1C29A-dIVuPRpQ-dlmtwm7e3LdiGaKiSXOXOfxB0mNOqMilxTbMxujI8qGRxlhN3B0Xcp_Two-kOQR4nGQaD6RULUPE",
    },
    {
      label: "Modern",
      name: "Heavyweight Studio Hoodie",
      sub: "French Terry • Custom Dye",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNNiLx8ZXiKcBLS9QvHTZBXvejWWMFOXMAJDsbsbI522FAjY1ZoDaWSJvhh-ATdGUqPTQKIlH5KUuW-MtCmuMP3oUoNM5K3IYLj4DybIFxkuR5iAUGw9R7ARmhjwqN3jTP_-SSs51_aTRrqkVMOIB2wpvBYf_R8B2byGBgG1KhOgmmkqfTu1dFFGhJDPxV-9h1wS5IIc_3Mj-iLhh7IbTCdj0VRkbV9EnD1KjistrWliCr4eUgj9Hs11zFJjPSOBxot4mo4cGTmmU",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          background: "#fff",
          minHeight: "88vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "48px 32px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
            width: "100%",
          }}
        >
          <div className="animate-fade-in-up">
            <span
              style={{
                display: "inline-block",
                padding: "6px 16px",
                background: COLORS.primaryFixed,
                color: COLORS.onPrimaryFixedVariant,
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Premium Tailoring Services
            </span>
            <h1
              style={{
                fontSize: 72,
                fontWeight: 800,
                fontFamily: "Manrope",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                marginBottom: 24,
              }}
            >
              Custom Clothing{" "}
              <span style={{ color: COLORS.primary }}>Made Simple</span>
            </h1>
            <p
              style={{
                fontSize: 18,
                color: COLORS.onSurfaceVariant,
                maxWidth: 480,
                lineHeight: 1.7,
                marginBottom: 40,
              }}
            >
              From high-resolution prototypes to full-scale production. We blend
              artisanal precision with modern efficiency.
            </p>
            <div style={{ display: "flex", gap: 16 }}>
              <button
                onClick={() => onNavigate("order")}
                className="hero-gradient"
                style={{
                  color: "#fff",
                  border: "none",
                  padding: "18px 40px",
                  borderRadius: 16,
                  fontWeight: 700,
                  fontFamily: "Manrope",
                  fontSize: 16,
                  cursor: "pointer",
                  boxShadow: "0 8px 24px rgba(175,16,26,0.3)",
                }}
              >
                Order Now
              </button>
              <button
                onClick={() => onNavigate("catalog")}
                style={{
                  background: "transparent",
                  border: "2px solid #e4beba",
                  color: COLORS.onSurface,
                  padding: "18px 40px",
                  borderRadius: 16,
                  fontWeight: 700,
                  fontFamily: "Manrope",
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                View Catalog
              </button>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 40px 80px rgba(0,0,0,0.15)",
                aspectRatio: "4/5",
                maxWidth: 400,
                marginLeft: "auto",
              }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCksC7da_-EiN4v4oGQM-bEE1n0ovmem0dNrPHr-qPlf5fEaG8iO1RceI5Le8xH3bh6sTRfSpS5oC2jPt7oy98d6mgRpohk_uuakdc79R88hliGLDVv2mwhNGT4Z-TB4I645AcCd_ymIp0aEf_a0oneJM3b4LVl1aeSs6gVsJdPoMrWvj2hBHXPRa1n95w8gGU5UEn0h5A2YmReotCLvrbm9sgNaf0nnCap4m2i0sd049VEvMf6stbnAesfJ12DvG6nVi2oXoqIVOI"
                alt="Tailoring"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -16,
                left: -16,
                background: "#fff",
                padding: 20,
                borderRadius: 16,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: COLORS.primaryFixed,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon
                    name="verified"
                    fill
                    size={22}
                    style={{ color: COLORS.primary }}
                  />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    100% Quality
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.onSurfaceVariant }}>
                    Cotton & Silk Blend
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        style={{ background: COLORS.surfaceContainerLow, padding: "80px 32px" }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "Manrope",
              fontSize: 40,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: 12,
            }}
          >
            Crafting Your Vision
          </h2>
          <p
            style={{
              color: COLORS.onSurfaceVariant,
              marginBottom: 48,
              maxWidth: 480,
            }}
          >
            Our streamlined workflow ensures every stitch meets the highest
            standards of excellence.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {features.map((f) => (
              <div
                key={f.title}
                style={{
                  background: "#fff",
                  padding: 40,
                  borderRadius: 20,
                  transition: "box-shadow 0.3s, transform 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(0,0,0,0.08)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    background: COLORS.primaryFixed,
                    borderRadius: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                  }}
                >
                  <Icon
                    name={f.icon}
                    size={28}
                    style={{ color: COLORS.primary }}
                  />
                </div>
                <h3
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 20,
                    marginBottom: 12,
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    color: COLORS.onSurfaceVariant,
                    lineHeight: 1.7,
                    fontSize: 14,
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section style={{ background: COLORS.surface, padding: "80px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 48,
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "Manrope",
                  fontSize: 40,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  marginBottom: 8,
                }}
              >
                The Atelier Showcase
              </h2>
              <p style={{ color: COLORS.onSurfaceVariant }}>
                Explore our latest premium garment constructions.
              </p>
            </div>
            <span
              onClick={() => onNavigate("catalog")}
              style={{
                color: COLORS.primary,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              Browse Full Catalog{" "}
              <Icon
                name="arrow_forward"
                size={18}
                style={{ color: COLORS.primary }}
              />
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
          >
            {products.map((p) => (
              <div
                key={p.name}
                style={{ cursor: "pointer" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.querySelector("img").style.transform =
                    "scale(1.08)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.querySelector("img").style.transform =
                    "scale(1)")
                }
                onClick={() => onNavigate("product")}
              >
                <div
                  style={{
                    borderRadius: 20,
                    overflow: "hidden",
                    aspectRatio: "3/4",
                    background: COLORS.surfaceContainerLow,
                    marginBottom: 16,
                    position: "relative",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      background: "rgba(255,255,255,0.9)",
                      backdropFilter: "blur(8px)",
                      padding: "4px 12px",
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    {p.label}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 16,
                    marginBottom: 4,
                  }}
                >
                  {p.name}
                </div>
                <div style={{ fontSize: 13, color: COLORS.onSurfaceVariant }}>
                  {p.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 32px" }}>
        <div
          className="hero-gradient"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            borderRadius: 28,
            padding: "80px 48px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -80,
              right: -80,
              width: 240,
              height: 240,
              background: "rgba(255,255,255,0.05)",
              borderRadius: "50%",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            <h2
              style={{
                fontFamily: "Manrope",
                fontSize: 44,
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-0.03em",
                marginBottom: 20,
                lineHeight: 1.1,
              }}
            >
              Ready to Create Your Brand's Next Collection?
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: 16,
                marginBottom: 40,
              }}
            >
              Join over 500+ labels who trust Atelier Konveksi for their
              manufacturing needs.
            </p>
            <button
              onClick={() => onNavigate("order")}
              style={{
                background: "#fff",
                color: COLORS.primary,
                border: "none",
                padding: "18px 40px",
                borderRadius: 16,
                fontWeight: 900,
                fontFamily: "Manrope",
                fontSize: 16,
                cursor: "pointer",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              }}
            >
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── CATALOG PAGE ─────────────────────────────────────────────────────────────
const CatalogPage = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState("All Collections");
  const filters = [
    "All Collections",
    "Corporate Wear",
    "High-End Outerwear",
    "Bespoke Uniforms",
    "Sustainable Linens",
  ];
  const products = [
    {
      badge: "Bestseller",
      badgeBg: "#fff",
      category: "Essential Layer",
      name: "The Signature Oxford",
      min: "24 Units",
      price: "$42.50",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNut2b7t2vgesxTlu8lDNIAl4e3Ct3xfn62We1PlooUcg6r61XFtMkF3s8YspXVlFzK71ZJcM6O9tCeqB7r2V-nNag6hHe0KTkNIp15x8KwAHF279nZaWIQVo6hiqu0fr3TNv6OX4-P7DJVEBNFVb6xxUbMziiOa9sPBaX67QUax9jdQly6eb3pymMYyr9K26gJ6LDQKgfVFU34EoVKjVX_3IFsAmwGgB7Xt77RsH0u0dTyhSMmVEYvF_6zkcxx-hiSsE8wpslb9E",
    },
    {
      badge: null,
      category: "Corporate Outerwear",
      name: "Executive Wool Blazer",
      min: "12 Units",
      price: "$185.00",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUE8iOTK-KXwx_u3onlH1oMAtUBOpPllFLmxfof-_YAzQxNWPodiyx-mTOZO6MyIBkQP34R9L1wora9pvFVD3qZgbVVUjU9ISI9I8CzUolwP5s1Xgav5JyCkpwMLdiGTBiR214584LajwLhTY4bjK7edkHTXZaxJB7YPYwV4GsNIzy5mvdo7J5p20u-DuKebPL1SVGFB5k27cWSqTo2BWNlp23zp8F3_cn2C4F_78zntS0vj1-YxEhCGlLY5zyBwLc-4MEnb2YE9U",
    },
    {
      badge: "Eco-Conscious",
      badgeBg: COLORS.primary,
      badgeColor: "#fff",
      category: "Sustainable Basics",
      name: "Organic Heavyweight Tee",
      min: "50 Units",
      price: "$18.20",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuClHLT1tW_61XxKT0_vAOtbTX3I7fvRxVkOxfWJmvNyuAMd415iPHkSOt0672OOoBPdCOXcD_FhfklRdmbtGeRAhHh3VaKUbHA8Inx56GK38CYLsS3kp4xXQqPE2uqCpBnTpvZFDQExkUDnmuAcYwov5A4hq4uVuO5VZmEzvPRyLGQEjJ1prNvL19Ck4fu0mRKRHT2ubDfAStb2h94aL0799HO8to-uiqfB8ySqn0aw7D6as36P_Wal612OvZYAOgEvWfXIXRtMYdQ",
    },
    {
      badge: null,
      category: "Active Tech",
      name: "Vanguard Field Jacket",
      min: "24 Units",
      price: "$95.00",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLum0jv1IpcdqV0FdCGVa_kTUIQZcVK_AiK-Z1EYMabyvHahGOyQY7H5Ovdrw5fOGJfOEqOvcZ6JSsmw39GZaNGioXgCU43EUCX27uA_gVUHIrLiinHpBJK1gafo164pp3CXAZh_h0GGkSM8X_DkouSR047ujCDZ6o3xQLH0k0_hsmJQCff_gawlwIE9mU_W9YqMbqQt5outxyTEw8gXsDXeDpv7dwlqvZv6NSAu2W2sHgvr0YNmenKTF090SpHKo-CBzkjgRp4zs",
    },
    {
      badge: null,
      category: "Modern Tailoring",
      name: "Precision Chino Trouser",
      min: "30 Units",
      price: "$54.00",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANBeTnh0QB7cwXH4zZgWSUcO3CxcJtg9u-kTDM-BuzkhdJL-6RLNhv_saaEFOPehN424l4QEelZ0hioDFLtj_-u0gOfh7bwYM76HT540c9wdoKJM96UYEt9GzYFASulEiZXias3ouKsWOjdelePs7ioJRrxay9nPU-2K8C3o7IMpgS9lIZGFS-iLCzU_Vd1hIGxV5ExahIg115wnjADlyIQZ0nY0mQQ-9cgtH5XaApi66Ar1RPgIYXyumJ_KPkafFlw6wuqXLf-tc",
    },
    {
      badge: "New Arrival",
      badgeBg: "#18181b",
      badgeColor: "#fff",
      category: "Industrial Heritage",
      name: "Selvedge Denim Uniform",
      min: "20 Units",
      price: "$112.00",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAm6UOPrK1qa1w85Cjm6yW6IMNteNB2hh5MyilQf4DyGKVse8dVup2RafCmrTfp9ktGwZa4-KzIZ7iORIJrthmA9-gUNCKoZcrbjgjXsepp0zmp17hRVa2m8-FmJ8QC766qkGZwIbDVh6oghUsl8JLrIs4SZ-T7iB1g34Ulxnxvp4pl2E8DRstXJvbRt0CndC8OkPCwRRPW4oP3-lcvSr5Ier28mIag2upCObkqc4Oqg2zzWcarFWcLrUAs6MOcpNy2KBw2qI3Nzts",
    },
  ];

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "48px 32px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 32,
            marginBottom: 32,
          }}
        >
          <div>
            <div
              style={{
                color: COLORS.primary,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontSize: 11,
                marginBottom: 12,
              }}
            >
              Premium Collections
            </div>
            <h1
              style={{
                fontFamily: "Manrope",
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
              }}
            >
              Precision in{" "}
              <span style={{ color: COLORS.primary }}>Every Stitch.</span>
            </h1>
          </div>
          <div style={{ position: "relative", width: 320, flexShrink: 0 }}>
            <Icon
              name="search"
              size={20}
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: COLORS.onSurfaceVariant,
              }}
            />
            <input
              placeholder="Search our archives..."
              style={{
                width: "100%",
                background: COLORS.surfaceContainerHigh,
                border: "none",
                borderRadius: 16,
                padding: "14px 16px 14px 44px",
                fontSize: 14,
                outline: "none",
              }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 40,
            overflowX: "auto",
            paddingBottom: 8,
          }}
          className="no-scrollbar"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontWeight: 600,
                fontSize: 13,
                background:
                  activeFilter === f
                    ? COLORS.onSurface
                    : COLORS.surfaceContainerLow,
                color: activeFilter === f ? "#fff" : COLORS.onSurfaceVariant,
                transition: "all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Layout */}
        <div style={{ display: "flex", gap: 48 }}>
          {/* Sidebar */}
          <aside style={{ width: 220, flexShrink: 0 }}>
            <h3
              style={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 18,
                marginBottom: 24,
              }}
            >
              Refine Selection
            </h3>
            {[
              {
                title: "Material Grade",
                items: [
                  "Italian Silk Blend",
                  "Premium Egyptian Cotton",
                  "Recycled Polyester",
                ],
                type: "checkbox",
              },
              {
                title: "Production Time",
                items: ["Express (7 Days)", "Standard (14-21 Days)"],
                type: "radio",
              },
            ].map((group) => (
              <div key={group.title} style={{ marginBottom: 32 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#a1a1aa",
                    marginBottom: 16,
                  }}
                >
                  {group.title}
                </div>
                {group.items.map((item, i) => (
                  <label
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 12,
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type={group.type}
                      defaultChecked={i === 1}
                      name={group.title}
                      style={{ accentColor: COLORS.primary }}
                    />
                    <span
                      style={{ fontSize: 13, color: COLORS.onSurfaceVariant }}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            ))}
            <div
              style={{
                background: COLORS.surfaceContainerLow,
                padding: 20,
                borderRadius: 16,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: COLORS.primary,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}
              >
                Exclusive Offer
              </div>
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 8,
                }}
              >
                Bulk Orders over 500 units.
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: COLORS.onSurfaceVariant,
                  lineHeight: 1.6,
                  marginBottom: 16,
                }}
              >
                Unlock dedicated account management and custom pattern making.
              </p>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  borderBottom: `2px solid ${COLORS.primary}`,
                  cursor: "pointer",
                }}
              >
                Contact Wholesale
              </span>
            </div>
          </aside>

          {/* Product Grid */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
              }}
            >
              {products.map((p) => (
                <div
                  key={p.name}
                  style={{
                    background: "#fff",
                    borderRadius: 20,
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                    cursor: "pointer",
                    transition: "transform 0.3s, border 0.3s",
                    border: "1px solid transparent",
                  }}
                  onClick={() => onNavigate("product")}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.border = `1px solid ${COLORS.primaryFixed}`;
                    e.currentTarget.querySelector("img").style.transform =
                      "scale(1.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.border = "1px solid transparent";
                    e.currentTarget.querySelector("img").style.transform =
                      "scale(1)";
                  }}
                >
                  <div
                    style={{
                      aspectRatio: "4/5",
                      overflow: "hidden",
                      position: "relative",
                      background: COLORS.surfaceContainerLow,
                    }}
                  >
                    <img
                      src={p.img}
                      alt={p.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                    />
                    {p.badge && (
                      <div
                        style={{
                          position: "absolute",
                          top: 12,
                          left: 12,
                          background: p.badgeBg || "rgba(255,255,255,0.9)",
                          color: p.badgeColor || COLORS.onSurface,
                          padding: "4px 10px",
                          borderRadius: 999,
                          fontSize: 9,
                          fontWeight: 800,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                        }}
                      >
                        {p.badge}
                      </div>
                    )}
                  </div>
                  <div style={{ padding: "16px 20px" }}>
                    <div
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: COLORS.onSurfaceVariant,
                        opacity: 0.6,
                        marginBottom: 4,
                      }}
                    >
                      {p.category}
                    </div>
                    <div
                      style={{
                        fontFamily: "Manrope",
                        fontWeight: 700,
                        fontSize: 16,
                        marginBottom: 8,
                      }}
                    >
                      {p.name}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: 12,
                            color: COLORS.onSurfaceVariant,
                          }}
                        >
                          Min. {p.min}
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 16 }}>
                          {p.price}{" "}
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: 11,
                              color: COLORS.onSurfaceVariant,
                            }}
                          >
                            /unit
                          </span>
                        </div>
                      </div>
                      <button
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 10,
                          background: COLORS.surfaceContainerHigh,
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon name="add" size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 8,
                marginTop: 48,
              }}
            >
              {[
                "chevron_left",
                "1",
                "2",
                "3",
                "...",
                "12",
                "chevron_right",
              ].map((item, i) => (
                <button
                  key={i}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    border: `1px solid ${item === "1" ? "transparent" : COLORS.outlineVariant}`,
                    background: item === "1" ? COLORS.primary : "transparent",
                    color: item === "1" ? "#fff" : COLORS.onSurfaceVariant,
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 13,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.includes("chevron") ? (
                    <Icon name={item} size={20} />
                  ) : (
                    item
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
const ProductPage = ({ onNavigate }) => {
  const [selectedMaterial, setSelectedMaterial] = useState("egyptian");
  const thumbs = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBhs6erNfbA1k48T_BxLbwjwS2eSuptClqfAu-apuBwpk3e7wI3TK8laNgDid-BvPd2fX-mKEU5uWWMbu-ujwA9vet7ky0VAfocXbJ3Bx38WtqFmdoomKtIIlDE9awISX35rM6T0pF3GkDZlK_omGb-_h83WE7A7EyCaynIsb6UtAxHE7Sr2obgsCVYcEAcNU1JOx1O8m8RIZtM1_6XrmJpqYzzZpMu1zWx2Te3RTfvaDQi2rLopHX63tYH5ses8bKaEqxpG95VFmA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBw6IbIhNBJQ1KW9GNFl7Dyj9J0zMgF9K84Q_M6NZBErdwS2V6nmME3Fhvk-V2NUrEilOCQ8v9Cc7IfvPCvVtqNtHnLwvJrprSfqyVAQC5Yibr-1XE3tUiSpA_CytIxKf47usTva-k-lSUascO6SrFy9NbqFmp9VIpLsqbQ-BXyMpZXQ_2wGvy4_9wa7jK5YRwe4S1VfQlKDxaV2dQWABgKn0CSFwG7cgsbrTpRgBnHJe6VQXRGotgF4Pv0d5bK75K_H0CS_uN4NH4",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCZjbQ9Zimwjd_H83xEHA-Zd8u-N-4NIx3Y7j2dZNTrsVoFsrzPljB3JkzDb0kMzN3qEfSnw5APAGKLTBLyDojo0LdtDpyPpxNtvgGA0XCmOMf5PX_3lENG7UYnRJQZMX9wCjffY44AfzZP_BM-h9HI5Sy1tmCWJxi-Go4xUkNWdXRAFXkb3EqSi-M4QAIkv4RN6h8NjHAzsTFSbikZXk0QPMqRkYsaLo71Qj9YTEJ4mplo-uiM5N-X7f3bUHWqQkDw-MqDbW4kdx0",
  ];

  return (
    <div
      style={{ background: "#fff", minHeight: "100vh", padding: "40px 32px" }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "7fr 5fr", gap: 64 }}
        >
          {/* Images */}
          <div>
            <div
              style={{
                borderRadius: 24,
                overflow: "hidden",
                aspectRatio: "4/5",
                background: COLORS.surfaceContainer,
                marginBottom: 20,
                position: "relative",
                boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
              }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnqE-_dESxkYNMfQ83vr8T811xZVuCQsQqOzmYDUAXXZ069x1ctwsG-nL2-7CX-ETVVHIFS6jvO_pKxOlOKblCvpV3RJfN_SiB_4g-EKd_pRwxKUc_qShBlYITTmMFWhgvLLVrVr5Jy_1rscI7NHwDxcwLx2Jpm5xoYS9Ho60EC0XZbYRPhzspXaUkzM2XwTPqoBfGUTj16Dyq-A3NwluS6Ye-jjh_8fF425mr4UKV-emBSMadyrPxd_q_JbSqBb_yR9E4yIVMtu8"
                alt="Main"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(8px)",
                  padding: "6px 16px",
                  borderRadius: 999,
                  fontSize: 10,
                  fontWeight: 700,
                  color: COLORS.primary,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Limited Run
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 12,
              }}
            >
              {thumbs.map((src, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    aspectRatio: "1/1",
                    cursor: "pointer",
                    border:
                      i === 0
                        ? `2px solid ${COLORS.primary}`
                        : "2px solid transparent",
                  }}
                >
                  <img
                    src={src}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              ))}
              <div
                style={{
                  borderRadius: 12,
                  aspectRatio: "1/1",
                  background: COLORS.surfaceContainerLow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <Icon
                  name="play_circle"
                  size={32}
                  style={{ color: COLORS.onSurfaceVariant }}
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ paddingTop: 8 }}>
            <nav
              style={{
                display: "flex",
                gap: 8,
                fontSize: 10,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: COLORS.onSurfaceVariant,
                marginBottom: 24,
              }}
            >
              <span
                onClick={() => onNavigate("catalog")}
                style={{ cursor: "pointer", color: COLORS.primary }}
              >
                Catalog
              </span>
              <span>/</span>
              <span>Formal Wear</span>
              <span>/</span>
              <span style={{ color: COLORS.onSurface }}>Signature Series</span>
            </nav>
            <h1
              style={{
                fontFamily: "Manrope",
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                marginBottom: 20,
              }}
            >
              The Artisan
              <br />
              Oxford Signature
            </h1>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  fontFamily: "Manrope",
                  color: COLORS.primary,
                }}
              >
                $189.00
              </span>
              <span
                style={{
                  color: COLORS.onSurfaceVariant,
                  textDecoration: "line-through",
                  fontSize: 16,
                }}
              >
                $245.00
              </span>
            </div>
            <p
              style={{
                color: COLORS.onSurfaceVariant,
                lineHeight: 1.7,
                fontSize: 15,
                marginBottom: 32,
              }}
            >
              A masterclass in textile engineering. Hand-finished in our Modern
              Atelier, this Oxford piece uses double-mercerized Egyptian cotton
              for a finish that breathes while maintaining a crisp,
              architectural silhouette.
            </p>

            {/* Material Selection */}
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                  }}
                >
                  Select Material
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: COLORS.primary,
                    fontWeight: 700,
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Material Guide
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {[
                  {
                    id: "egyptian",
                    name: "Egyptian Cotton",
                    sub: "Premium Breathable",
                    extra: "",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAijsII3C9ELrazb-MA4DnoU7MVKGofdmG3cHCI01THcx7DiDukjWnzyi6CVlGwFAk1uyQvw0csTFd5zP2l8ISoALLtblUuFSO0Gl9ylrnIJKc5pO8TvGH1jr47uU-ELRYsZ3QrwhHePLHU2V1RUW0Hm7K1-MQrqOreQZmBTsDb4d_eiGzcCoIJyh-VE-RHNdVWEuc019d5teOpqTAvCuknKr-lUi0k7QFWrXSbvdD3YU4AiDB_KBVa9dwiekJu98FNUG0ZcRNpXf8",
                  },
                  {
                    id: "linen",
                    name: "Italian Linen",
                    sub: "+ $20.00",
                    extra: "",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUWNOCne68ZxlgEAYRtAiPwvFVO0Ryume1DxNsAjFsS2N6rJnxe8KgAbOoB8hMFY3MX59bbbf8nEsCcIOvY4F7Jp5joV10kp97hN7_tWSg2egrHcLKe5Kwfztgo132hg_2fGPBWJUD-pCNZeq_HRvryRYEj6gWRZdfzSju9OWNa-QMz7oa8zSSdzbAkdj3CgINa_pkSicbHOI8v1SzpFgKbV85IpuFkFmMn1IdTHI5EL4U5knCHWyL0FMyyzE1Y27IO59ii-LuheE",
                  },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMaterial(m.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: 12,
                      borderRadius: 12,
                      cursor: "pointer",
                      border: `2px solid ${selectedMaterial === m.id ? COLORS.primary : "transparent"}`,
                      background:
                        selectedMaterial === m.id
                          ? "#fff"
                          : COLORS.surfaceContainerLow,
                      transition: "all 0.2s",
                      textAlign: "left",
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 8,
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={m.img}
                        alt={m.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: 14,
                          fontFamily: "Manrope",
                        }}
                      >
                        {m.name}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: COLORS.onSurfaceVariant,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {m.sub}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Customizations */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 32,
              }}
            >
              {[
                {
                  label: "Fit Profile",
                  value: "Bespoke Slim",
                  icon: "chevron_right",
                },
                {
                  label: "Collar Style",
                  value: "Spread",
                  icon: "keyboard_arrow_down",
                },
              ].map((c) => (
                <div
                  key={c.label}
                  style={{
                    background: COLORS.surfaceContainerLow,
                    padding: 20,
                    borderRadius: 16,
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      color: COLORS.onSurfaceVariant,
                      marginBottom: 8,
                    }}
                  >
                    {c.label}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "Manrope",
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      {c.value}
                    </span>
                    <Icon
                      name={c.icon}
                      size={20}
                      style={{ color: COLORS.primary }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => onNavigate("order")}
              className="hero-gradient"
              style={{
                width: "100%",
                color: "#fff",
                border: "none",
                padding: "20px 32px",
                borderRadius: 20,
                fontWeight: 700,
                fontFamily: "Manrope",
                fontSize: 18,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 12px 32px rgba(175,16,26,0.3)",
              }}
            >
              Custom Order{" "}
              <Icon name="straighten" size={20} style={{ color: "#fff" }} />
            </button>
            <p
              style={{
                textAlign: "center",
                fontSize: 10,
                color: COLORS.onSurfaceVariant,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginTop: 12,
              }}
            >
              Handcrafted in 14-21 business days
            </p>

            {/* Trust */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 8,
                marginTop: 32,
                paddingTop: 28,
                borderTop: `1px solid ${COLORS.outlineVariant}`,
              }}
            >
              {[
                ["verified", "Certified Fabric"],
                ["shutter_speed", "Rapid Tailoring"],
                ["public", "Global Shipping"],
              ].map(([icon, label]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <Icon
                    name={icon}
                    size={22}
                    style={{
                      color: COLORS.primary,
                      display: "block",
                      margin: "0 auto 6px",
                    }}
                  />
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ORDER FORM PAGE ──────────────────────────────────────────────────────────
const OrderPage = ({ onNavigate }) => {
  const [step, setStep] = useState(1);

  return (
    <div
      style={{
        background: COLORS.surface,
        minHeight: "100vh",
        padding: "48px 24px 80px",
      }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h1
            style={{
              fontFamily: "Manrope",
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 12,
            }}
          >
            Start Your Creation
          </h1>
          <p
            style={{
              color: COLORS.onSurfaceVariant,
              fontSize: 15,
              maxWidth: 440,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Tell us about your garment. From fabric selection to finishing
            touches, we handle the precision.
          </p>
        </div>

        {/* Stepper */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            maxWidth: 440,
            margin: "0 auto 56px",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 32,
              right: 32,
              height: 2,
              background: COLORS.surfaceContainerHighest,
              transform: "translateY(-50%)",
            }}
          />
          {[
            { n: 1, label: "Details" },
            { n: 2, label: "Upload" },
            { n: 3, label: "Review" },
          ].map((s) => (
            <div
              key={s.n}
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                onClick={() => setStep(s.n)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontFamily: "Manrope",
                  cursor: "pointer",
                  background:
                    step >= s.n
                      ? "linear-gradient(135deg, #af101a, #d32f2f)"
                      : COLORS.surfaceContainerHighest,
                  color: step >= s.n ? "#fff" : COLORS.onSurfaceVariant,
                  boxShadow:
                    step >= s.n ? "0 6px 16px rgba(175,16,26,0.25)" : "none",
                  ring: step === s.n ? `4px solid white` : "none",
                  outline: step === s.n ? `4px solid white` : "none",
                }}
              >
                {step > s.n ? (
                  <Icon name="check" size={20} style={{ color: "#fff" }} />
                ) : (
                  s.n
                )}
              </div>
              <span
                style={{
                  position: "absolute",
                  top: 52,
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  whiteSpace: "nowrap",
                  color: step >= s.n ? COLORS.primary : COLORS.onSurfaceVariant,
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Form */}
        <div
          style={{
            background: "#fff",
            borderRadius: 24,
            padding: "48px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.04)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              marginBottom: 24,
            }}
          >
            {[
              {
                label: "Garment Category",
                options: [
                  "Formal Suiting",
                  "Workwear Jacket",
                  "Bespoke Trousers",
                  "Casual Shirting",
                ],
              },
              {
                label: "Primary Material",
                options: [
                  "Italian Heavy Wool",
                  "Japanese Raw Denim",
                  "Egyptian Giza Cotton",
                  "Brushed Linen Canvas",
                ],
              },
            ].map((field) => (
              <div key={field.label}>
                <label
                  style={{
                    display: "block",
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    color: COLORS.onSurfaceVariant,
                    marginBottom: 8,
                  }}
                >
                  {field.label}
                </label>
                <select
                  style={{
                    width: "100%",
                    background: COLORS.surfaceContainerHigh,
                    border: "none",
                    borderRadius: 12,
                    padding: "16px 20px",
                    fontSize: 14,
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none",
                  }}
                >
                  {field.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <label
              style={{
                display: "block",
                fontSize: 10,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: COLORS.onSurfaceVariant,
                marginBottom: 8,
              }}
            >
              Order Identifier / Name
            </label>
            <input
              placeholder="e.g. Winter Collection 2024 - Sample A"
              style={{
                width: "100%",
                background: COLORS.surfaceContainerHigh,
                border: "none",
                borderRadius: 12,
                padding: "16px 20px",
                fontSize: 14,
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: 32 }}>
            <label
              style={{
                display: "block",
                fontSize: 10,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: COLORS.onSurfaceVariant,
                marginBottom: 8,
              }}
            >
              Specific Tailoring Notes
            </label>
            <textarea
              placeholder="Detail any specific thread weights, button choices, or reinforcement points..."
              rows={4}
              style={{
                width: "100%",
                background: COLORS.surfaceContainerHigh,
                border: "none",
                borderRadius: 12,
                padding: "16px 20px",
                fontSize: 14,
                outline: "none",
                resize: "none",
              }}
            />
          </div>

          {/* Upload */}
          <div
            style={{
              borderTop: `1px solid ${COLORS.surfaceContainer}`,
              paddingTop: 32,
              marginBottom: 32,
            }}
          >
            <h3
              style={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 18,
                marginBottom: 20,
              }}
            >
              Technical Blueprints & References
            </h3>
            <div
              style={{
                border: `2px dashed ${COLORS.outlineVariant}`,
                borderRadius: 20,
                padding: "48px 24px",
                textAlign: "center",
                cursor: "pointer",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = COLORS.primary)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = COLORS.outlineVariant)
              }
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  background: COLORS.surfaceContainerHigh,
                  borderRadius: "50%",
                  margin: "0 auto 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon
                  name="cloud_upload"
                  size={28}
                  style={{ color: COLORS.primary }}
                />
              </div>
              <p style={{ fontWeight: 600, marginBottom: 6 }}>
                Drag & drop technical files or{" "}
                <span
                  style={{ color: COLORS.primary, textDecoration: "underline" }}
                >
                  browse
                </span>
              </p>
              <p style={{ fontSize: 13, color: COLORS.onSurfaceVariant }}>
                Accepts AI, PDF, or DXF (Max 50MB)
              </p>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <button
              style={{
                padding: "14px 28px",
                borderRadius: 12,
                border: `2px solid ${COLORS.surfaceContainerHigh}`,
                background: "transparent",
                color: COLORS.onSurfaceVariant,
                fontWeight: 700,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              Save Draft
            </button>
            <button
              onClick={() =>
                step < 3 ? setStep((s) => s + 1) : onNavigate("tracking")
              }
              className="hero-gradient"
              style={{
                color: "#fff",
                border: "none",
                padding: "16px 36px",
                borderRadius: 14,
                fontWeight: 700,
                fontFamily: "Manrope",
                fontSize: 15,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {step < 3 ? "Continue to Upload" : "Submit Order"}
              <Icon name="arrow_forward" size={18} style={{ color: "#fff" }} />
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginTop: 32,
          }}
        >
          {[
            {
              icon: "verified_user",
              title: "Quality Guarantee",
              desc: "Every stitch is inspected by our master tailors before delivery.",
            },
            {
              icon: "speed",
              title: "Expedited Sampling",
              desc: "Prototypes ready within 5 business days for approved designs.",
            },
            {
              icon: "eco",
              title: "Sustainable Sourcing",
              desc: "Oeko-Tex certified fabrics available for all categories.",
            },
          ].map((b) => (
            <div
              key={b.title}
              style={{
                background: COLORS.surfaceContainerLow,
                padding: 24,
                borderRadius: 20,
              }}
            >
              <Icon
                name={b.icon}
                size={24}
                style={{
                  color: COLORS.primary,
                  marginBottom: 10,
                  display: "block",
                }}
              />
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                {b.title}
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: COLORS.onSurfaceVariant,
                  lineHeight: 1.6,
                }}
              >
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── ORDER TRACKING PAGE ──────────────────────────────────────────────────────
const TrackingPage = () => {
  const steps = [
    {
      icon: "check_circle",
      label: "Received",
      sub: "Oct 12, 10:45 AM",
      done: true,
      active: false,
    },
    {
      icon: "manufacturing",
      label: "Processing",
      sub: "In Progress",
      done: true,
      active: true,
    },
    {
      icon: "content_cut",
      label: "Tailoring",
      sub: "Pending",
      done: false,
      active: false,
    },
    {
      icon: "local_shipping",
      label: "Shipping",
      sub: "Scheduled",
      done: false,
      active: false,
    },
    {
      icon: "inventory_2",
      label: "Delivered",
      sub: "Final Destination",
      done: false,
      active: false,
    },
  ];

  return (
    <div
      style={{
        background: COLORS.surface,
        minHeight: "100vh",
        padding: "48px 24px 80px",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: COLORS.primary,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              marginBottom: 12,
            }}
          >
            Trace Your Craft
          </div>
          <h1
            style={{
              fontFamily: "Manrope",
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 16,
            }}
          >
            Order Tracking
          </h1>
          <p
            style={{
              color: COLORS.onSurfaceVariant,
              maxWidth: 460,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Enter your unique Atelier ID to view the real-time progress of your
            bespoke garment through our master tailoring pipeline.
          </p>
        </div>

        {/* Search */}
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: "32px 40px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.04)",
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ flex: 1, position: "relative" }}>
              <Icon
                name="confirmation_number"
                size={20}
                style={{
                  position: "absolute",
                  left: 16,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: COLORS.onSurfaceVariant,
                }}
              />
              <input
                defaultValue="AT-99234"
                placeholder="Enter Order ID (e.g., AT-99234)"
                style={{
                  width: "100%",
                  background: COLORS.surfaceContainerHigh,
                  border: "none",
                  borderRadius: 12,
                  padding: "16px 16px 16px 48px",
                  fontSize: 14,
                  outline: "none",
                }}
              />
            </div>
            <button
              className="hero-gradient"
              style={{
                color: "#fff",
                border: "none",
                padding: "16px 32px",
                borderRadius: 12,
                fontWeight: 700,
                fontFamily: "Manrope",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Icon name="track_changes" size={20} style={{ color: "#fff" }} />{" "}
              Track
            </button>
          </div>
        </div>

        {/* Result */}
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: "40px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.04)",
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 40,
              paddingBottom: 32,
              borderBottom: `1px solid ${COLORS.surfaceContainerHigh}`,
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 24,
                  marginBottom: 4,
                }}
              >
                Order #AT-99234
              </h2>
              <p style={{ fontSize: 13, color: COLORS.onSurfaceVariant }}>
                Custom Italian Wool Suit · Estimated Completion: Oct 24
              </p>
            </div>
            <div
              style={{
                background: COLORS.primaryFixed,
                color: COLORS.onPrimaryFixedVariant,
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Processing
            </div>
          </div>

          {/* Timeline */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: 22,
                left: 0,
                right: 0,
                height: 4,
                background: COLORS.surfaceContainerHigh,
                borderRadius: 2,
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: "37.5%",
                  background: COLORS.primary,
                  borderRadius: 2,
                }}
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 16,
                position: "relative",
              }}
            >
              {steps.map((s) => (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 1,
                      position: "relative",
                      background: s.done
                        ? COLORS.primary
                        : COLORS.surfaceContainerHigh,
                      boxShadow: s.done
                        ? "0 8px 20px rgba(175,16,26,0.25)"
                        : "none",
                      outline: s.active
                        ? `4px solid ${COLORS.primaryFixed}`
                        : "none",
                    }}
                  >
                    <Icon
                      name={s.icon}
                      size={22}
                      fill={s.done}
                      style={{ color: s.done ? "#fff" : COLORS.outline }}
                    />
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        color: s.active
                          ? COLORS.primary
                          : s.done
                            ? COLORS.onSurface
                            : COLORS.outline,
                        marginBottom: 4,
                      }}
                    >
                      {s.label}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: s.done
                          ? COLORS.onSurfaceVariant
                          : COLORS.outline,
                      }}
                    >
                      {s.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cards */}
        <div
          style={{ display: "grid", gridTemplateColumns: "7fr 5fr", gap: 20 }}
        >
          <div
            style={{
              background: COLORS.surfaceContainerLow,
              borderRadius: 20,
              overflow: "hidden",
              display: "flex",
            }}
          >
            <div style={{ width: "50%", overflow: "hidden" }}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3U3AeKhI10NKmWoYCTg5R5TVU6roYcmxqjAaGgvvEAsmaCHKT8wTd0FvIa58Ybat2zZuNCDCPOKG7RupnhN-8GpZTXPSg4RgD2bJp43ekanp2UG6oWjz57cl00v63jFoYLyXUI5EIzGZNtEGrpM-iITOzGnfszWItT2ht6yelBzHfDFkCylNLrxrtscqyt0f6mZWRswnF6K5GZJLRewK7q9V3VhGjucgDVV8CeAsLfeNz9CZPXO3IZAP7M54dk1RijE2Vs-FoI-M"
                alt="Fabric"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ flex: 1, padding: 28 }}>
              <h3
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 18,
                  marginBottom: 10,
                }}
              >
                Fabric Selection
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: COLORS.onSurfaceVariant,
                  lineHeight: 1.6,
                  marginBottom: 20,
                }}
              >
                Italian Super 130s Charcoal Wool. Hand-sourced from Biella mills
                for exceptional drape and durability.
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {["Premium", "Wool"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      background: "#fff",
                      padding: "4px 12px",
                      borderRadius: 999,
                      fontSize: 9,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div
            className="hero-gradient"
            style={{
              borderRadius: 20,
              padding: 28,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 20,
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                Need Assistance?
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.6,
                }}
              >
                Our master concierge is available to discuss adjustments or
                sizing questions regarding your current order.
              </p>
            </div>
            <button
              style={{
                marginTop: 24,
                background: "#fff",
                color: COLORS.primary,
                border: "none",
                width: "100%",
                padding: 14,
                borderRadius: 12,
                fontWeight: 700,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              Contact Concierge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD PAGE ─────────────────────────────────────────────────────
const AdminPage = ({ onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const orders = [
    {
      id: "#ORD-2024-991",
      initials: "JD",
      name: "Julianne Deaton",
      type: "Silk Evening Gown",
      status: "Processing",
      statusBg: "#fee2e2",
      statusColor: "#b91c1c",
    },
    {
      id: "#ORD-2024-988",
      name: "Marcus Chen",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTcafeooRDw0kOm_Md8DKwzn-uDwcTe6y3yf0109dyDxM2qpRYRTZDjIX6126I21nDYLymCuhqTfTf1obaHNvSsEOxmZHJjnTaJORM1jIpelgqkXUgjTvplqLG9A2xLnhh9K-Vub9o2h7Z8nJKboszoi7TBalfXZ3dFHgdk3mW3j2IYuXxcaP--5bb081LmprF7Nc00i8vlcqpv7ICo7Le9spCih6zlj8FT3C2ir9xqzQHXRR9GvRvUIRJkEGk5IQcF4alP9JAQtw",
      type: "Tweed Three-Piece",
      status: "Pending",
      statusBg: "#f4f4f5",
      statusColor: "#71717a",
    },
    {
      id: "#ORD-2024-985",
      initials: "EW",
      name: "Elena Wright",
      type: "Custom Blazer",
      status: "Completed",
      statusBg: "#d1fae5",
      statusColor: "#065f46",
    },
    {
      id: "#ORD-2024-982",
      initials: "ST",
      name: "Samuel Thorne",
      type: "Wool Trench Coat",
      status: "Processing",
      statusBg: "#fee2e2",
      statusColor: "#b91c1c",
    },
  ];
  const navLinks = [
    { icon: "dashboard", label: "Dashboard", active: true },
    { icon: "receipt_long", label: "Active Orders", active: false },
    { icon: "inventory_2", label: "Inventory", active: false },
    { icon: "groups", label: "Client Directory", active: false },
    { icon: "payments", label: "Financials", active: false },
    { icon: "settings", label: "Settings", active: false },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: COLORS.surface,
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: 272,
          background: "#fafafa",
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          padding: 24,
          borderRight: "none",
          boxShadow: "2px 0 12px rgba(0,0,0,0.04)",
          borderRadius: "0 20px 20px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              background: COLORS.primary,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="architecture" size={22} style={{ color: "#fff" }} />
          </div>
          <div>
            <div
              style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 17 }}
            >
              Atelier Admin
            </div>
            <div
              style={{
                fontSize: 9,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#a1a1aa",
              }}
            >
              Master Tailor
            </div>
          </div>
        </div>

        <nav
          style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}
        >
          {navLinks.map((l) => (
            <div
              key={l.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                borderRadius: 12,
                cursor: "pointer",
                background: l.active ? "#fff" : "transparent",
                color: l.active ? COLORS.primary : "#71717a",
                boxShadow: l.active ? "0 2px 8px rgba(0,0,0,0.06)" : "none",
                transition: "all 0.2s",
              }}
            >
              <Icon
                name={l.icon}
                size={20}
                style={{ color: l.active ? COLORS.primary : "#a1a1aa" }}
              />
              <span
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                }}
              >
                {l.label}
              </span>
            </div>
          ))}
        </nav>

        <div style={{ paddingTop: 20, borderTop: "1px solid #e5e5e5" }}>
          <button
            onClick={() => onNavigate("order")}
            className="hero-gradient"
            style={{
              width: "100%",
              color: "#fff",
              border: "none",
              padding: 14,
              borderRadius: 12,
              fontWeight: 700,
              fontFamily: "Manrope",
              fontSize: 13,
              cursor: "pointer",
              marginBottom: 12,
            }}
          >
            Create New Order
          </button>
          {[
            ["help", "Support"],
            ["logout", "Logout"],
          ].map(([icon, label]) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 16px",
                cursor: "pointer",
                color: "#a1a1aa",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <Icon name={icon} size={18} style={{ color: "#a1a1aa" }} />{" "}
              {label}
            </div>
          ))}
        </div>
      </aside>

      {/* Main */}
      <main
        style={{
          flex: 1,
          background: "#fff",
          minHeight: "100vh",
          overflow: "auto",
        }}
      >
        {/* Header */}
        <header
          style={{
            position: "sticky",
            top: 0,
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(12px)",
            zIndex: 30,
            padding: "20px 32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "Manrope",
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: "-0.03em",
              }}
            >
              Production Overview
            </h2>
            <p style={{ fontSize: 12, color: COLORS.onSurfaceVariant }}>
              Precision in every stitch • Tuesday, Oct 24
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <Icon
                name="notifications"
                size={22}
                style={{ color: "#a1a1aa" }}
              />
              <div
                style={{
                  position: "absolute",
                  top: -2,
                  right: -2,
                  width: 8,
                  height: 8,
                  background: COLORS.primary,
                  borderRadius: "50%",
                  outline: "2px solid #fff",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderLeft: "1px solid #f4f4f5",
                paddingLeft: 20,
              }}
            >
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>
                  Admin Profile
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: COLORS.primary,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  Super Admin
                </div>
              </div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5Q4Yh1tL7maW0JggczxK5hQs8o-e9Z-hj8Oe_6gdnDFqmTi15ihNKJSEX9mLnKrge90SP9zjH6-idSd7eMHfSRkVYecB3XJusAGE52Hy__vjF7NUvm9LalENHQ4k3UOodv-75ShdcjEhwhFNdtAeS39iCiAY6zhQfi0YQoBUNQKpcmaHjhzH5lb1-kIyGQF7ffg8PvLOAbQScyDWSjgagK2uKYFlIaYjr2CbwB7BSWmziYvKpZi3CvwrBn0ea3_Z_xSr-2CiAuV8"
                alt="Admin"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  objectFit: "cover",
                  outline: `2px solid ${COLORS.primaryFixed}`,
                }}
              />
            </div>
          </div>
        </header>

        <div style={{ padding: "32px" }}>
          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
              marginBottom: 40,
            }}
          >
            {[
              {
                label: "Total Orders",
                value: "1,284",
                badge: "+12%",
                icon: "shopping_bag",
                accent: true,
              },
              {
                label: "Revenue (Oct)",
                value: "$42.5k",
                badge: "+8.4%",
                icon: "payments",
              },
              {
                label: "In Production",
                value: "156",
                badge: "Stable",
                icon: "apparel",
                badgeColor: "#a1a1aa",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: COLORS.surfaceContainerLow,
                  padding: 28,
                  borderRadius: 20,
                  position: "relative",
                  overflow: "hidden",
                  transition: "box-shadow 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 12px 32px rgba(0,0,0,0.08)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
              >
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      color: COLORS.onSurfaceVariant,
                      marginBottom: 8,
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "baseline", gap: 10 }}
                  >
                    <span
                      style={{
                        fontFamily: "Manrope",
                        fontSize: 40,
                        fontWeight: 900,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: stat.badgeColor || COLORS.primary,
                      }}
                    >
                      {stat.badge}
                    </span>
                  </div>
                </div>
                <Icon
                  name={stat.icon}
                  size={72}
                  style={{
                    position: "absolute",
                    right: 16,
                    bottom: 8,
                    color: COLORS.primary,
                    opacity: 0.08,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: 3,
                    background: stat.accent
                      ? COLORS.primary
                      : `${COLORS.primary}40`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Main content */}
          <div style={{ display: "flex", gap: 32 }}>
            {/* Orders Table */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <h3
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 20,
                  }}
                >
                  Recent Commissions
                </h3>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    style={{
                      padding: "8px 16px",
                      borderRadius: 10,
                      border: "none",
                      background: COLORS.surfaceContainerHigh,
                      fontWeight: 700,
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                  >
                    Export PDF
                  </button>
                  <button
                    style={{
                      padding: "8px 16px",
                      borderRadius: 10,
                      border: "none",
                      background: COLORS.primary,
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                  >
                    Manage All
                  </button>
                </div>
              </div>
              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                }}
              >
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: COLORS.surfaceContainerLow }}>
                      {[
                        "Order ID",
                        "Client",
                        "Garment Type",
                        "Status",
                        "Action",
                      ].map((h, i) => (
                        <th
                          key={h}
                          style={{
                            padding: "14px 20px",
                            textAlign: i === 4 ? "right" : "left",
                            fontSize: 10,
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.15em",
                            color: COLORS.onSurfaceVariant,
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o, i) => (
                      <tr
                        key={o.id}
                        style={{
                          borderTop: "1px solid #f4f4f5",
                          transition: "background 0.15s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#fafafa")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <td
                          style={{
                            padding: "18px 20px",
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          {o.id}
                        </td>
                        <td style={{ padding: "18px 20px" }}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                            }}
                          >
                            {o.img ? (
                              <img
                                src={o.img}
                                alt={o.name}
                                style={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: "50%",
                                  objectFit: "cover",
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: "50%",
                                  background: COLORS.primaryFixed,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  color: COLORS.primary,
                                }}
                              >
                                {o.initials}
                              </div>
                            )}
                            <span style={{ fontSize: 13, fontWeight: 500 }}>
                              {o.name}
                            </span>
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "18px 20px",
                            fontSize: 13,
                            color: COLORS.onSurfaceVariant,
                          }}
                        >
                          {o.type}
                        </td>
                        <td style={{ padding: "18px 20px" }}>
                          <span
                            style={{
                              padding: "4px 12px",
                              borderRadius: 999,
                              fontSize: 10,
                              fontWeight: 800,
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              background: o.statusBg,
                              color: o.statusColor,
                            }}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td
                          style={{ padding: "18px 20px", textAlign: "right" }}
                        >
                          <Icon
                            name="more_horiz"
                            size={20}
                            style={{ color: "#a1a1aa", cursor: "pointer" }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Panel */}
            <div
              style={{
                width: 280,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {/* Inventory */}
              <div
                style={{
                  background: COLORS.surfaceContainerLow,
                  padding: 22,
                  borderRadius: 20,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    marginBottom: 20,
                  }}
                >
                  Inventory Alerts
                </div>
                {[
                  {
                    name: "Italian Merino Wool",
                    status: "Low Stock: 4m",
                    statusColor: COLORS.error,
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtEFAPeozkhZsrPQKyx2tw_oBqWk3dV41cPYh6C1wPIChmhhiqfM54Hw0_wZoHYGzLb0XwQqqvCBSPZxgXeI4hbO1CrCvFit7KluQBmzaR05Y79k87cIrITK0grpKrzMs_CXTA_88LKG8BbGx76W1G12e1gtkTDF-wzrOweDKSO2TFH6ERHST5N5e9PHtvAXN41qfdzkrOoH6_A9P5tMXHJ-RmZzFM-Auo8wSZogrSUmuC8V8zBf10JDLVQ7D90caevnA_ykXUym0",
                  },
                  {
                    name: "Organic Cotton Bolt",
                    status: "Stocked: 85m",
                    statusColor: "#059669",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRDd4IwgkJpIuLfDMNzBu8uAbEn2ukJgRFzKrVzKpaRx63mlgEo0iQ9Pbwf5Xl6pxHG87zVOdeQVguoA2dqE7QQYFeX-J6OWIDLD9Z2-uYTpiJVPblCAiXIc4tAq4DAJuGrCCU4vUG9ts43MxE__HhauxiWDc-gosE6mlhcXLOTtNd01qtFBKii84yTvy2MCkImUuRN1hMN7IF-QkP2NQ-vqAfJfrUEPtZCXwaxrN_YrOK9jwDJEgTGmXhpI6zsIkDEgzY7qJJOMs",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={item.img}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 700 }}>
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          color: item.statusColor,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {item.status}
                      </div>
                    </div>
                    <Icon
                      name="arrow_forward_ios"
                      size={14}
                      style={{ color: "#a1a1aa" }}
                    />
                  </div>
                ))}
                <button
                  style={{
                    width: "100%",
                    padding: 12,
                    borderRadius: 10,
                    border: "1px solid #e5e5e5",
                    background: "#fff",
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Restock Materials
                </button>
              </div>

              {/* Capacity */}
              <div
                className="hero-gradient"
                style={{ borderRadius: 20, padding: 24, color: "#fff" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 20,
                  }}
                >
                  <Icon name="bolt" size={32} style={{ color: "#fff" }} />
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      background: "rgba(255,255,255,0.2)",
                      padding: "4px 10px",
                      borderRadius: 6,
                    }}
                  >
                    System Health
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 18,
                    marginBottom: 8,
                  }}
                >
                  Production Capacity
                </div>
                <p
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.8)",
                    lineHeight: 1.6,
                    marginBottom: 20,
                  }}
                >
                  Current workshop load is at 84%. Optimize schedule to maintain
                  delivery dates.
                </p>
                <div
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    height: 6,
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: "84%",
                      background: "#fff",
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// ─── APP ROUTER ───────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");

  const pages = {
    landing: <LandingPage onNavigate={setPage} />,
    catalog: <CatalogPage onNavigate={setPage} />,
    product: <ProductPage onNavigate={setPage} />,
    order: <OrderPage onNavigate={setPage} />,
    tracking: <TrackingPage onNavigate={setPage} />,
    admin: <AdminPage onNavigate={setPage} />,
  };

  const showTopNav = !["admin"].includes(page);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {showTopNav && <TopNav onNavigate={setPage} currentPage={page} />}
      {pages[page] || pages.landing}

      {/* Page Navigation Bar */}
      <div
        style={{
          position: "fixed",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(24,24,27,0.92)",
          backdropFilter: "blur(16px)",
          borderRadius: 999,
          padding: "10px 20px",
          display: "flex",
          gap: 6,
          zIndex: 999,
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        }}
      >
        {[
          ["landing", "home", "Landing"],
          ["catalog", "grid_view", "Catalog"],
          ["product", "apparel", "Product"],
          ["order", "edit_note", "Order"],
          ["tracking", "track_changes", "Tracking"],
          ["admin", "dashboard", "Admin"],
        ].map(([p, icon, label]) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 14px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s",
              background: page === p ? COLORS.primary : "transparent",
              color: page === p ? "#fff" : "rgba(255,255,255,0.5)",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <Icon
              name={icon}
              size={16}
              style={{ color: page === p ? "#fff" : "rgba(255,255,255,0.5)" }}
            />
            <span style={{ display: page === p ? "inline" : "none" }}>
              {label}
            </span>
          </button>
        ))}
      </div>

      {showTopNav && <Footer />}
    </>
  );
}
