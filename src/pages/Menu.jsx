import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Plus, Star, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Mock data to simulate API response
const mockRestaurantsData = {
  1: { name: "Burger Station", category: "American", rating: 4.8, deliveryTime: "15-25", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200" },
  2: { name: "Sushi Master", category: "Japanese", rating: 4.9, deliveryTime: "30-40", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=1200" },
  3: { name: "Napoli Pizza", category: "Italian", rating: 4.7, deliveryTime: "20-30", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=1200" },
  4: { name: "Green Bowl", category: "Healthy", rating: 4.6, deliveryTime: "10-20", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1200" },
  5: { name: "Taco Fiesta", category: "Mexican", rating: 4.5, deliveryTime: "15-25", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=1200" },
  6: { name: "Spice Route", category: "Indian", rating: 4.8, deliveryTime: "35-45", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1200" },
};

const mockMenuData = {
  1: [
    { id: 101, name: "Classic Cheeseburger", description: "Juicy beef patty with melted cheddar, lettuce, tomato, and house sauce.", price: 8.99, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=600" },
    { id: 102, name: "Bacon Double Smash", description: "Two smashed patties, crispy bacon, American cheese, caramelized onions.", price: 12.99, image: "https://images.unsplash.com/photo-1594212691516-069e8f41a414?auto=format&fit=crop&q=80&w=600" },
    { id: 103, name: "Truffle Fries", description: "Crispy fries tossed in truffle oil and parmesan cheese.", price: 5.49, image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&q=80&w=600" },
  ],
  // fallback for others
  default: [
    { id: 901, name: "Chef's Special Bowl", description: "A delicious combination of our finest ingredients prepared fresh today.", price: 14.99, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600" },
    { id: 902, name: "Signature Appetizer", description: "The perfect start to your meal, served with a tangy dip.", price: 7.99, image: "https://images.unsplash.com/photo-1541592102781-c84dfc652aa8?auto=format&fit=crop&q=80&w=600" },
    { id: 903, name: "Premium Drink", description: "Refreshing handcrafted beverage.", price: 3.99, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&q=80&w=600" }
  ]
};

const Menu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartCount, toggleCart } = useCart();
  
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setRestaurant(mockRestaurantsData[id] || mockRestaurantsData[1]);
      setMenuItems(mockMenuData[id] || mockMenuData.default);
      setLoading(false);
    }, 600);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      {/* Top Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-bold transition-colors">
              <ArrowLeft className="w-5 h-5" /> Back
            </button>
            <div className="flex items-center gap-4">
              <button onClick={toggleCart} className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-white animate-fade-in-up">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Restaurant Header */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/40 z-10"></div>
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute bottom-0 left-0 w-full z-20 p-6 sm:p-8 bg-gradient-to-t from-gray-900 to-transparent">
           <div className="max-w-7xl mx-auto">
             <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-black uppercase tracking-wider rounded-full mb-3">
               {restaurant.category}
             </span>
             <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2 tracking-tight">{restaurant.name}</h1>
             <div className="flex flex-wrap items-center gap-4 text-gray-200 text-sm font-medium">
               <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                 <Star className="w-4 h-4 text-yellow-400 fill-current" /> {restaurant.rating} Rating
               </div>
               <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                 <Clock className="w-4 h-4" /> {restaurant.deliveryTime} min
               </div>
             </div>
           </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-8 tracking-tight">Full Menu</h2>
        
        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map(item => (
            <div key={item.id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow flex gap-4">
               <img src={item.image} alt={item.name} className="w-28 h-28 object-cover rounded-2xl flex-shrink-0" />
               <div className="flex flex-col flex-1">
                 <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">{item.name}</h3>
                 <p className="text-xs text-gray-500 font-medium line-clamp-2 mb-3 leading-relaxed">{item.description}</p>
                 <div className="mt-auto flex justify-between items-center">
                   <span className="text-lg font-black text-gray-900">${item.price.toFixed(2)}</span>
                   <button 
                     onClick={() => addToCart(item)}
                     className="bg-gray-100 hover:bg-blue-600 text-gray-900 hover:text-white p-2 rounded-xl transition-colors shadow-sm group"
                   >
                     <Plus className="w-5 h-5 transition-transform group-active:scale-90" />
                   </button>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Menu;
