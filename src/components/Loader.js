function Loader({ size = 48, type = 'spinner' }) {
  if (type === 'skeleton') {
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ height: 12, borderRadius: 8, background: 'linear-gradient(90deg,#f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%)', backgroundSize: '400% 100%', animation: 'shimmer 1.2s linear infinite' }} />
        <div style={{ height: 200, borderRadius: 16, background: 'linear-gradient(90deg,#f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%)', backgroundSize: '400% 100%', animation: 'shimmer 1.2s linear infinite' }} />
        <style>{`@keyframes shimmer { 0% { background-position: -400% 0 } 100% { background-position: 400% 0 } }`}</style>
      </div>
    );
  }

  const style = {
    display: "inline-block",
    width: size,
    height: size,
    borderRadius: "50%",
    border: "6px solid #e2e8f0",
    borderTopColor: "#1e40af",
    animation: "spin 1s linear infinite",
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "18px" }}>
      <div style={style} />
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default Loader;
