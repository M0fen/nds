
// CartDrawer Component — Never Die Skateboarding
const CartDrawer = ({ open, onClose, items, onRemove, onUpdateQty }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.72)',
          zIndex: 200,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'all' : 'none',
          transition: 'opacity 0.35s',
          backdropFilter: open ? 'blur(3px)' : 'none',
        }}
      />

      {/* Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: 'min(420px, 100vw)',
        background: '#0a0a0b',
        borderLeft: '1.5px solid #E6007E44',
        zIndex: 201,
        display: 'flex',
        flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.38s cubic-bezier(0.32, 0, 0.08, 1)',
        boxShadow: open ? '-8px 0 48px #E6007E22' : 'none',
      }}>

        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #27272a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div>
            <div style={{
              fontFamily: "'Impact', 'Arial Black', sans-serif",
              fontSize: 22,
              color: '#fff',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}>
              TU CARRITO
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              color: '#71717a',
              marginTop: 2,
            }}>
              {items.length} {items.length === 1 ? 'producto' : 'productos'}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1.5px solid #27272a',
              color: '#a1a1aa',
              cursor: 'pointer',
              width: 36,
              height: 36,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#E6007E'; e.currentTarget.style.color = '#E6007E'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#27272a'; e.currentTarget.style.color = '#a1a1aa'; }}
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: items.length ? '16px 24px' : '48px 24px',
        }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🛹</div>
              <div style={{
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                fontSize: 20,
                color: '#52525b',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}>
                CARRITO VACÍO
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                color: '#3f3f46',
                marginTop: 8,
              }}>
                Añade algo antes de que se agote
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {items.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  gap: 14,
                  padding: '14px',
                  background: '#111113',
                  border: '1px solid #27272a',
                  borderRadius: 4,
                }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: 72,
                      height: 72,
                      objectFit: 'cover',
                      borderRadius: 2,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#f4f4f5',
                      marginBottom: 2,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}>
                      {item.name}
                    </div>
                    <div style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      color: '#71717a',
                      marginBottom: 10,
                    }}>
                      {item.brand}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 0, border: '1px solid #27272a', borderRadius: 2 }}>
                        <button
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          style={{
                            background: 'none', border: 'none', color: '#a1a1aa',
                            width: 28, height: 28, cursor: 'pointer', fontSize: 16,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}
                        >−</button>
                        <span style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 13,
                          fontWeight: 700,
                          color: '#fff',
                          minWidth: 24,
                          textAlign: 'center',
                        }}>{item.qty}</span>
                        <button
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          style={{
                            background: 'none', border: 'none', color: '#a1a1aa',
                            width: 28, height: 28, cursor: 'pointer', fontSize: 16,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}
                        >+</button>
                      </div>
                      <span style={{
                        fontFamily: "'Impact', 'Arial Black', sans-serif",
                        fontSize: 18,
                        color: '#E6007E',
                        letterSpacing: '0.02em',
                      }}>
                        ${(item.price * item.qty).toFixed(0)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    style={{
                      background: 'none', border: 'none', color: '#3f3f46',
                      cursor: 'pointer', alignSelf: 'flex-start',
                      fontSize: 16, padding: 2,
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#E6007E'}
                    onMouseLeave={e => e.currentTarget.style.color = '#3f3f46'}
                  >×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{
            padding: '20px 24px',
            borderTop: '1px solid #27272a',
            flexShrink: 0,
          }}>
            {/* Shipping bar */}
            <div style={{ marginBottom: 16 }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                color: '#71717a',
                marginBottom: 6,
              }}>
                <span>Envío gratis desde $5000</span>
                <span style={{ color: total >= 5000 ? '#18c964' : '#71717a' }}>
                  {total >= 5000 ? '¡GRATIS! 🎉' : `$${(5000 - total).toFixed(0)} restantes`}
                </span>
              </div>
              <div style={{ background: '#27272a', borderRadius: 2, height: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(100, (total / 5000) * 100)}%`,
                  background: total >= 5000 ? '#18c964' : '#E6007E',
                  transition: 'width 0.4s',
                }} />
              </div>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                color: '#a1a1aa',
                fontWeight: 600,
              }}>TOTAL</span>
              <span style={{
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                fontSize: 28,
                color: '#fff',
                letterSpacing: '0.02em',
              }}>
                ${total.toFixed(0)}
              </span>
            </div>

            <button style={{
              width: '100%',
              background: '#E6007E',
              color: '#fff',
              border: 'none',
              padding: '16px 0',
              fontFamily: "'Impact', 'Arial Black', sans-serif",
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              borderRadius: 2,
              transition: 'background 0.2s, transform 0.1s',
              boxShadow: '0 4px 24px #E6007E55',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ff1a8c'; e.currentTarget.style.transform = 'scale(1.02)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#E6007E'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              FINALIZAR COMPRA →
            </button>
            <button
              onClick={onClose}
              style={{
                width: '100%',
                background: 'transparent',
                color: '#71717a',
                border: 'none',
                padding: '10px 0',
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                cursor: 'pointer',
                marginTop: 8,
              }}
            >
              Seguir comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
};

Object.assign(window, { CartDrawer });
