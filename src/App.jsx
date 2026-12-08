
import siteConfig from './siteConfig';
import './App.css';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fulfillment, setFulfillment] = useState('Delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const categories = ['All', 'Starters', 'Main Course', 'Drinks'];

  const filteredMenu =
    activeCategory === 'All'
      ? siteConfig.menu
      : siteConfig.menu.filter(
          (item) => item.category === activeCategory
        );

  // CONVERT PRICE TO NUMBER
  const getPrice = (price) =>
    Number(String(price).replace(/[^\d]/g, ''));

  // FORMAT PRICE
  const formatPrice = (price) =>
    '₦' + Number(price).toLocaleString('en-NG');

  // ADD FOOD TO CART
  const addToCart = (item) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return previousCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...previousCart, { ...item, quantity: 1 }];
    });
  };

  // CHANGE FOOD QUANTITY
  const updateQuantity = (id, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE FOOD FROM CART
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // CART TOTALS
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + getPrice(item.price) * item.quantity,
    0
  );

  // DELIVERY FEE AND FINAL TOTAL
const deliveryFee = 2000;

const finalTotal =
  cartTotal +
  (fulfillment === 'Delivery' && cart.length > 0 ? deliveryFee : 0);

  // WHATSAPP ORDER CHECKOUT
 
const checkoutOrder = () => {
  if (cart.length === 0) return;

  if (!customerName.trim() || !customerPhone.trim()) {
    alert('Please enter your name and phone number.');
    return;
  }

  if (fulfillment === 'Delivery' && !deliveryAddress.trim()) {
    alert('Please enter your delivery address.');
    return;
  }

  const orderDetails = cart
    .map(
      (item) =>
        `${item.name} x ${item.quantity} = ${formatPrice(
          getPrice(item.price) * item.quantity
        )}`
    )
    .join('\n');

  const message = `Hello ${siteConfig.name}! I would like to place an order.

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${customerPhone}
Order type: ${fulfillment}
${fulfillment === 'Delivery' ? `Delivery address: ${deliveryAddress}` : ''}

ORDER
${orderDetails}

Food subtotal: ${formatPrice(cartTotal)}
Delivery fee: ${
  fulfillment === 'Delivery'
    ? formatPrice(deliveryFee)
    : '₦0'
}
Final total: ${formatPrice(finalTotal)}

Please confirm my order and let me know the next steps.`;

  window.open(
    `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`,
    '_blank'
  );
};

  // RESERVATION FORM
  const handleReservation = (event) => {
    event.preventDefault();

    const form = new FormData(event.target);

    const name = form.get('name');
    const phone = form.get('phone');
    const date = form.get('date');
    const time = form.get('time');
    const guests = form.get('guests');

    const message = `Hello ${siteConfig.name}! I would like to make a reservation.

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}`;

    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <div>
      {/* NAVIGATION */}
      <nav className="navbar">
        <h2>{siteConfig.name.toUpperCase()}.</h2>

        <motion.button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.85 }}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </motion.button>

        <motion.div
          className={`nav-links ${menuOpen ? 'nav-open' : ''}`}
          initial={false}
          animate={{
            height: menuOpen ? 'auto' : 0,
            opacity: menuOpen ? 1 : 0,
            y: menuOpen ? 0 : -15
          }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
        >
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </motion.div>

        <div className="nav-actions">
          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            🛒 Cart ({cartCount})
          </button>

          <a
            className="nav-button"
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p>WELCOME TO {siteConfig.name.toUpperCase()}</p>
          <h1>{siteConfig.tagline}</h1>
          <p>{siteConfig.description}</p>

          <motion.a
            href="#menu"
            className="main-button"
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Menu
          </motion.a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section
        className="about"
        id="about"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="small-title">OUR STORY</p>
        <h2>Food brings people together.</h2>
        <p>
          At {siteConfig.name}, we believe every meal should
          be an experience. Enjoy carefully prepared dishes,
          warm hospitality and unforgettable moments.
        </p>
      </motion.section>

      {/* MENU */}
      <section className="menu" id="menu">
        <p className="small-title">OUR MENU</p>
        <h2>Made with love.</h2>

        <div className="menu-filters">
          {categories.map((category) => (
            <motion.button
              key={category}
              className={
                activeCategory === category
                  ? 'filter-button active'
                  : 'filter-button'
              }
              onClick={() => setActiveCategory(category)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <div className="menu-grid">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>{item.price}</strong>

                <button
                  className="add-cart-button"
                  onClick={() => addToCart(item)}
                >
                  + Add to Cart
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filteredMenu.length === 0 && (
          <p className="empty-menu">
            More delicious dishes coming soon!
          </p>
        )}
      </section>

      {/* GALLERY */}
      <section className="gallery">
        <p className="small-title">OUR RESTAURANT</p>
        <h2>A taste of the experience.</h2>

        <div className="gallery-grid">
          {[
            {
              image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
              alt: 'Restaurant dining'
            },
            {
              image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
              alt: 'Restaurant interior'
            },
            {
              image: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=800',
              alt: 'Fresh food'
            }
          ].map((photo, index) => (
            <motion.img
              key={index}
              src={photo.image}
              alt={photo.alt}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <p className="small-title">CUSTOMER REVIEWS</p>
        <h2>What our guests say.</h2>

        <div className="testimonial-grid">
          {[
            {
              name: 'Amara Johnson',
              review: 'Amazing food, beautiful atmosphere and excellent service. Definitely coming back!'
            },
            {
              name: 'David Williams',
              review: 'One of the best dining experiences I have had. Every detail was wonderful.'
            },
            {
              name: 'Sarah Okafor',
              review: 'The food was delicious and the staff were incredibly welcoming. Highly recommended!'
            }
          ].map((review, index) => (
            <motion.article
              key={review.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="review-stars">★★★★★</div>
              <p>"{review.review}"</p>
              <h3>{review.name}</h3>
              <span>Guest</span>
            </motion.article>
          ))}
        </div>
      </section>

      {/* STATISTICS */}
      <section className="stats-section">
        <div className="stats-grid">
          {[
            { number: '5+', label: 'Years of Experience' },
            { number: '20+', label: 'Signature Dishes' },
            { number: '1K+', label: 'Happy Guests' },
            { number: '100%', label: 'Fresh Ingredients' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RESERVATIONS */}
      <section className="contact" id="contact">
        <p className="small-title">BOOK YOUR EXPERIENCE</p>
        <h2>Reserve your table.</h2>
        <p>Fill in your details and send your reservation request.</p>

        <form
          className="reservation-form"
          onSubmit={handleReservation}
        >
          <input type="text" name="name" placeholder="Your full name" required />
          <input type="tel" name="phone" placeholder="Your phone number" required />

          <label>Reservation date</label>
          <input type="date" name="date" required />

          <label>Reservation time</label>
          <input type="time" name="time" required />

          <label>Number of guests</label>
          <select name="guests" required>
            <option value="">Select guests</option>
            <option value="1">1 person</option>
            <option value="2">2 people</option>
            <option value="3">3 people</option>
            <option value="4">4 people</option>
            <option value="5">5 people</option>
            <option value="6+">6 or more people</option>
          </select>

          <motion.button
            type="submit"
            className="main-button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Send Reservation on WhatsApp
          </motion.button>
        </form>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>{siteConfig.name.toUpperCase()}.</h2>
        <p>{siteConfig.tagline}</p>
        <p>{siteConfig.address}</p>
        <p>{siteConfig.openingHours.weekdays}</p>
        <p>{siteConfig.openingHours.weekends}</p>
        <p>{siteConfig.phone}</p>
        <p>© 2026 {siteConfig.name}. All rights reserved.</p>
      </footer>

      {/* BACK TO TOP */}
      <motion.button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        ↑
      </motion.button>

      {/* FLOATING WHATSAPP */}
      <motion.a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
      >
        WhatsApp
      </motion.a>

      {/* SHOPPING CART */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />

            <motion.aside
              className="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35 }}
            >
              <div className="cart-header">
                <h2>Your Cart ({cartCount})</h2>
                <button onClick={() => setCartOpen(false)}>✕</button>
              </div>

              {cart.length === 0 ? (
                <p className="cart-empty">
                  Your cart is empty. Add some delicious food!
                </p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img src={item.image} alt={item.name} />

                        <div className="cart-item-details">
                          <h3>{item.name}</h3>
                          <p>{item.price}</p>

                          <div className="quantity-controls">
                            <button onClick={() => updateQuantity(item.id, -1)}>
                              −
                            </button>

                            <span>{item.quantity}</span>

                            <button onClick={() => updateQuantity(item.id, 1)}>
                              +
                            </button>
                          </div>

                          <button
                            className="remove-item"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                    
                  <div className="cart-customer-form">
                    <h3>Customer Details</h3>

                    <input
                      type="text"
                      placeholder="Your full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />

                    <input
                      type="tel"
                      placeholder="Your phone number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />

                    <label>How would you like your order?</label>

                    <select
                      value={fulfillment}
                      onChange={(e) => setFulfillment(e.target.value)}
                    >
                      <option value="Delivery">Delivery</option>
                      <option value="Pickup">Pickup</option>
                    </select>

                    {fulfillment === 'Delivery' && (
                      <input
                        type="text"
                        placeholder="Your delivery address"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                      />
                    )}
                  </div>

                  <div className="cart-footer">
                    <div className="cart-summary">
                      <div className="summary-line">
                        <span>Food subtotal</span>
                        <strong>{formatPrice(cartTotal)}</strong>
                      </div>

                      <div className="summary-line">
                        <span>Delivery fee</span>
                        <strong>
                          {fulfillment === 'Delivery'
                            ? formatPrice(deliveryFee)
                            : '₦0'}
                        </strong>
                      </div>

                      <div className="summary-line final-total">
                        <span>Final total</span>
                        <strong>{formatPrice(finalTotal)}</strong>
                      </div>
                    </div>
                    <button
                      className="checkout-button"
                      onClick={checkoutOrder}
                    >
                      Order on WhatsApp
                    </button>
                  </div>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
