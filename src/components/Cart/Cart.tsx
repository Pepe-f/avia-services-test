import React from 'react';
import type { Service } from '../../shared/types';
import { formatPrice } from '../../lib/utils/formatPrice';
import styles from './Cart.module.css';

interface CartProps {
  items: Service[];
  totalPrice: number;
  onRemoveItem: (serviceId: string) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({
  items,
  totalPrice,
  onRemoveItem,
  onCheckout,
}) => {
  if (items.length === 0) {
    return (
      <aside className={styles.cart}>
        <h2 className={styles.title}>Ваш заказ</h2>
        <div className={styles.empty}>
          <p>Вы пока не добавили услуги</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className={styles.cart}>
      <h2 className={styles.title}>Ваш заказ</h2>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.itemInfo}>
              <div className={styles.itemDetails}>
                <p className={styles.itemName}>{item.name}</p>
              </div>
            </div>
            <div className={styles.itemActions}>
              <span className={styles.itemPrice}>
                {formatPrice(item.price)}
              </span>
              <button
                className={styles.removeButton}
                onClick={() => onRemoveItem(item.id)}
              >
                X
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.divider} />

      <div className={styles.total}>
        <span className={styles.totalLabel}>Итого:</span>
        <span className={styles.totalPrice}>{formatPrice(totalPrice)}</span>
      </div>

      <button className={styles.checkoutButton} onClick={onCheckout}>
        Оформить заказ
      </button>
    </aside>
  );
};
