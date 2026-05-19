import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[100] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[110] flex flex-col transform transition-transform duration-300 animate-slide-in-right">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Your Cart</h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-500 animate-fade-in-up">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                 <ShoppingBag className="w-12 h-12 text-gray-300" />
              </div>
              <p className="font-bold text-xl text-gray-900">Your cart is empty</p>
              <p className="text-sm font-medium px-4">Looks like you haven't added any delicious food yet.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-6 py-2.5 bg-white border border-gray-200 text-blue-600 rounded-full font-bold hover:border-blue-200 hover:bg-blue-50 transition-colors shadow-sm"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex gap-4 bg-white p-4 rounded-3xl shadow-sm border border-gray-100 animate-fade-in-up">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl flex-shrink-0 border border-gray-50" />
                <div className="flex flex-col flex-1 py-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-gray-900 leading-tight pr-2">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-1 -mr-2 -mt-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-blue-600 font-black mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  
                  <div className="mt-auto flex items-center pt-2">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-1 border border-gray-100">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center bg-white rounded-lg text-gray-600 hover:text-blue-600 shadow-sm transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center bg-white rounded-lg text-gray-600 hover:text-blue-600 shadow-sm transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-white border-t border-gray-100 mt-auto shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col gap-2 mb-6 text-sm font-medium text-gray-500">
               <div className="flex justify-between">
                 <span>Subtotal</span>
                 <span className="text-gray-900 font-bold">${cartTotal.toFixed(2)}</span>
               </div>
               <div className="flex justify-between">
                 <span>Delivery Fee</span>
                 <span className="text-gray-900 font-bold">$2.99</span>
               </div>
            </div>
            <div className="flex justify-between items-center mb-6 pt-4 border-t border-gray-100">
              <span className="text-gray-900 font-extrabold text-lg">Total</span>
              <span className="text-3xl font-black text-blue-600">${(cartTotal + 2.99).toFixed(2)}</span>
            </div>
            <button 
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-gray-900 hover:from-blue-700 hover:to-black text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
            >
              Checkout <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>
  );
};

export default CartDrawer;
