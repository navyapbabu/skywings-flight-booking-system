import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { PlaneTakeoff, Home as HomeIcon, Plane, BookOpen } from 'lucide-react'
import './App.css'

// Import Pages
import Home from './pages/Home';
import Flights from './pages/Flights';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        {/* Navbar */}
        <nav className="bg-blue-900 text-white shadow-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <PlaneTakeoff className="h-8 w-8 group-hover:rotate-12 transition-transform" />
                <span className="text-2xl font-black tracking-tight">SkyWings</span>
              </Link>
              <div className="flex items-center space-x-1 md:space-x-4">
                <Link to="/" className="flex items-center hover:bg-blue-800 px-3 py-2 rounded-lg font-bold transition-all">
                  <HomeIcon className="h-4 w-4 mr-1 hidden md:block" /> Home
                </Link>
                <Link to="/flights" className="flex items-center hover:bg-blue-800 px-3 py-2 rounded-lg font-bold transition-all">
                  <Plane className="h-4 w-4 mr-1 hidden md:block" /> Flights
                </Link>
                <Link to="/my-bookings" className="flex items-center hover:bg-blue-800 px-3 py-2 rounded-lg font-bold transition-all">
                  <BookOpen className="h-4 w-4 mr-1 hidden md:block" /> My Bookings
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/book/:flightId" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
             <div className="flex justify-center space-x-2 mb-4">
                <PlaneTakeoff className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">SkyWings</span>
             </div>
             <p className="text-gray-400 mb-6">Your premium partner for seamless flight bookings around the globe.</p>
             <div className="border-t border-gray-800 pt-8 text-sm text-gray-500">
                &copy; 2026 SkyWings Flight Booking System. All rights reserved.
             </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
