export default function Toast({ toast }) {
  return (
    <div style={{
      position: 'fixed', bottom: 28, left: '50%',
      transform: `translateX(-50%) translateY(${toast.show ? 0 : 100}px)`,
      background: '#1B5E20', color: 'white',
      padding: '12px 26px', borderRadius: 30,
      fontSize: '0.88rem', fontWeight: 500, zIndex: 500,
      transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
      boxShadow: '0 8px 28px rgba(0,0,0,0.18)',
      display: 'flex', alignItems: 'center', gap: 8,
      whiteSpace: 'nowrap', pointerEvents: 'none'
    }}>
      ✓ {toast.message}
    </div>
  )
}
