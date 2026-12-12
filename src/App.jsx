
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  MessageCircle,
  MapPin,
  Mail,
} from "lucide-react";

import "./App.css";

const WHATSAPP_NUMBER = "2348021240393";

const products = [
  {
    id: 1,
    name: "The Everyday Pair",
    image: "/products/slipper-1.jpg",
  },
  {
    id: 2,
    name: "The Classic Slide",
    image: "/products/slipper-2.jpg",
  },
  {
    id: 3,
    name: "The Comfort Pair",
    image: "/products/slipper-3.jpg",
  },
  {
    id: 4,
    name: "The Weekend Pair",
    image: "/products/slipper-4.jpg",
  },
  {
    id: 5,
    name: "The Essential Pair",
    image: "/products/slipper-5.jpg",
  },
  {
    id: 6,
    name: "The Signature Pair",
    image: "/products/slipper-6.jpg",
  },
];

function whatsappLink(productName) {
  const message = productName
    ? `Hello Happy Feet Collections, I'm interested in ${productName} priced at ₦4,500. Please share more details.`
    : "Hello Happy Feet Collection. Please I want to know more details.";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement">
        A little comfort goes a long way.
      </div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">hf.</span>

          <span className="brand-copy">
            HAPPY FEET
            <small>COLLECTIONS</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#collection" onClick={closeMenu}>Collection</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a
          className="header-button"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} />
          Chat with us
        </a>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span />
              HAPPY FEET, EVERY DAY
            </p>

            <h1>
              Let your feet
              <br />
              <em>do the talking.</em>
            </h1>

            <p className="hero-description">
              Find your everyday favourite. Simple styles, lovely
              details and comfort for wherever the day takes you.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#collection">
                Explore collection
                <ArrowUpRight size={16} />
              </a>

              <a
                className="quiet-link"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >
                Make an enquiry
              </a>
            </div>

            <p className="hero-footnote">
              Easy style. Everyday comfort.
            </p>
          </div>

          <div className="hero-visual">
            <img
              src="/products/slipper-2.jpg"
              alt="A slipper design from Happy Feet Collections"
            />

            <span className="hero-label">
              A GOOD DAY STARTS
              <br />
              FROM THE GROUND UP.
            </span>
          </div>
        </section>

        <section className="collection page-width" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span />
                THE COLLECTION
              </p>

              <h2>
                Find your <em>favourite.</em>
              </h2>
            </div>

            <p>Everyday pairs, picked for you.</p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <a
                  className="product-photo"
                  href={whatsappLink(product.name)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Enquire about ${product.name}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span className="photo-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </a>

                <div className="product-details">
                  <div>
                    <h3>{product.name}</h3>
                    <p>Happy Feet Collections</p>
                  </div>

                  <strong>₦4,500</strong>
                </div>

                <a
                  className="order-link"
                  href={whatsappLink(product.name)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Order on WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-inner page-width">
            <div>
              <p className="eyebrow">
                <span />
                A LITTLE ABOUT US
              </p>

              <h2>
                Comfort looks good
                <br />
                on <em>everybody.</em>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                At Happy Feet Collections, we believe your
                everyday pair should feel just as good as it
                looks. Find a style you love and let every
                step do the talking.
              </p>

              <a
                className="button button-gold"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >
                Talk to us
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="contact page-width" id="contact">
          <div>
            <p className="eyebrow">
              <span />
              GET IN TOUCH
            </p>

            <h2>
              Your next favourite pair
              <br />
              <em>is one message away.</em>
            </h2>
          </div>

          <div className="contact-list">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />

              <span>
                <small>WHATSAPP</small>
                0802 124 0393
              </span>

              <ArrowUpRight size={16} />
            </a>

            <a href="mailto:Ag3137213@gmail.com">
              <Mail size={18} />

              <span>
                <small>EMAIL</small>
                Ag3137213@gmail.com
              </span>

              <ArrowUpRight size={16} />
            </a>

            <div>
              <MapPin size={18} />

              <span>
                <small>LOCATION</small>
                Port Harcourt, Nigeria
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#home">
          hf.
          <span>HAPPY FEET COLLECTIONS</span>
        </a>

        <p>Let your feet do the talking…</p>

        <small>
          © {new Date().getFullYear()} Happy Feet Collections
        </small>
      </footer>
    </div>
  );
}

export default App;
