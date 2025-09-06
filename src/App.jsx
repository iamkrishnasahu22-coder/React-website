import React from 'react';
import Header from './component/Header';
import Footer from './component/Footer';
import BookingForm from './component/BookingForm';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <section className="booking-section">
          <h2>Reserve a Table</h2>
          <BookingForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}
