import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ background: '#ddd', padding: '10px' }}>
      <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
      <Link to="/about" style={{ marginRight: '10px' }}>About</Link>
      <Link to="/gallery" style={{ marginRight: '10px' }}>Gallery</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
