import React from "react";

export default function Layout({ children, currentPageName }) {
  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff' }}>
      {children}
    </div>
  );
}