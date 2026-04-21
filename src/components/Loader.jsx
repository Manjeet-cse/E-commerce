export default function Loader() {
  return (
    <div className="product-grid">
      {Array(8).fill(0).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-image"></div>
          <div className="skeleton-body">
            <div className="skeleton skeleton-line w-40"></div>
            <div className="skeleton skeleton-line w-80"></div>
            <div className="skeleton skeleton-line w-60" style={{ marginTop: 'auto' }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}
