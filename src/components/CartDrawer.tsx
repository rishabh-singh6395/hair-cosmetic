import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShieldCheck, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import api from '../services/api';
import toast from 'react-hot-toast';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'review' | 'confirmed'>('review');
  const [orderId, setOrderId] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.00;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const orderItemsObj = cartItems.map(item => ({
        product: item.product.id || item.product._id,
        name: item.product.name,
        price: item.product.price,
        image: item.product.primaryImage,
        quantity: item.quantity,
        size: item.size
      }));

      const shippingAddress = {
        address: '123 Luxury Way',
        city: 'London',
        postalCode: 'EC1A 1BB',
        country: 'United Kingdom'
      };

      const { data } = await api.post('/orders', {
        orderItems: orderItemsObj,
        shippingAddress,
        paymentMethod: 'Credit Card'
      });

      if (data.success && data.order) {
        setCheckoutStep('confirmed');
        setOrderId(data.order._id);
      } else {
        toast.error('Checkout failed. Please try again.');
        setIsCheckingOut(false);
      }
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Checkout failed');
      setIsCheckingOut(false);
    }
  };

  const handleFinishCheckout = () => {
    onClearCart();
    setIsCheckingOut(false);
    setCheckoutStep('review');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            id="cart-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface-bright z-50 flex flex-col shadow-2xl border-l border-editorial"
          >
            {/* Header */}
            <div className="p-6 border-b border-editorial flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="text-[10px] font-bold tracking-editorial text-primary uppercase">SHOPPING BAG ({cartItems.length})</h2>
              </div>
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="text-primary hover:text-secondary transition-colors cursor-pointer p-1"
                aria-label="Close Shopping Bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {isCheckingOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  {checkoutStep === 'review' ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="font-serif text-lg tracking-wide">CONNECTING TO SECURE GATEWAY...</p>
                      <p className="text-[9px] font-bold tracking-editorial text-secondary uppercase">Aura Encryption Standard • 256-bit SSL</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="space-y-6 py-8"
                    >
                      <div className="w-16 h-16 bg-surface text-primary rounded-full flex items-center justify-center mx-auto border border-editorial">
                        <ShieldCheck className="w-8 h-8" />
                      </div>
                      <h3 className="font-serif text-2xl tracking-tight text-primary">RITUAL CONFIRMED</h3>
                      <p className="text-xs text-on-surface-variant font-serif leading-relaxed">
                        Thank you for choosing Luminous Hair. Your formulation has been registered and is preparing for dispatch in our London clinical laboratory.
                      </p>
                      <div className="bg-surface p-4 border border-editorial space-y-2 rounded-none">
                        <p className="text-[8px] font-bold tracking-super text-secondary uppercase">ORDER REFERENCE</p>
                        <p className="font-bold tracking-editorial text-sm text-primary">{orderId}</p>
                      </div>
                      <button
                        id="finish-checkout-btn"
                        onClick={handleFinishCheckout}
                        className="w-full bg-primary text-surface py-4 text-[10px] font-bold tracking-super hover:bg-on-surface-variant transition-colors cursor-pointer rounded-none"
                      >
                        CONTINUE SHOPPING
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <ShoppingBag className="w-10 h-10 text-on-surface-variant opacity-40 stroke-[1.25]" />
                  <p className="font-serif text-xl italic text-secondary tracking-wide">Your bag is empty</p>
                  <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed font-serif">
                    Every luminous hair ritual begins with a single selection. Experience our clinical shampoo formulations to restore luxury to your care.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-primary text-surface px-8 py-3.5 text-[10px] font-bold tracking-super hover:bg-on-surface-variant transition-colors cursor-pointer rounded-none border border-primary"
                  >
                    EXPLORE COLLECTION
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex space-x-4 pb-6 border-b border-editorial"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-24 bg-surface-dim rounded-none overflow-hidden flex-shrink-0 border border-editorial">
                        <img
                          src={item.product.primaryImage}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Product details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-[10px] font-bold tracking-editorial text-primary uppercase pr-2">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-primary hover:text-red-600 transition-colors p-0.5 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[9px] font-bold tracking-editorial text-secondary uppercase mt-1">
                            {item.product.subCategory}
                          </p>
                          <p className="text-[10px] font-bold tracking-editorial text-on-surface-variant uppercase mt-1">
                            Size: {item.size}
                          </p>
                        </div>

                        {/* Quantity and Price */}
                        <div className="flex justify-between items-center mt-3">
                          <div className="flex items-center border border-editorial rounded-none bg-surface overflow-hidden">
                            <button
                              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="px-2 py-1 text-on-surface-variant hover:text-primary hover:bg-surface-dim transition-colors cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-[10px] font-bold tracking-editorial text-primary">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-on-surface-variant hover:text-primary hover:bg-surface-dim transition-colors cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <span className="text-[10px] font-bold tracking-editorial text-primary">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer with Subtotal (only if not empty and not in confirmed state) */}
            {cartItems.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="p-6 border-t border-editorial-strong bg-surface space-y-4">
                <div className="space-y-2 text-[10px]">
                  <div className="flex justify-between text-secondary font-bold tracking-editorial uppercase">
                    <span>SUBTOTAL</span>
                    <span className="font-bold text-primary">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-secondary font-bold tracking-editorial uppercase">
                    <span>CLINICAL SHIPPING</span>
                    <span className="font-bold text-primary">
                      {shipping === 0 ? 'COMPLIMENTARY' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-primary font-bold tracking-editorial uppercase border-t border-editorial pt-3 text-xs">
                    <span>ESTIMATED TOTAL</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  id="checkout-trigger-btn"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-primary text-surface py-4 text-[10px] font-bold tracking-super hover:bg-on-surface-variant transition-all cursor-pointer flex items-center justify-center space-x-2 rounded-none border border-primary"
                >
                  <span>PROCEED TO SECURE CHECKOUT</span>
                </button>
                <p className="text-[9px] font-bold tracking-editorial text-center text-secondary uppercase">
                  Orders over $50 qualify for complimentary courier delivery.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
