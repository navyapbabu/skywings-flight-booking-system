import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, PlaneTakeoff } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if(source && destination) {
       navigate(`/flights?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}`);
    }
  };


  return (
    <div className="flex flex-col min-h-full">
      {/* Hero Section */}
      <div className="relative bg-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="currentColor"/>
              <path d="M-20,100 Q40,-20 120,100 Z" fill="rgba(255,255,255,0.1)"/>
            </svg>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Explore the World with SkyWings
          </h1>
          <p className="text-xl md:text-2xl font-light mb-10 max-w-3xl mx-auto text-blue-100">
            Find the best flights at the lowest prices. Your journey begins here.
          </p>
          
          {/* Search Box */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-6 text-gray-800">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">From</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-400 bg-white"
                    placeholder="Departure City"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div className="flex-1 relative">
                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">To</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-400 bg-white"
                    placeholder="Destination City"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-200 flex items-center justify-center"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Search Flights
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900">Why Choose SkyWings?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-sm text-center transform transition hover:-translate-y-2 duration-300">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6">
                <PlaneTakeoff className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Extensive Network</h3>
              <p className="text-gray-500">Connect to hundreds of destinations worldwide with our partner airlines.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm text-center transform transition hover:-translate-y-2 duration-300">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 text-orange-600 mb-6">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Best Prices</h3>
              <p className="text-gray-500">We constantly track and update our prices to ensure you get the best deal possible.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm text-center transform transition hover:-translate-y-2 duration-300">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Flexible Booking</h3>
              <p className="text-gray-500">Change your dates or cancel your trip with our flexible booking options.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
