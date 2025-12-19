import React from 'react'

function About() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-center">
        About TravelWorld ✈️
      </h1>

      <p className="text-lg mb-6 text-center">
        TravelWorld is your trusted travel partner, helping you explore
        beautiful destinations across the globe with comfort, safety,
        and unforgettable experiences.
      </p>

      {/* Mission */}
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Our Mission 🌍</h2>
        <p>
          Our mission is to make travel easy, affordable, and enjoyable for
          everyone. We believe traveling opens minds, creates memories,
          and connects cultures.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Why Choose Us? ⭐</h2>
        <ul className="list-disc pl-6">
          <li>Affordable and customized travel packages</li>
          <li>Trusted partners and verified destinations</li>
          <li>24/7 customer support</li>
          <li>Easy booking and secure payments</li>
        </ul>
      </section>

      {/* Services */}
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Our Services 🧳</h2>
        <ul className="list-disc pl-6">
          <li>Domestic & International Tour Packages</li>
          <li>Hotel and Flight Bookings</li>
          <li>Honeymoon & Family Trips</li>
          <li>Group Tours & Corporate Travel</li>
        </ul>
      </section>

      {/* Vision */}
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Our Vision ✨</h2>
        <p>
          To become one of the most loved and reliable travel platforms
          by delivering exceptional travel experiences worldwide.
        </p>
      </section>

      {/* Call to Action */}
      <div className="text-center mt-8">
        <p className="text-lg mb-3">
          Ready to start your journey with us?
        </p>
        <a
          href="/packages"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Explore Packages
        </a>
      </div>
    </div>
  )
}

export default About
