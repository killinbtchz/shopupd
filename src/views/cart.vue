<template>
<<<<<<< HEAD
  <div class="cart-container">
    <h1 class="cart-title">Корзина</h1>

    <!-- Секция товаров в корзине -->
    <div v-if="cartItems.length">
      <div class="cart-items">
        <div class="cart-item" v-for="item in cartItems" :key="item.id">
          <img :src="item.img" :alt="`${item.brand} ${item.model}`" class="item-image" />
          <div class="item-details">
            <h2 class="item-title">{{ item.brand }} - {{ item.model }}</h2>
            <p class="item-price">Цена: {{ item.price }} ₽</p>
          </div>
          <button class="remove-item" @click="removeItem(item)">Удалить</button>
        </div>
      </div>

      <!-- Блок выбора способа доставки -->
      <div class="delivery-section">
        <h2>Способ доставки</h2>
        <div class="delivery-options">
          <label>
            <input type="radio" value="delivery" v-model="deliveryType" /> Доставка
          </label>
          <label>
            <input type="radio" value="pickup" v-model="deliveryType" /> Самовывоз
          </label>
        </div>
        <div v-if="deliveryType === 'delivery'" class="delivery-inputs">
          <input type="text" v-model="deliveryAddress" placeholder="Введите адрес доставки" />
        </div>
        <div v-else-if="deliveryType === 'pickup'" class="delivery-inputs">
          <!-- Первый селектор: выбор страны самовывоза -->
          <select v-model="selectedCountry">
            <option disabled value="">Выберите страну самовывоза</option>
            <option v-for="country in pickupCountries" :key="country" :value="country">{{ country }}</option>
          </select>
          <!-- Второй селектор: выбор пункта самовывоза для выбранной страны -->
          <div v-if="selectedCountry">
            <select v-model="pickupLocation">
              <option disabled value="">Выберите пункт самовывоза</option>
              <option v-for="point in currentPickupPoints" :key="point" :value="point">{{ point }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <p class="total">Итого: {{ totalPrice }} ₽</p>
        <!-- Кнопка Заказать отключается, если корзина пуста -->
        <button class="order-btn" @click="placeOrder" :disabled="cartItems.length === 0">Заказать</button>
      </div>
    </div>
    <div v-else class="empty-cart">
      <p>Ваша корзина пуста.</p>
    </div>

    <!-- Вкладка "Мои заказы" -->
    <div class="orders-section" v-if="orders.length">
      <h2>Мои заказы</h2>
      <div class="order-card" v-for="order in orders" :key="order._id">
        <div class="order-header">
          <span>Заказ от: {{ formatDate(order.createdAt) }}</span>
          <span class="order-status" :class="{'delivered': order.status === 'Доставлено'}">{{ order.status }}</span>
        </div>
        <div class="order-delivery">
          <p v-if="order.deliveryType === 'delivery'">
            Доставка: {{ order.deliveryAddress }}
          </p>
          <p v-else-if="order.deliveryType === 'pickup'">
            Самовывоз: {{ order.pickupLocation }}
          </p>
        </div>
        <div class="order-items">
          <div class="order-item" v-for="item in order.items" :key="item.clothId">
            <img :src="item.img" class="order-item-img" />
            <div class="order-item-info">
              <p>{{ item.brand }} - {{ item.model }}</p>
              <p>Цена: {{ item.price }} ₽</p>
            </div>
          </div>
        </div>
        <div class="order-actions">
          <!-- Если продавец, показываем кнопку "Заказ доставлен" -->
          <button v-if="isSeller && order.status === 'В пути'" class="delivered-btn" @click="markDelivered(order._id)">
            Заказ доставлен
          </button>
          <!-- Если покупатель, показываем кнопку "Отменить заказ" -->
          <button v-if="!isSeller && order.status === 'В пути'" class="cancel-btn" @click="cancelOrder(order._id)">
            Отменить заказ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import dayjs from 'dayjs';
export default {
  data() {
    return {
      cartItems: [],
      orders: [],
      // Поля для способа доставки
      deliveryType: 'delivery',
      deliveryAddress: '',
      // Для самовывоза
      pickupLocation: '',
      selectedCountry: '',
      // Список стран для самовывоза
      pickupCountries: ['Китай', 'Россия', 'Турция', 'Бразилия'],
      // Маппинг стран к спискам адресов (постаматов)
      pickupPointsByCountry: {
        'Китай': ['Постамат в Китае №1, ул. Ли', 'Постамат в Китае №2, ул. Чжан', 'Постамат в Китае №3, ул. Ван'],
        'Россия': ['Постамат в России №1, ул. Пушкина, 5', 'Постамат в России №2, ул. Гагарина, 15', 'Постамат в России №3, ул. Ломоносова, 8'],
        'Турция': ['Постамат в Турции №1, ул. Ататюрка, 10', 'Постамат в Турции №2, ул. Кемаля, 20', 'Постамат в Турции №3, ул. Мустафы, 30'],
        'Бразилия': ['Постамат в Бразилии №1, ул. Сантоса, 100', 'Постамат в Бразилии №2, ул. Круз, 200', 'Постамат в Бразилии №3, ул. Феррейра, 300']
      },
      // Роль пользователя: для продавца значение true
      isSeller: localStorage.getItem('isSeller') === 'true'
    };
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2);
    },
    // Динамический список пунктов самовывоза для выбранной страны
    currentPickupPoints() {
      return this.selectedCountry ? this.pickupPointsByCountry[this.selectedCountry] : [];
    }
  },
  mounted() {
    this.loadCart();
    this.loadOrders();
  },
  methods: {
    async loadCart() {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:3005/cart', {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.cartItems = data.items;
      } catch (error) {
        console.error('Ошибка при получении корзины:', error);
      }
    },
    async removeItem(item) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:3005/cart/${item.clothId}`, {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.loadCart();
      } catch (error) {
        console.error('Ошибка при удалении товара из корзины:', error);
      }
    },
    async placeOrder() {
      if (this.cartItems.length === 0) return;
      // Для доставки: проверяем, что введён адрес
      if (this.deliveryType === 'delivery' && !this.deliveryAddress.trim()) {
        alert('Пожалуйста, введите адрес доставки');
        return;
      }
      // Для самовывоза: проверяем, что выбраны страна и пункт
      if (this.deliveryType === 'pickup') {
        if (!this.selectedCountry) {
          alert('Пожалуйста, выберите страну для самовывоза');
          return;
        }
        if (!this.pickupLocation) {
          alert('Пожалуйста, выберите пункт самовывоза');
          return;
        }
      }
      try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:3005/orders', {
          deliveryType: this.deliveryType,
          deliveryAddress: this.deliveryType === 'delivery' ? this.deliveryAddress : null,
          pickupLocation: this.deliveryType === 'pickup' ? `${this.selectedCountry} - ${this.pickupLocation}` : null
        }, {
          headers: { Authorization: 'Bearer ' + token }
        });
        // После оформления заказа обновляем корзину и список заказов
        await this.loadCart();
        this.loadOrders();
      } catch (error) {
        console.error('Ошибка при оформлении заказа:', error);
      }
    },
    async loadOrders() {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:3005/orders', {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.orders = data;
      } catch (error) {
        console.error('Ошибка при получении заказов:', error);
      }
    },
    async markDelivered(orderId) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:3005/orders/${orderId}/delivered`, {}, {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.loadOrders();
      } catch (error) {
        console.error('Ошибка при обновлении статуса заказа:', error);
      }
    },
    async cancelOrder(orderId) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:3005/orders/${orderId}`, {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.loadOrders();
      } catch (error) {
        console.error('Ошибка при отмене заказа:', error);
      }
    },
    formatDate(date) {
      return dayjs(date).format('DD.MM.YYYY');
    }
  }
};
</script>

<style scoped>
.cart-container {
  max-width: 1200px;
  margin: 30px auto;
  padding: 20px;
  font-family: 'InriaSans', sans-serif;
}
.cart-title {
  font-size: 2.5rem;
  text-align: center;
  color: #3E00ED;
  margin-bottom: 20px;
}
.cart-items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.cart-item {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
}
.item-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 20px;
}
.item-details {
  flex-grow: 1;
}
.item-title {
  font-size: 1.4rem;
  margin-bottom: 10px;
}
.item-price {
  font-size: 1.2rem;
  color: #3E00ED;
}
.remove-item {
  background: transparent;
  border: 2px solid #e74c3c;
  color: #e74c3c;
  border-radius: 8px;
  padding: 8px 12px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.remove-item:hover {
  background: #e74c3c;
  color: #fff;
}
.delivery-section {
  margin: 20px 0;
  padding: 15px;
  background: #f7f7f7;
  border-radius: 8px;
}
.delivery-options {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}
.delivery-options label {
  font-size: 1.1rem;
  cursor: pointer;
}
.delivery-inputs input,
.delivery-inputs select {
  width: 100%;
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-top: 10px;
}
.cart-summary {
  margin-top: 20px;
  text-align: right;
}
.total {
  font-size: 1.6rem;
  color: #3E00ED;
  margin-bottom: 10px;
}
.order-btn {
  padding: 12px 20px;
  background: #3E00ED;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.2s;
}
.order-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
.order-btn:hover:not(:disabled) {
  background: #2a009b;
}
.orders-section {
  margin-top: 40px;
}
.orders-section h2 {
  font-size: 2rem;
  color: #3E00ED;
  margin-bottom: 20px;
}
.order-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
}
.order-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 1.2rem;
}
.order-status {
  font-weight: bold;
}
.order-status.delivered {
  color: green;
}
.order-delivery p {
  font-size: 1.1rem;
  color: #555;
  margin: 5px 0;
}
.order-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.order-item {
  display: flex;
  align-items: center;
  gap: 15px;
}
.order-item-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}
.order-actions {
  margin-top: 15px;
  text-align: right;
}
.delivered-btn, .cancel-btn {
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}
.delivered-btn {
  background: #3E00ED;
  color: #fff;
}
.delivered-btn:hover {
  background: #2a009b;
}
.cancel-btn {
  background: #e74c3c;
  color: #fff;
  margin-right: 10px;
}
.cancel-btn:hover {
  background: #c0392b;
}
</style>
=======
    <div class="cart-container">
      <h1 class="cart-title">Корзина</h1>
      <div v-if="cartItems.length">
        <div class="cart-items">
          <div class="cart-item" v-for="(item, index) in cartItems" :key="item.id">
            <img :src="item.img" :alt="item.brand + ' ' + item.model" class="item-image" />
            <div class="item-details">
              <h2 class="item-title">{{ item.brand }} - {{ item.model }}</h2>
              <p class="item-price">Цена: $ {{ item.price }}</p>
              <div class="quantity-control">
                <button @click="decreaseQuantity(item)">-</button>
                <span>{{ item.quantity }}</span>
                <button @click="increaseQuantity(item)">+</button>
              </div>
            </div>
            <button class="remove-item" @click="removeItem(item)">Удалить</button>
          </div>
        </div>
        <div class="cart-summary">
          <p class="total">Итого: $ {{ totalPrice }}</p>
          <button class="checkout-btn" @click="checkout">Оформить заказ</button>
        </div>
      </div>
      <div v-else class="empty-cart">
        <p>Ваша корзина пуста.</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        cartItems: [] 
      };
    },
    computed: {
      totalPrice() {
        return this.cartItems
          .reduce((sum, item) => sum + item.price * item.quantity, 0)
          .toFixed(2);
      }
    },
    mounted() {
      this.loadCart();
    },
    methods: {
      loadCart() {
        const storedCart = localStorage.getItem('cartItems');
        if (storedCart) {
          this.cartItems = JSON.parse(storedCart);
        }
      },
      updateLocalStorage() {
        localStorage.setItem('cartItems', JSON.stringify(this.cartItems));
      },
      increaseQuantity(item) {
        item.quantity++;
        this.updateLocalStorage();
      },
      decreaseQuantity(item) {
        if (item.quantity > 1) {
          item.quantity--;
        } else {
          this.removeItem(item);
        }
        this.updateLocalStorage();
      },
      removeItem(item) {
        this.cartItems = this.cartItems.filter(cartItem => cartItem.id !== item.id);
        this.updateLocalStorage();
      },
      checkout() {
        alert("Переход к оформлению заказа");
      }
    }
  };
  </script>
  
  <style>
  .cart-container {
    width: 80%;
    margin: 30px auto;
    font-family: 'InriaSans';
  }
  
  .cart-title {
    font-family: 'InknutAntiqua';
    font-size: 40px;
    margin-bottom: 20px;
    text-align: center;
  }
  
  .cart-items {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .cart-item {
    display: flex;
    align-items: center;
    padding: 10px;
    border-bottom: 1px solid #ccc;
  }
  
  .item-image {
    width: 150px;
    height: 150px;
    object-fit: cover;
    margin-right: 20px;
  }
  
  .item-details {
    flex: 1;
  }
  
  .item-title {
    font-size: 24px;
    margin: 0;
  }
  
  .item-price {
    font-size: 20px;
    margin: 5px 0;
  }
  
  .quantity-control {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .quantity-control button {
    width: 30px;
    height: 30px;
    border: 2px solid #777777;
    background-color: white;
    cursor: pointer;
    font-family: 'InriaSans';
  }
  
  .remove-item {
    border: 2px solid #777777;
    background-color: white;
    padding: 5px 10px;
    cursor: pointer;
    font-family: 'InriaSans';
  }
  
  .cart-summary {
    margin-top: 30px;
    text-align: right;
  }
  
  .total {
    font-size: 24px;
    font-family: 'InknutAntiqua';
  }
  
  .checkout-btn {
    border: 2px solid #777777;
    background-color: white;
    padding: 10px 20px;
    font-size: 20px;
    cursor: pointer;
    margin-top: 10px;
    font-family: 'InriaSans';
  }
  
  .empty-cart {
    text-align: center;
    font-size: 20px;
    margin-top: 20px;
  }
  
  @media (max-width: 768px) {
    .cart-item {
      flex-direction: column;
      align-items: flex-start;
    }
    
    .item-image {
      width: 100%;
      height: auto;
      margin-right: 0;
      margin-bottom: 10px;
    }
    
    .cart-summary {
      text-align: center;
    }
  }
  </style>
  
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
