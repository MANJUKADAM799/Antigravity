import React from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors z-10"></div>
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        {/* Category Tag */}
        <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
          <span className="text-xs font-black text-gray-900 uppercase tracking-wide">{restaurant.category}</span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-extrabold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">{restaurant.name}</h3>
          <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-lg">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-bold">{restaurant.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 text-gray-500 text-sm font-medium mb-6">
          <Clock className="w-4 h-4 text-gray-400" />
          <span>{restaurant.deliveryTime} min</span>
        </div>
        
        <div className="mt-auto pt-4 border-t border-gray-100">
          <button 
            onClick={() => navigate(`/restaurant/${restaurant.id}`)}
            className="w-full flex items-center justify-center gap-2 bg-gray-50 group-hover:bg-blue-600 text-gray-900 group-hover:text-white py-3 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm group-hover:shadow-blue-600/25"
          >
            View Menu <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
