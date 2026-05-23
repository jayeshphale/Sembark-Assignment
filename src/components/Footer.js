import { memo } from 'react';

function Footer() {
  const style = {
    marginTop: "32px",
    padding: "20px 24px",
    borderRadius: "24px",
    background: "rgba(13,37,63,0.08)",
    color: "#334155",
    textAlign: "center",
  };

  return (
    <footer style={style}>
      Built with React, React Router, MobX, Context API, and Framer Motion.
    </footer>
  );
}

export default memo(Footer);
