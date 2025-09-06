import React from 'react';

export default function Header() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <h1>Little Lemon</h1>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#booking">Booking</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
