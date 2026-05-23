import { useState, useEffect, memo } from 'react';

function CategoryFilter({ categories, selectedCategories, onToggleCategory, onClear, loading }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const check = () => setOpen(window.innerWidth > 720);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const panelStyle = {
    position: "sticky",
    top: "120px",
    alignSelf: "start",
    padding: "24px",
    borderRadius: "28px",
    background: "#ffffff",
    boxShadow: "0 18px 50px rgba(15, 23, 42, 0.08)",
    minWidth: "260px",
    maxHeight: "calc(100vh - 160px)",
    overflowY: "auto",
  };

  const headingStyle = {
    margin: 0,
    marginBottom: "18px",
    fontSize: "1.15rem",
    fontWeight: 800,
    color: "#0f172a",
  };

  const categoryStyle = (active) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #e2e8f0",
    color: active ? "#0b2340" : "#475569",
    fontWeight: active ? 700 : 500,
  });

  const buttonStyle = {
    marginTop: "18px",
    width: "100%",
    border: "none",
    borderRadius: "999px",
    background: "#1e40af",
    color: "white",
    cursor: "pointer",
    padding: "12px",
    fontWeight: 700,
  };

  return (
    <aside style={panelStyle} aria-label="Category filters">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={headingStyle}>Refine by category</h2>
        <button aria-expanded={open} onClick={() => setOpen(s => !s)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#1e40af', fontWeight: 700 }}>
          {open ? 'Collapse' : 'Expand'}
        </button>
      </div>
      {!open ? null : (
        <>
          {loading ? (
            <p style={{ color: "#64748b" }}>Loading categories...</p>
          ) : (
            categories.map((category) => {
              const active = selectedCategories.includes(category.id);
              return (
                <label key={category.id} style={categoryStyle(active)}>
                  <span>{category.name}</span>
                  <input
                    aria-label={`Toggle ${category.name}`}
                    type="checkbox"
                    checked={active}
                    onChange={() => onToggleCategory(category.id)}
                  />
                </label>
              );
            })
          )}
          <button style={buttonStyle} onClick={onClear}>
            Clear filters
          </button>
        </>
      )}
    </aside>
  );
}

export default memo(CategoryFilter);
