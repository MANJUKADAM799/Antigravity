import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, PlusCircle, TrendingUp, ShoppingBag, LayoutList, Edit2, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuItems, setMenuItems] = useState([]);
  const [pendingOrders, setPendingOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', category: '' });

  const API_URL = 'http://localhost:8000/api/menu-items';
  const ORDERS_API_URL = 'http://localhost:8000/api/restaurant/orders';
  const UPDATE_STATUS_URL = 'http://localhost:8000/api/orders';

  useEffect(() => {
    fetchMenuItems();
    fetchPendingOrders();
    // In a real app, you would set up a polling interval or WebSocket here
  }, []);

  const fetchMenuItems = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const data = await res.json();
        setMenuItems(data);
      }
    } catch (err) {
      console.error("Failed to fetch menu items", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingOrders = async () => {
    try {
      const res = await fetch(ORDERS_API_URL);
      if (res.ok) {
        const data = await res.json();
        setPendingOrders(data);
      }
    } catch (err) {
      console.error("Failed to fetch pending orders", err);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${UPDATE_STATUS_URL}/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        // Remove from pending list
        setPendingOrders(pendingOrders.filter(o => o.id !== orderId));
      } else {
        console.warn("Backend failed to update status.");
      }
    } catch (err) {
      console.error("Error updating order status", err);
      // Fallback UI update
      setPendingOrders(pendingOrders.filter(o => o.id !== orderId));
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData({ name: '', price: '', category: '' });
    setIsFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setFormData({ name: item.name, price: item.price, category: item.category });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category
    };

    try {
      if (editingId) {
        // UPDATE
        await fetch(`${API_URL}/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // CREATE
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }
      fetchMenuItems();
      closeForm();
    } catch (err) {
      console.error("Error saving item", err);
      // Fallback UI update
      if (!editingId) {
         setMenuItems([...menuItems, { id: Date.now(), ...payload }]);
      } else {
         setMenuItems(menuItems.map(m => m.id === editingId ? { id: editingId, ...payload } : m));
      }
      closeForm();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if(res.ok) {
         fetchMenuItems();
      }
    } catch (err) {
      console.error("Error deleting item", err);
      // Fallback UI update
      setMenuItems(menuItems.filter(m => m.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-black tracking-tight cursor-pointer" onClick={() => navigate('/')}>
              CraveBite <span className="text-blue-600 font-black">Partner</span>
            </h1>
            <div className="flex items-center gap-6">
              <span className="text-sm font-medium text-gray-600 hidden sm:block">Welcome, {user?.name || 'Restaurant'}</span>
              <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-red-500 transition-colors">
                <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
           <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manage Your Business</h2>
           <button 
             onClick={openAddForm}
             className="bg-gradient-to-r from-blue-600 to-gray-900 hover:from-blue-700 hover:to-black text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
           >
             <PlusCircle className="w-4 h-4" /> Add Menu Item
           </button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><ShoppingBag className="w-6 h-6" /></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pending Orders</p>
                <p className="text-3xl font-black text-gray-900">{pendingOrders.length}</p>
              </div>
           </div>
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-2xl"><TrendingUp className="w-6 h-6" /></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Revenue</p>
                <p className="text-3xl font-black text-gray-900">$0.00</p>
              </div>
           </div>
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><LayoutList className="w-6 h-6" /></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Active Menu Items</p>
                <p className="text-3xl font-black text-gray-900">{menuItems.length}</p>
              </div>
           </div>
        </div>

        {/* Incoming Orders Panel */}
        {pendingOrders.length > 0 && (
          <div className="mb-10 animate-fade-in-up">
            <h3 className="text-xl font-extrabold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-6 h-6 text-orange-500" /> Incoming Orders
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingOrders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-3xl shadow-md border border-orange-100 hover:shadow-lg transition-shadow relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-orange-400"></div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase">Order #{order.id}</p>
                      <p className="text-sm font-medium text-gray-400">{new Date(order.created_at).toLocaleTimeString()}</p>
                    </div>
                    <span className="font-black text-lg text-blue-600">${order.total_price.toFixed(2)}</span>
                  </div>
                  
                  <div className="space-y-2 mb-6">
                    {order.items && order.items.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="font-medium text-gray-700">
                          <span className="font-bold text-blue-600 mr-1">{item.quantity}x</span> 
                          {item.item_name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleUpdateOrderStatus(order.id, 'Rejected')}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 py-2.5 rounded-xl font-bold transition-colors"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                    <button 
                      onClick={() => handleUpdateOrderStatus(order.id, 'Accepted')}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl font-bold shadow-md shadow-green-500/20 transition-all hover:-translate-y-0.5"
                    >
                      <CheckCircle className="w-4 h-4" /> Accept
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add/Edit Form Overlay */}
        {isFormOpen && (
          <div className="mb-10 bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-blue-100 animate-fade-in-up">
            <h3 className="text-xl font-extrabold text-gray-900 mb-6">{editingId ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
              <div className="md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Item Name</label>
                <input required name="name" value={formData.name} onChange={handleInputChange} type="text" className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" placeholder="e.g. Classic Burger" />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <input required name="category" value={formData.category} onChange={handleInputChange} type="text" className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" placeholder="e.g. Mains" />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Price ($)</label>
                <input required name="price" value={formData.price} onChange={handleInputChange} type="number" step="0.01" min="0" className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" placeholder="0.00" />
              </div>
              <div className="md:col-span-1 flex gap-2">
                <button type="button" onClick={closeForm} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-bold transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold shadow-md transition-colors">{editingId ? 'Save' : 'Create'}</button>
              </div>
            </form>
          </div>
        )}

        {/* Menu Items Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-900">Current Menu</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-sm">
                  <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider">Item Name</th>
                  <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr><td colSpan="4" className="px-6 py-10 text-center text-gray-500 font-medium">Loading menu items...</td></tr>
                ) : menuItems.length === 0 ? (
                  <tr><td colSpan="4" className="px-6 py-10 text-center text-gray-500 font-medium">No menu items found. Add one above!</td></tr>
                ) : (
                  menuItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900">{item.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-800">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-black text-gray-900">
                        ${item.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => openEditForm(item)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RestaurantDashboard;
