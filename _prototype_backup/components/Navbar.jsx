
// Navbar Component — Never Die Skateboarding
const Navbar = ({ cartCount, onCartOpen, onMenuOpen, menuOpen }) => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      transition: 'background 0.3s, box-shadow 0.3s',
      background: scrolled ? 'rgba(9,9,11,0.97)' : 'transparent',
      boxShadow: scrolled ? '0 2px 32px #E6007E33' : 'none',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #E6007E33' : 'none',
    }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 20px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Hamburger */}
        <button
          onClick={onMenuOpen}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            zIndex: 101,
          }}
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block',
              width: menuOpen && i === 1 ? 0 : 26,
              height: 2,
              background: menuOpen
                ? (i === 0 ? '#E6007E' : i === 2 ? '#E6007E' : 'transparent')
                : '#fff',
              borderRadius: 2,
              transition: 'all 0.3s',
              transform: menuOpen
                ? (i === 0 ? 'rotate(45deg) translate(5px, 5px)' : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none')
                : 'none',
            }} />
          ))}
        </button>

        {/* Logo */}
        <div style={{
          fontFamily: navbarStyles.displayFont,
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: '0.04em',
          color: '#fff',
          textTransform: 'uppercase',
          userSelect: 'none',
          cursor: 'pointer',
          lineHeight: 1,
        }}>
          <span style={{ color: '#E6007E' }}>NEVER</span>
          <span style={{ color: '#fff' }}> DIE</span>
        </div>

        {/* Cart */}
        <button
          onClick={onCartOpen}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            position: 'relative',
            padding: 8,
            color: '#fff',
          }}
          aria-label="Cart"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: 2,
              right: 2,
              background: '#E6007E',
              color: '#fff',
              borderRadius: '50%',
              width: 18,
              height: 18,
              fontSize: 11,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: navbarStyles.sansFont,
            }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop nav links */}
      <div style={{
        display: 'none',
        // shown via media query override in parent
      }} className="desktop-nav">
        {['Tablas', 'Accesorios', 'Ropa', 'Calzado', 'Marcas', 'Eventos'].map(link => (
          <a key={link} href="#" style={{
            color: '#a1a1aa',
            textDecoration: 'none',
            fontFamily: navbarStyles.sansFont,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '4px 0',
            borderBottom: '2px solid transparent',
            transition: 'color 0.2s, border-color 0.2s',
          }}
          onMouseEnter={e => { e.target.style.color = '#E6007E'; e.target.style.borderColor = '#E6007E'; }}
          onMouseLeave={e => { e.target.style.color = '#a1a1aa'; e.target.style.borderColor = 'transparent'; }}
          >{link}</a>
        ))}
      </div>
    </nav>
  );
};

const navbarStyles = {
  displayFont: "'Impact', 'Arial Black', sans-serif",
  sansFont: "'Inter', 'Roboto', sans-serif",
};

Object.assign(window, { Navbar });
