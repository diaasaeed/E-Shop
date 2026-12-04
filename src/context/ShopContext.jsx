import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useAuthFlow } from './AuthFlowContext';

const ShopContext = createContext(null);

const INITIAL_CART_ITEMS = [
  {
    id: 1,
    name: 'Tailored Sand Linen Shirt',
    variant: 'Sand · Size L',
    price: 145,
    qty: 1,
    img: '/img/linen-shirt.jpg',
  },
  {
    id: 2,
    name: 'Wireless Pro Headphones',
    variant: 'Matte Black',
    price: 240,
    qty: 1,
    img: '/img/wireless-headphones.jpg',
  },
  {
    id: 3,
    name: 'Classic Leather Sneakers',
    variant: 'White · EU 42',
    price: 215,
    qty: 1,
    img: '/img/leather-sneakers.jpg',
  },
];

function guessProductMeta(name) {
  const lower = (name || '').toLowerCase();
  if (lower.includes('headphone') || lower.includes('earbud'))
    return { price: 240, img: '/img/wireless-headphones.jpg', variant: 'Matte Black' };
  if (lower.includes('espresso'))
    return { price: 450, img: '/img/espresso-maker.jpg', variant: 'Brushed Steel' };
  if (lower.includes('watch') || lower.includes('chronograph'))
    return { price: 440, img: '/img/home-0.png', variant: 'Midnight Strap' };
  if (lower.includes('sneaker') || lower.includes('runner'))
    return { price: 215, img: '/img/leather-sneakers.jpg', variant: 'White · EU 42' };
  if (lower.includes('coffee') || lower.includes('bean'))
    return { price: 65, img: '/img/coffee-beans.jpg', variant: '250g Whole Bean' };
  if (lower.includes('olive'))
    return { price: 84, img: '/img/olive-oil.jpg', variant: '500ml Cold-Pressed' };
  if (lower.includes('denim'))
    return { price: 265, img: '/img/denim-jacket.jpg', variant: 'Indigo · Size L' };
  if (lower.includes('hoodie') || lower.includes('polo'))
    return { price: 195, img: '/img/polo-shirt.jpg', variant: 'Charcoal · Size L' };
  return { price: 145, img: '/img/linen-shirt.jpg', variant: 'Standard Edition' };
}

export function ShopProvider({ children }) {
  const [cartItems, setCartItems] = useState(INITIAL_CART_ITEMS);
  const [discountRate, setDiscountRate] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState({
    fulfillment: 'delivery',
    label: 'Home · Al Olaya, Riyadh',
    shipping: 25,
    notes: '',
  });
  const { showToast } = useAuthFlow();

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  const discount = useMemo(
    () => Math.round(subtotal * discountRate),
    [subtotal, discountRate]
  );

  const addToCart = useCallback(
    (name = 'Item', qty = 1, details = {}) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.name.toLowerCase() === name.toLowerCase());
        if (existing) {
          return prev.map((i) => (i.id === existing.id ? { ...i, qty: i.qty + qty } : i));
        }
        const meta = guessProductMeta(name);
        return [
          ...prev,
          {
            id: Date.now() + Math.random(),
            name,
            variant: details.variant || meta.variant,
            price: details.price ?? meta.price,
            qty,
            img: details.img || meta.img,
          },
        ];
      });
      showToast(`${name} added to cart`, 'add_shopping_cart');
    },
    [showToast]
  );

  const updateCartQty = useCallback((id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  }, []);

  const removeCartItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setDiscountRate(0);
    setPromoCode('');
  }, []);

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        discount,
        discountRate,
        setDiscountRate,
        promoCode,
        setPromoCode,
        checkoutAddress,
        setCheckoutAddress,
        addToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
