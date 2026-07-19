import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import api from '../../services/api';
import { Product } from '../../types';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';

export const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({
    name: '',
    brand: 'LUMINOUS',
    category: 'shampoo',
    subCategory: '',
    description: '',
    price: 0,
    countInStock: 0,
    primaryImage: '',
    benefits: [],
    keyIngredients: []
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data.products ? data.products : data);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);
    try {
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setCurrentProduct({ ...currentProduct, primaryImage: data });
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productId = currentProduct.id || (currentProduct as any)._id;
      if (productId) {
        // Update logic (assuming PUT /products/:id)
        const { data } = await api.put(`/products/${productId}`, currentProduct);
        const updated = data.product || data;
        setProducts(products.map(p => 
          (p.id === productId || (p as any)._id === productId) ? updated : p
        ));
        toast.success('Product updated');
      } else {
        // Create logic
        const { data } = await api.post('/products', currentProduct);
        setProducts([...products, data.product || data]);
        toast.success('Product created');
      }
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        setProducts(products.filter(p => p.id !== id && (p as any)._id !== id));
        toast.success('Product deleted');
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-serif font-bold italic tracking-widest text-primary uppercase">Products</h2>
          <p className="text-[10px] text-secondary tracking-widest mt-1 uppercase">Manage inventory</p>
        </div>
        <button
          onClick={() => {
            setCurrentProduct({ name: '', price: 0, countInStock: 0, primaryImage: '', category: 'shampoo' });
            setShowModal(true);
          }}
          className="bg-primary text-white px-4 py-2 flex items-center space-x-2 text-[10px] font-bold tracking-super uppercase hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="bg-white border border-surface-container overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-surface-dim/30 border-b border-surface-container">
                <tr>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Image</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Name</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Price</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Category</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Stock</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {products.map((product) => (
                  <tr key={product.id || (product as any)._id} className="hover:bg-surface-dim/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-10 h-12 bg-surface-container overflow-hidden">
                        <img src={product.primaryImage} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-bold text-primary uppercase">{product.name}</td>
                    <td className="px-6 py-4 text-xs font-mono text-secondary">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-[10px] uppercase text-secondary">{product.category}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-1 ${product.countInStock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.countInStock} IN STOCK
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button 
                        onClick={() => {
                          setCurrentProduct(product);
                          setShowModal(true);
                        }}
                        className="text-primary hover:text-primary/70 cursor-pointer"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id || (product as any)._id)}
                        className="text-red-500 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-surface-container shadow-2xl p-6">
            <h3 className="text-lg font-serif font-bold italic tracking-widest text-primary uppercase mb-6 border-b border-surface-container pb-4">
              {currentProduct.id || (currentProduct as any)._id ? 'Edit Product' : 'Add New Product'}
            </h3>
            
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold tracking-super text-primary mb-1 uppercase">Name</label>
                  <input type="text" required value={currentProduct.name} onChange={(e) => setCurrentProduct({...currentProduct, name: e.target.value})} className="w-full p-2 border border-surface-container text-xs focus:border-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-super text-primary mb-1 uppercase">Price</label>
                  <input type="number" required value={currentProduct.price} onChange={(e) => setCurrentProduct({...currentProduct, price: Number(e.target.value)})} className="w-full p-2 border border-surface-container text-xs focus:border-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-super text-primary mb-1 uppercase">Stock</label>
                  <input type="number" required value={currentProduct.countInStock} onChange={(e) => setCurrentProduct({...currentProduct, countInStock: Number(e.target.value)})} className="w-full p-2 border border-surface-container text-xs focus:border-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-super text-primary mb-1 uppercase">Category</label>
                  <input type="text" required value={currentProduct.category} onChange={(e) => setCurrentProduct({...currentProduct, category: e.target.value})} className="w-full p-2 border border-surface-container text-xs focus:border-primary focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold tracking-super text-primary mb-1 uppercase">Image Upload</label>
                <div className="flex items-center space-x-4">
                  <div className="flex-1 relative">
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" id="image-upload" />
                    <label htmlFor="image-upload" className="w-full p-3 border-2 border-dashed border-surface-container hover:border-primary flex items-center justify-center cursor-pointer transition-colors text-secondary text-xs">
                      {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><ImageIcon className="w-4 h-4 mr-2" /> Click to upload image</>}
                    </label>
                  </div>
                  {currentProduct.primaryImage && (
                    <div className="w-12 h-12 bg-surface-container">
                      <img src={currentProduct.primaryImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold tracking-super text-primary mb-1 uppercase">Description</label>
                <textarea required rows={4} value={currentProduct.description} onChange={(e) => setCurrentProduct({...currentProduct, description: e.target.value})} className="w-full p-2 border border-surface-container text-xs focus:border-primary focus:outline-none"></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-6 border-t border-surface-container">
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 border border-surface-container text-[10px] font-bold tracking-super uppercase text-secondary hover:text-primary transition-colors cursor-pointer">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary text-white text-[10px] font-bold tracking-super uppercase hover:bg-primary/90 transition-colors cursor-pointer">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};
