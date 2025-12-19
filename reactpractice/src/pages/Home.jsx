import React from 'react'

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Discover Your Next Adventure ✈️
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          TravelWorld helps you explore beautiful destinations with affordable
          packages, trusted partners, and unforgettable experiences.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/packages" className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-100 transition">
            Explore Packages
          </a>
          <a href="/signup" className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-blue-600 transition">
            Get Started
          </a>
        </div>
      </section>

      {/* TRIP SEARCH */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-8">
          Find Your Perfect Trip 🔍
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-4">
          <input className="border p-3 rounded" placeholder="Destination" />
          <input type="date" className="border p-3 rounded" />
          <input className="border p-3 rounded" placeholder="Budget (₹)" />
          <button className="bg-blue-600 text-white rounded p-3 hover:bg-blue-700 transition">
            Search
          </button>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose TravelWorld? 🌍
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">Affordable Packages</h3>
            <p>Customized travel packages that fit your budget perfectly.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">Trusted Partners</h3>
            <p>Verified hotels, flights, and transport services.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p>We are always here to assist you before and during your trip.</p>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Destinations 📍
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 text-center">
          {["Paris", "Dubai", "Maldives", "Singapore"].map((place, i) => (
            <div key={i} className="border p-6 rounded-xl hover:scale-105 transition cursor-pointer">
              <h3 className="font-semibold">{place}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">
          Best Travel Packages 🧳
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { name: "Beach Holiday", price: "5 Days – ₹30,000" },
            { name: "Mountain Escape", price: "7 Days – ₹45,000" },
            { name: "City Explorer", price: "3 Days – ₹20,000" }
          ].map((pkg, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-lg font-semibold mb-2">{pkg.name}</h3>
              <p className="mb-4">{pkg.price}</p>
              <a href="/booking" className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition">
                Book Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          How It Works 🧭
        </h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="border p-6 rounded-xl">Choose Destination</div>
          <div className="border p-6 rounded-xl">Book Your Package</div>
          <div className="border p-6 rounded-xl">Enjoy Your Trip</div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          <div><h3 className="text-4xl font-bold text-blue-600">10K+</h3><p>Happy Travelers</p></div>
          <div><h3 className="text-4xl font-bold text-blue-600">500+</h3><p>Destinations</p></div>
          <div><h3 className="text-4xl font-bold text-blue-600">2K+</h3><p>Hotels</p></div>
          <div><h3 className="text-4xl font-bold text-blue-600">24/7</h3><p>Support</p></div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          What Our Travelers Say ⭐
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6 border rounded-xl">Amazing service – Rahul</div>
          <div className="p-6 border rounded-xl">Perfect planning – Ananya</div>
          <div className="p-6 border rounded-xl">Best trip ever – Karthik</div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Get Travel Updates 📬</h2>
        <p className="mb-6">Subscribe for offers and travel tips</p>
        <div className="flex justify-center gap-2 max-w-md mx-auto">
          <input className="p-3 rounded text-black w-full" placeholder="Email" />
          <button className="bg-white text-blue-600 px-6 rounded font-semibold">
            Subscribe
          </button>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 text-center bg-gradient-to-r from-green-500 to-emerald-600 text-white">
        <h2 className="text-4xl font-bold mb-4">
          Start Your Journey Today 🌍
        </h2>
        <p className="mb-8">
          Join thousands of travelers who trust TravelWorld.
        </p>
        <a href="/signup" className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold">
          Create Account
        </a>
      </section>

    </div>
  )
}

export default Home
