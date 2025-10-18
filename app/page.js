export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const menuItems = {
    coffee: [
      { name: 'Espresso', price: '$3.50', description: 'Rich and bold single shot' },
      { name: 'Cappuccino', price: '$4.50', description: 'Espresso with steamed milk foam' },
      { name: 'Latte', price: '$5.00', description: 'Smooth espresso with creamy milk' },
      { name: 'Americano', price: '$3.75', description: 'Espresso with hot water' },
      { name: 'Mocha', price: '$5.50', description: 'Espresso with chocolate and milk' }
    ],
    pastries: [
      { name: 'Croissant', price: '$4.00', description: 'Buttery, flaky French pastry' },
      { name: 'Blueberry Muffin', price: '$3.50', description: 'Fresh baked with real blueberries' },
      { name: 'Chocolate Cake', price: '$6.00', description: 'Decadent triple chocolate' },
      { name: 'Cinnamon Roll', price: '$4.50', description: 'Warm with cream cheese frosting' }
    ],
    sandwiches: [
      { name: 'Turkey Club', price: '$8.50', description: 'Triple decker with bacon' },
      { name: 'Grilled Cheese', price: '$6.50', description: 'Three cheese on sourdough' },
      { name: 'Veggie Wrap', price: '$7.00', description: 'Fresh vegetables with hummus' },
      { name: 'BLT', price: '$7.50', description: 'Classic bacon, lettuce, tomato' }
    ]
  };

  const galleryImages = [
    { id: 1, category: 'interior', title: 'Cozy Interior' },
    { id: 2, category: 'coffee', title: 'Artisan Coffee' },
    { id: 3, category: 'pastries', title: 'Fresh Pastries' },
    { id: 4, category: 'interior', title: 'Seating Area' },
    { id: 5, category: 'coffee', title: 'Barista at Work' },
    { id: 6, category: 'pastries', title: 'Daily Specials' },
    { id: 7, category: 'interior', title: 'Morning Light' },
    { id: 8, category: 'coffee', title: 'Coffee Beans' },
    { id: 9, category: 'pastries', title: 'Sweet Treats' }
  ];

  const filteredMenu = selectedCategory === 'all' 
    ? Object.values(menuItems).flat()
    : menuItems[selectedCategory] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Hero Section */}
      <section style={{
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'float 20s infinite linear'
        }} />
        <div style={{ textAlign: 'center', color: 'white', zIndex: 1, padding: '20px' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            marginBottom: '20px',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            animation: 'fadeInUp 1s ease-out'
          }}>Generated App</h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '40px',
            opacity: 0.95,
            animation: 'fadeInUp 1s ease-out 0.2s backwards'
          }}>Experience the Art of Perfect Coffee</p>
          <button style={{
            padding: '15px 40px',
            fontSize: '1.1rem',
            background: 'white',
            color: '#667eea',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            animation: 'fadeInUp 1s ease-out 0.4s backwards'
          }} onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
          }} onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
          }} onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
            Explore Menu
          </button>
        </div>
        <div style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'bounce 2s infinite'
        }}>
          <svg width="30" height="30" viewBox="0 0 30 30" fill="white">
            <path d="M15 20L5 10h20z"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section style={{
        padding: '80px 20px',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          marginBottom: '20px',
          color: '#333',
          fontWeight: 'bold'
        }}>Our Story</h2>
        <p style={{
          fontSize: '1.2rem',
          lineHeight: '1.8',
          color: '#666',
          maxWidth: '800px',
          margin: '0 auto 40px'
        }}>
          Welcome to Generated App, where every cup tells a story. We source the finest beans from around the world,
          roast them to perfection, and serve them with passion. Our cozy atmosphere and friendly staff make
          every visit memorable.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          marginTop: '60px'
        }}>
          {[
            { icon: '☕', title: 'Premium Coffee', desc: 'Carefully selected and freshly roasted' },
            { icon: '🥐', title: 'Fresh Pastries', desc: 'Baked daily with love' },
            { icon: '📍', title: 'Central Location', desc: 'Easy to find, hard to leave' },
            { icon: '💝', title: 'Friendly Service', desc: 'Your daily dose of happiness' }
          ].map((feature, idx) => (
            <div key={idx} style={{
              padding: '30px',
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              borderRadius: '15px',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px', color: '#333' }}>{feature.title}</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="menu" style={{
        padding: '80px 20px',
        background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            marginBottom: '20px',
            textAlign: 'center',
            color: '#333',
            fontWeight: 'bold'
          }}>Our Menu</h2>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '15px',
            marginBottom: '50px',
            flexWrap: 'wrap'
          }}>
            {['all', 'coffee', 'pastries', 'sandwiches'].map((cat) => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
                padding: '12px 30px',
                background: selectedCategory === cat 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'white',
                color: selectedCategory === cat ? 'white' : '#333',
                border: '2px solid #667eea',
                borderRadius: '25px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                textTransform: 'capitalize'
              }} onMouseEnter={(e) => {
                if (selectedCategory !== cat) {
                  e.target.style.background = '#f0f0ff';
                }
              }} onMouseLeave={(e) => {
                if (selectedCategory !== cat) {
                  e.target.style.background = 'white';
                }
              }}>
                {cat}
              </button>
            ))}
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {filteredMenu.map((item, idx) => (
              <div key={idx} style={{
                background: 'white',
                padding: '25px',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }} onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              }} onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px'
                }}>
                  <h3 style={{ fontSize: '1.3rem', color: '#333', margin: 0 }}>{item.name}</h3>
                  <span style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#667eea'
                  }}>{item.price}</span>
                </div>
                <p style={{ color: '#666', lineHeight: '1.6', margin: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section style={{
        padding: '80px 20px',
        background: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            marginBottom: '20px',
            textAlign: 'center',
            color: '#333',
            fontWeight: 'bold'
          }}>Gallery</h2>
          <p style={{
            textAlign: 'center',
            color: '#666',
            fontSize: '1.1rem',
            marginBottom: '50px'
          }}>Take a peek inside our coffee shop</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            {galleryImages.map((image) => (
              <div key={image.id} style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '15px',
                cursor: 'pointer',
                aspectRatio: '1',
                background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2rem',
                fontWeight: '600',
                transition: 'transform 0.3s ease'
              }} onClick={() => setSelectedImage(image)} onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }} onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}>
                {image.title}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{
        padding: '80px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            marginBottom: '20px',
            textAlign: 'center',
            color: 'white',
            fontWeight: 'bold'
          }}>Visit Us</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px',
            marginBottom: '50px'
          }}>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📍</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>Location</h3>
              <p style={{ lineHeight: '1.6' }}>123 Coffee Street<br />Beverly Hills, CA 90210</p>
            </div>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🕐</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>Hours</h3>
              <p style={{ lineHeight: '1.6' }}>Mon-Fri: 6AM-8PM<br />Sat-Sun: 7AM-9PM</p>
            </div>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📞</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>Contact</h3>
              <p style={{ lineHeight: '1.6' }}>Phone: (555) 123-4567<br />Email: hello@generated.app</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{
            background: 'white',
            padding: '40px',
            borderRadius: '15px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '25px', color: '#333', textAlign: 'center' }}>
              Get in Touch
            </h3>
            <div style={{ display: 'grid', gap: '20px' }}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                style={{
                  padding: '15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                style={{
                  padding: '15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                rows={4}
                style={{
                  padding: '15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
              <button type="submit" style={{
                padding: '15px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
              }} onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
              }} onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
              }}>
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 20px',
        background: '#1a1a1a',
        color: 'white',
        textAlign: 'center'
      }}>
        <p style={{ marginBottom: '20px' }}>© 2024 Generated App. All rights reserved.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          {['Facebook', 'Instagram', 'Twitter'].map((social) => (
            <button key={social} style={{
              padding: '10px 20px',
              background: 'transparent',
              color: 'white',
              border: '1px solid #444',
              borderRadius: '5px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }} onMouseEnter={(e) => {
              e.target.style.background = '#667eea';
              e.target.style.borderColor = '#667eea';
            }} onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.borderColor = '#444';
            }}>
              {social}
            </button>
          ))}
        </div>
      </footer>

      {/* Image Modal */}
      {selectedImage && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          cursor: 'pointer'
        }} onClick={() => setSelectedImage(null)}>
          <div style={{
            width: '80%',
            maxWidth: '600px',
            height: '400px',
            background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '2rem',
            fontWeight: 'bold'
          }}>
            {selectedImage.title}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }
      `}</style>
    </div>
  );
}