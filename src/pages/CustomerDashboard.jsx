import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Search, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';

const mockRestaurants = [
  { id: 1, name: "Burger Station", category: "American", rating: 4.8, deliveryTime: "15-25", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "Sushi Master", category: "Japanese", rating: 4.9, deliveryTime: "30-40", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800" },
  { id: 3, name: "Napoli Pizza", category: "Italian", rating: 4.7, deliveryTime: "20-30", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800" },
  { id: 4, name: "Green Bowl", category: "Healthy", rating: 4.6, deliveryTime: "10-20", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800" },
  { id: 5, name: "Taco Fiesta", category: "Mexican", rating: 4.5, deliveryTime: "15-25", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800" },
  { id: 6, name: "Spice Route", category: "Indian", rating: 4.8, deliveryTime: "35-45", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800" },
];

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-black tracking-tight cursor-pointer" onClick={() => navigate('/')}>
              CraveBite
            </h1>
            <div className="flex items-center gap-6">
              <span className="text-sm font-medium text-gray-600 hidden sm:block">Welcome, {user?.name || 'Customer'}</span>
              <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-red-500 transition-colors">
                <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header and Search/Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Browse Local Flavors</h2>
            <p className="text-gray-500 font-medium">Discover top-rated restaurants around you</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-3">
            <div className="relative flex-1 md:w-80">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 focus:border-blue-600 focus:ring-blue-600 rounded-2xl text-gray-900 placeholder-gray-400 font-medium transition-all shadow-sm focus:outline-none focus:ring-2"
                placeholder="Search restaurants or food..."
              />
            </div>
            <button className="bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-200 p-3 rounded-2xl transition-all shadow-sm hover:shadow-md">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Grid of Restaurants */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;
