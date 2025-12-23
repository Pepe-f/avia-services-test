import type { FC } from 'react';
import { useCart } from '../../lib/hooks/useCart';
import { Header } from '../Header/Header';
import { ServiceList } from '../ServiceList/ServiceList';
import { services } from '../../shared/data/services';
import { Cart } from '../Cart/Cart';
import styles from './App.module.css';
import { formatPrice } from '../../lib/utils/formatPrice';

export const App: FC = () => {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    totalPrice,
    clearCart,
    isInCart,
  } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Добавьте услуги в заказ');
      return;
    }
    alert(
      `Заказ оформлен!\n\nВыбрано услуг: ${
        cartItems.length
      }\nСумма: ${formatPrice(totalPrice)}`
    );
    clearCart();
  };

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <div className={styles.content}>
          <ServiceList
            services={services}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
            isInCart={isInCart}
          />
        </div>

        <aside className={styles.sidebar}>
          <Cart
            items={cartItems}
            totalPrice={totalPrice}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
          />
        </aside>
      </main>
    </div>
  );
};
