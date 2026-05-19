import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Clock, Star, MapPin, ArrowRight, ShieldCheck, Truck, Utensils, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
              <div className="bg-gradient-to-br from-blue-600 to-gray-900 p-2 rounded-xl group-hover:shadow-lg group-hover:shadow-blue-600/30 transition-all duration-300">
                <Utensils className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-black">
                CraveBite
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">How it Works</a>
              <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</a>
              <a href="#restaurants" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Top Restaurants</a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <button onClick={() => navigate('/login')} className="text-gray-700 hover:text-blue-600 font-semibold px-4 py-2 transition-colors">
                Login
              </button>
              <button onClick={() => navigate('/register')} className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2">
                Sign Up
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-blue-600 focus:outline-none p-2 rounded-lg bg-gray-50"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl">
            <div className="px-4 pt-4 pb-8 space-y-3">
              <a href="#how-it-works" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">How it Works</a>
              <a href="#features" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">Features</a>
              <a href="#restaurants" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">Top Restaurants</a>
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col gap-3 px-2">
                <button onClick={() => navigate('/login')} className="w-full text-center text-gray-800 font-bold py-3.5 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  Login
                </button>
                <button onClick={() => navigate('/register')} className="w-full text-center bg-gradient-to-r from-blue-600 to-gray-900 hover:from-blue-700 hover:to-black text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-600/30">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 opacity-20 lg:opacity-60">
          <div className="w-[600px] h-[600px] bg-gradient-to-br from-blue-300 to-gray-300 rounded-full blur-3xl mix-blend-multiply filter"></div>
        </div>
        <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4 opacity-20 lg:opacity-60">
          <div className="w-[500px] h-[500px] bg-gradient-to-tr from-gray-200 to-blue-200 rounded-full blur-3xl mix-blend-multiply filter"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-6 text-center lg:text-left z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-sm mb-8 animate-fade-in-up border border-blue-100 shadow-sm">
                <Truck className="w-4 h-4" />
                <span>Free delivery on your first order!</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                Your favorite food, <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-black relative inline-block">
                  delivered fresh
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-400 opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Discover the best restaurants around you and get your favorite meals delivered straight to your doorstep in minutes. Fast, fresh, and reliable.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-gray-900 hover:from-blue-700 hover:to-black text-white rounded-full font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-2xl hover:shadow-blue-600/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                  Explore Menu
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white text-gray-800 border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50 rounded-full font-bold text-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Use Current Location
                </button>
              </div>

              {/* Stats */}
              <div className="mt-14 flex items-center justify-center lg:justify-start gap-8 border-t border-gray-100 pt-8">
                <div>
                  <p className="text-3xl font-black text-gray-900">10k+</p>
                  <p className="text-sm font-bold text-gray-500 mt-1 uppercase tracking-wider">Restaurants</p>
                </div>
                <div className="w-px h-12 bg-gray-200"></div>
                <div>
                  <p className="text-3xl font-black text-gray-900">5M+</p>
                  <p className="text-sm font-bold text-gray-500 mt-1 uppercase tracking-wider">Happy Customers</p>
                </div>
                <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
                <div className="hidden sm:block">
                  <p className="text-3xl font-black text-gray-900">4.9<span className="text-xl text-gray-400">/5</span></p>
                  <p className="text-sm font-bold text-gray-500 mt-1 uppercase tracking-wider">Overall Rating</p>
                </div>
              </div>
            </div>

            {/* Hero Image/Visual */}
            <div className="lg:col-span-6 mt-20 lg:mt-0 relative hidden md:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto lg:max-w-none">
                {/* Decorative background circle */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-gray-100 rounded-[3rem] transform scale-90 -rotate-6 shadow-inner"></div>
                
                {/* Main floating card */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[2rem] shadow-2xl p-6 border border-gray-100 hover:scale-[1.02] transition-transform duration-500 z-20">
                  <div className="h-56 w-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl mb-6 overflow-hidden relative group cursor-pointer">
                     <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors z-10"></div>
                     <div className="absolute inset-0 flex items-center justify-center text-gray-400 flex-col gap-2">
                       <ShoppingBag className="w-16 h-16 opacity-40 mb-2" />
                       <span className="font-semibold text-gray-500">Delicious Food Image Here</span>
                     </div>
                  </div>
                  <div className="flex justify-between items-start mb-5">
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 mb-1">Spicy Pepperoni Pizza</h3>
                      <p className="text-gray-500 font-medium">Italian Crust, Extra Cheese</p>
                    </div>
                    <div className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-black flex items-center gap-1 shadow-sm">
                      <Star className="w-4 h-4 fill-current" />
                      4.9
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-5 border-t border-gray-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-gray-400 font-bold">$</span>
                      <span className="text-3xl font-black text-gray-900">14.99</span>
                    </div>
                    <button className="bg-gray-900 hover:bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1">
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                {/* Floating badge 1 */}
                <div className="absolute top-24 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 animate-bounce-slow z-30 flex items-center gap-4">
                  <div className="bg-blue-50 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Delivery Time</p>
                    <p className="text-gray-900 font-black text-lg">15-20 min</p>
                  </div>
                </div>

                {/* Floating badge 2 */}
                <div className="absolute bottom-24 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 animate-bounce-slow delay-150 z-30 flex items-center gap-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <ShieldCheck className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Safe Handover</p>
                    <p className="text-gray-900 font-black text-lg">Contactless</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50 relative border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-blue-600 font-black tracking-widest uppercase text-sm mb-4">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              More than just a <br className="hidden md:block" /> delivery service
            </h3>
            <p className="text-xl text-gray-600 font-medium">
              We provide the best experience from the moment you open the app to the first bite of your meal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            {/* Feature 1 - Blue Theme */}
            <div className="group relative">
              <div className="absolute inset-0 bg-blue-50 rounded-[2.5rem] transform group-hover:-translate-y-3 group-hover:scale-[1.02] transition-all duration-300 -z-10"></div>
              <div className="p-10 h-full bg-white rounded-[2.5rem] border border-gray-100 shadow-sm group-hover:-translate-y-3 group-hover:scale-[1.02] group-hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 group-hover:bg-blue-600 group-hover:text-white text-blue-600 shadow-inner">
                  <Truck className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-extrabold text-gray-900 mb-4">Lightning Fast Delivery</h4>
                <p className="text-gray-600 leading-relaxed font-medium">
                  Our advanced routing algorithm ensures your food arrives piping hot. Most deliveries are completed under 30 minutes.
                </p>
              </div>
            </div>

            {/* Feature 2 - Black/Dark Gray Theme */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gray-100 rounded-[2.5rem] transform group-hover:-translate-y-3 group-hover:scale-[1.02] transition-all duration-300 -z-10"></div>
              <div className="p-10 h-full bg-white rounded-[2.5rem] border border-gray-100 shadow-sm group-hover:-translate-y-3 group-hover:scale-[1.02] group-hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 group-hover:bg-gray-900 group-hover:text-white text-gray-900 shadow-inner">
                  <ShieldCheck className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-extrabold text-gray-900 mb-4">Trusted Restaurants</h4>
                <p className="text-gray-600 leading-relaxed font-medium">
                  We handpick our restaurant partners based on strict quality controls, hygiene standards, and customer ratings.
                </p>
              </div>
            </div>

            {/* Feature 3 - Slate Theme */}
            <div className="group relative">
              <div className="absolute inset-0 bg-slate-50 rounded-[2.5rem] transform group-hover:-translate-y-3 group-hover:scale-[1.02] transition-all duration-300 -z-10"></div>
              <div className="p-10 h-full bg-white rounded-[2.5rem] border border-gray-100 shadow-sm group-hover:-translate-y-3 group-hover:scale-[1.02] group-hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 group-hover:bg-slate-700 group-hover:text-white text-slate-700 shadow-inner">
                  <MapPin className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-extrabold text-gray-900 mb-4">Live Order Tracking</h4>
                <p className="text-gray-600 leading-relaxed font-medium">
                  Know exactly where your food is with real-time GPS tracking. Watch your meal's journey from kitchen to couch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-900 z-0"></div>
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-600 blur-[100px] opacity-30 z-0"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-gray-600 blur-[100px] opacity-20 z-0"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
            Ready to satisfy your cravings?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-medium">
            Join thousands of food lovers and start ordering your favorite meals with CraveBite today.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button className="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white rounded-full font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-2xl hover:-translate-y-1 transition-all">
              Download the App
            </button>
            <button className="px-10 py-5 bg-transparent border-2 border-gray-600 hover:border-white text-white hover:bg-white hover:text-gray-900 rounded-full font-bold text-lg transition-all">
              Order on Web
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6 cursor-pointer">
                <div className="bg-gradient-to-br from-blue-600 to-gray-900 p-2 rounded-xl">
                  <Utensils className="h-6 w-6 text-white" />
                </div>
                <span className="font-extrabold text-2xl tracking-tight text-gray-900">
                  CraveBite
                </span>
              </div>
              <p className="text-gray-500 mb-8 leading-relaxed font-medium">
                Delivering joy to your doorsteps, one meal at a time. The fastest and most reliable food delivery platform.
              </p>
              {/* Socials */}
              <div className="flex gap-4">
                {['fb', 'tw', 'ig'].map((social) => (
                  <div key={social} className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-full hover:bg-blue-600 hover:text-white hover:border-blue-600 flex items-center justify-center cursor-pointer transition-all duration-300 text-gray-600 shadow-sm hover:shadow-md hover:-translate-y-1">
                    <span className="font-bold text-sm uppercase">{social}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="font-black text-gray-900 mb-6 text-lg uppercase tracking-wide">Company</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-gray-900 mb-6 text-lg uppercase tracking-wide">Services</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Partner with Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Ride with Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">CraveBite for Business</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-gray-900 mb-6 text-lg uppercase tracking-wide">Legal</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Compliance</a></li>
              </ul>
            </div>
            
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 font-medium text-sm">
              &copy; {new Date().getFullYear()} CraveBite Technologies Inc. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm font-bold text-gray-400">
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Pricing</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Styles for Animations */}
      <style jsx global>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .delay-150 {
          animation-delay: 1.5s;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
