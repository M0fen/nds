
// ProductCard Component — Never Die Skateboarding
const ProductCard = ({ product, onAddToCart }) => {
  const [hovered, setHovered] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#111113',
        border: `1.5px solid ${hovered ? '#E6007E' : '#27272a'}`,
        borderRadius: 4,
        overflow: 'hidden',
        cursor: 'pointer',
        flex: '0 0 260px',
        minWidth: 220,
        maxWidth: 300,
        transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
        boxShadow: hovered ? '0 0 28px #E6007E55, 0 8px 32px #00000088' : '0 2px 12px #00000066',
        transform: hovered ? 'translateY(-4px) rotate(-0.5deg)' : 'none',
        position: 'relative',
      }}
    >
      {/* Image */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingBottom: '100%',
        background: '#18181b',
        overflow: 'hidden',
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
            filter: 'brightness(0.92)',
          }}
        />
        {product.badge && (
          <div style={{
            position: 'absolute',
            top: 10,
            left: 10,
            background: '#E6007E',
            color: '#fff',
            fontFamily: "'Impact', 'Arial Black', sans-serif",
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.1em',
            padding: '3px 8px',
            textTransform: 'uppercase',
          }}>
            {product.badge}
          </div>
        )}
        {/* Quick Add overlay */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
          padding: '32px 14px 14px',
          transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.3s',
        }}>
          <button
            onClick={handleAdd}
            style={{
              width: '100%',
              background: added ? '#18c964' : '#E6007E',
              color: '#fff',
              border: 'none',
              padding: '10px 0',
              fontFamily: "'Impact', 'Arial Black', sans-serif",
              fontSize: 14,
              fontWeight: 900,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              borderRadius: 2,
              transition: 'background 0.2s',
            }}
          >
            {added ? '✓ AÑADIDO' : '+ QUICK ADD'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{
          color: '#71717a',
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: 4,
        }}>
          {product.brand}
        </div>
        <div style={{
          color: '#f4f4f5',
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontWeight: 600,
          marginBottom: 8,
          lineHeight: 1.3,
        }}>
          {product.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            color: '#E6007E',
            fontFamily: "'Impact', 'Arial Black', sans-serif",
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: '0.02em',
          }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span style={{
              color: '#52525b',
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              textDecoration: 'line-through',
            }}>
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ProductCard });
