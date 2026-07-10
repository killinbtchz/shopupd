<template>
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
  