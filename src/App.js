// app.js
import React, { useState, useEffect, useRef } from "react";
import "./restaurant-style.css";

/*
  Single-file React app (use as App.js in create-react-app)
  - Multiple pages implemented with simple state-based router
  - Uses many Pexels images provided by user
  - Two files only: this JS and restorent-style.css
*/

const IMAGES = [
  "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
  "https://images.pexels.com/photos/6750382/pexels-photo-6750382.jpeg",
  "https://images.pexels.com/photos/27400762/pexels-photo-27400762.jpeg",
  "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg",
  "https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg",
  "https://images.pexels.com/photos/784633/pexels-photo-784633.jpeg",
  "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg",
  "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg",
  "https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg",
  "https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg",
  "https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg",
  "https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg",
  "https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg",
  "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg",
  "https://images.pexels.com/photos/954677/pexels-photo-954677.jpeg",
  "https://images.pexels.com/photos/604969/pexels-photo-604969.jpeg",
  "https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg",
  "https://images.pexels.com/photos/808941/pexels-photo-808941.jpeg",
  "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg",
  "https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg",
  "https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg",
  "https://images.pexels.com/photos/70842/hot-pepper-pepper-fire-food-70842.jpeg"
];

// Example menu items (simple data model)
const MENU_ITEMS = [
  { id: 1, name: "Paneer Butter Masala", price: 320, img: IMAGES[3], desc: "Creamy tomato-based curry, house spices." },
  { id: 2, name: "Tandoori Platter", price: 520, img: IMAGES[5], desc: "Mixed tandoori with masala and greens." },
  { id: 3, name: "Garlic Naan", price: 60, img: IMAGES[8], desc: "Freshly baked with roasted garlic." },
  { id: 4, name: "Chef's Special Biryani", price: 380, img: IMAGES[6], desc: "Aromatic rice cooked with saffron & herbs." },
  { id: 5, name: "Seasonal Salad", price: 220, img: IMAGES[18], desc: "Fresh seasonal produce with house dressing." },
  { id: 6, name: "Chocolate Lava Cake", price: 180, img: IMAGES[14], desc: "Warm, gooey, served with vanilla ice cream." },
];

function Navbar({ route, setRoute, darkMode, setDarkMode, cartCount }) {
  return (
    <header className={`nav ${darkMode ? "dark" : ""}`}>
      <div className="brand" onClick={() => setRoute("home")}>
        आप्पाचा npmCAFE
        <span className="brand-sub">— स्वाद अनुभव</span>
      </div>
      <nav className="nav-links">
        <button className={route === "home" ? "active" : ""} onClick={() => setRoute("home")}>Home</button>
        <button className={route === "menu" ? "active" : ""} onClick={() => setRoute("menu")}>Menu</button>
        <button className={route === "about" ? "active" : ""} onClick={() => setRoute("about")}>About</button>
        <button className={route === "reserve" ? "active" : ""} onClick={() => setRoute("reserve")}>Reserve</button>
        <button className={route === "contact" ? "active" : ""} onClick={() => setRoute("contact")}>Contact</button>
      </nav>
      <div className="nav-actions">
        <button className="cart-btn" onClick={() => setRoute("menu")}>Cart ({cartCount})</button>
        <button className="theme-toggle" onClick={() => setDarkMode(d => !d)}>
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}

function Hero({ images }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <section className="hero">
      <img src={images[idx]} alt="hero" className="hero-img" />
      <div className="hero-overlay">
        <h1>आप्पाचा CAFE</h1>
        <p>Warm food • Fresh ingredients • Home-like hospitality</p>
        <div className="hero-ctas">
          <button onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: "menu" }))} className="btn">View Menu</button>
          <button onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: "reserve" }))} className="btn btn-ghost">Reserve Table</button>
        </div>
      </div>
    </section>
  );
}

function Menu({ addToCart, favorites, toggleFavorite }) {
  const [filter, setFilter] = useState("");
  const filtered = MENU_ITEMS.filter(it => it.name.toLowerCase().includes(filter.toLowerCase()) || it.desc.toLowerCase().includes(filter.toLowerCase()));
  return (
    <main className="page menu-page">
      <h2>Our Menu</h2>
      <div className="menu-controls">
        <input placeholder="Search dishes..." value={filter} onChange={e => setFilter(e.target.value)} />
        <div className="tags">
          <button onClick={() => setFilter("")}>All</button>
          <button onClick={() => setFilter("chef")}>Chef Special</button>
          <button onClick={() => setFilter("biryani")}>Biryani</button>
        </div>
      </div>

      <div className="menu-grid">
        {filtered.map(item => (
          <article key={item.id} className="dish-card">
            <div className="dish-media">
              <img src={item.img} alt={item.name} />
              <button className={`fav ${favorites.includes(item.id) ? "on" : ""}`} onClick={() => toggleFavorite(item.id)} title="Toggle favourite">❤</button>
            </div>
            <div className="dish-body">
              <h3>{item.name}</h3>
              <p className="desc">{item.desc}</p>
              <div className="dish-footer">
                <div className="price">₹{item.price}</div>
                <div>
                  <button className="btn small" onClick={() => addToCart(item)}>Add</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="page about-page">
      <h2>About आप्पाचा CAFE</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            Welcome to आप्पाचा CAFE — a cozy place where traditional flavors meet modern
            presentation. Owned and lovingly run by Amey Aher, our goal is to create dishes that feel like home and surprise your taste buds.
          </p>
          <p>
            I built this demo website to show a complete small-restaurant frontend: multiple pages, animations, a small client-side favorites/cart system, and a reservation form. Try the menu and reserve a table — everything runs client-side.
          </p>
          <ul>
            <li>Chef-curated seasonal dishes</li>
            <li>Fresh local produce</li>
            <li>Warm, friendly service</li>
          </ul>
        </div>
        <div className="about-media">
          <img src={IMAGES[0]} alt="restaurant" />
          <div className="card chef-card">
            <h4>Owner: Amey Aher</h4>
            <p>Copyright ©️ TANVI GROUP OF HOTEL'S — Mumbai</p>
          </div>
        </div>
      </div>
    </main>
  );
}

function Reservation({ onReserve }) {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", people: 2, requests: "" });
  const [msg, setMsg] = useState("");
  function submit(e) {
    e.preventDefault();
    // simple validation
    if (!form.name || !form.phone || !form.date || !form.time) {
      setMsg("Please fill name, phone, date and time.");
      return;
    }
    // pretend to submit
    onReserve({ ...form, id: Date.now() });
    setMsg("Reservation confirmed! We sent a confirmation (demo).");
    setForm({ name: "", phone: "", date: "", time: "", people: 2, requests: "" });
  }
  return (
    <main className="page reserve-page">
      <h2>Reserve a Table</h2>
      <form className="reserve-form" onSubmit={submit}>
        <div className="row">
          <label>Name<input value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></label>
          <label>Phone<input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></label>
        </div>
        <div className="row">
          <label>Date<input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} /></label>
          <label>Time<input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} /></label>
        </div>
        <div className="row">
          <label>People
            <select value={form.people} onChange={e => setForm({...form, people: Number(e.target.value)})}>
              {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        </div>
        <label>Requests<textarea value={form.requests} onChange={e => setForm({...form, requests: e.target.value})}></textarea></label>
        <div className="form-actions">
          <button className="btn" type="submit">Confirm Reservation</button>
          <button className="btn btn-ghost" type="button" onClick={() => setForm({ name: "", phone: "", date: "", time: "", people: 2, requests: "" })}>Clear</button>
        </div>
        {msg && <p className="note">{msg}</p>}
      </form>
    </main>
  );
}

function Contact() {
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  function send(e) {
    e.preventDefault();
    if (!data.name || !data.email || !data.message) return;
    setSent(true);
    setData({ name: "", email: "", message: "" });
  }
  return (
    <main className="page contact-page">
      <h2>Contact Us</h2>
      <div className="contact-grid">
        <form onSubmit={send} className="contact-form">
          <label>Name<input value={data.name} onChange={e => setData({...data, name: e.target.value})} /></label>
          <label>Email<input value={data.email} onChange={e => setData({...data, email: e.target.value})} /></label>
          <label>Message<textarea value={data.message} onChange={e => setData({...data, message: e.target.value})}></textarea></label>
          <div className="form-actions">
            <button className="btn" type="submit">Send</button>
          </div>
          {sent && <p className="note">Thanks — message received (demo only).</p>}
        </form>
        <div className="contact-info">
          <h4>Visit Us</h4>
          <p>Tanvi Group Location, Mumbai</p>
          <p>Hours: 10:00 — 22:00</p>
          <h4>Phone</h4>
          <p>+91 98765 43210</p>
        </div>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>©️ {new Date().getFullYear()} TANVI GROUP OF HOTEL'S — आप्पाचा CAFE</div>
      <div className="socials">Follow us: Instagram • Facebook • X</div>
    </footer>
  );
}

export default function App() {
  const [route, setRoute] = useState("home");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [reservations, setReservations] = useState([]);
  const mainRef = useRef();

  useEffect(() => {
    // simple localStorage persistence
    const cs = localStorage.getItem("cafe_cart");
    const fv = localStorage.getItem("cafe_fav");
    const dm = localStorage.getItem("cafe_dark");
    if (cs) setCart(JSON.parse(cs));
    if (fv) setFavorites(JSON.parse(fv));
    if (dm) setDarkMode(dm === "1");
  }, []);
  useEffect(() => {
    localStorage.setItem("cafe_cart", JSON.stringify(cart));
    localStorage.setItem("cafe_fav", JSON.stringify(favorites));
    localStorage.setItem("cafe_dark", darkMode ? "1" : "0");
  }, [cart, favorites, darkMode]);

  useEffect(() => {
    function navHandler(e) {
      setRoute(e.detail);
      // scroll to top with little animation
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.addEventListener("navigate", navHandler);
    return () => window.removeEventListener("navigate", navHandler);
  }, []);

  function addToCart(item) {
    setCart(prev => [...prev, item]);
  }
  function toggleFavorite(id) {
    setFavorites(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  }
  function makeReservation(res) {
    setReservations(prev => [res, ...prev]);
  }

  // page fade animation class
  useEffect(() => {
    if (!mainRef.current) return;
    const el = mainRef.current;
    el.classList.remove("fade-in");
    // trigger reflow
    void el.offsetWidth;
    el.classList.add("fade-in");
  }, [route, darkMode]);

  return (
    <div className={`app-root ${darkMode ? "dark" : ""}`}>
      <Navbar route={route} setRoute={setRoute} darkMode={darkMode} setDarkMode={setDarkMode} cartCount={cart.length} />
      <div ref={mainRef} className="main-content">
        {route === "home" && (
          <>
            <Hero images={IMAGES} />
            <section className="showcase page">
              <h2>Chef's Specials</h2>
              <div className="specials">
                {MENU_ITEMS.slice(0, 4).map((m, i) => (
                  <div key={m.id} className={`special-card reveal`} style={{ animationDelay: `${i * 120}ms` }}>
                    <img src={m.img} alt={m.name} />
                    <div className="special-body">
                      <h4>{m.name}</h4>
                      <p>{m.desc}</p>
                      <div className="price">₹{m.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section className="gallery page">
              <h2>Gallery</h2>
              <div className="gallery-grid">
                {IMAGES.slice(0, 12).map((src, i) => <img key={i} src={src} alt={`g${i}`} />)}
              </div>
            </section>
            <section className="cta page">
              <h3>Come taste the warmth</h3>
              <p>We love feeding people. Book a table or order for takeaway.</p>
              <div className="cta-actions">
                <button className="btn" onClick={() => setRoute("menu")}>Order Now</button>
                <button className="btn btn-ghost" onClick={() => setRoute("reserve")}>Reserve</button>
              </div>
            </section>
          </>
        )}

        {route === "menu" && <Menu addToCart={addToCart} favorites={favorites} toggleFavorite={toggleFavorite} />}

        {route === "about" && <About />}

        {route === "reserve" && <Reservation onReserve={makeReservation} />}

        {route === "contact" && <Contact />}

        {/* Simple cart drawer */}
        <aside className={`cart-drawer ${route === "menu" ? "open" : ""}`}>
          <h4>Your Cart</h4>
          <div className="cart-list">
            {cart.length === 0 && <p className="muted">No items yet — add from menu.</p>}
            {cart.map((it, idx) => (
              <div className="cart-row" key={idx}>
                <div className="cart-left">
                  <strong>{it.name}</strong>
                  <div className="muted">₹{it.price}</div>
                </div>
                <div>
                  <button className="btn small" onClick={() => setCart(c => { const cc = [...c]; cc.splice(idx,1); return cc; })}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          {cart.length > 0 && (
            <div className="cart-footer">
              <div>Total: ₹{cart.reduce((s, i) => s + i.price, 0)}</div>
              <button className="btn" onClick={() => { alert("Order placed (demo). Thank you!"); setCart([]); }}>Checkout</button>
            </div>
          )}
        </aside>
      </div>

      <Footer />
    </div>
  );
}