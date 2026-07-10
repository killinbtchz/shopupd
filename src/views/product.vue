<script>
import axios from 'axios';
import dayjs from 'dayjs';

export default {
  data() {
    return {
      product: null,
      error: null,
      cartItems: [] 
    };
  },
  computed: {
    translations() {
      return {
        sex: {
          Men: 'Мужской',
          Women: 'Женский',
          Unisex: 'Унисекс'
        },
        condition: {
          New: 'Новое',
          Used: 'Б/У'
        },
        country: {
          Russia: 'Россия',
          China: 'Китай',
          Turkey: 'Турция',
          Brazil: 'Бразилия'
        },
        type: {
          'T-SHIRTS': 'Футболка',
          'HOODIES': 'Толстовка',
          'JACKETS': 'Куртка',
          'PANTS': 'Брюки',
          'SNEAKERS': 'Кроссовки'
        }
      };
    }
  },
  methods: {
    async loadProduct() {
      const id = this.$route.params.id;
      try {
        const response = await axios.get('http://localhost:3005/clothes', {
          params: { _id: id }
        });
        if (response.data && response.data.length > 0) {
          this.product = response.data[0];
        } else {
          this.error = 'Товар не найден';
        }
      } catch (error) {
        console.error('Ошибка при загрузке товара:', error);
        this.error = 'Ошибка при загрузке товара';
      }
    },
    formatDate(date) {
      return dayjs(date).format('DD.MM.YYYY');
    },
    translate(field, value) {
      return this.translations[field]?.[value] || value;
    },
    async loadCart() {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          this.cartItems = [];
          return;
        }
        const { data } = await axios.get('http://localhost:3005/cart', {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.cartItems = data.items;
      } catch (error) {
        console.error('Ошибка при получении корзины:', error);
      }
    },
    async addToCart(item) {
      try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:3005/cart', {
          clothId: item._id,
          brand: item.brand,
          model: item.model,
          price: item.price,
          img: item.img
        }, {
          headers: { Authorization: 'Bearer ' + token }
        });
        await this.loadCart();
      } catch (error) {
        console.error('Ошибка при добавлении в корзину', error);
      }
    },
    isInCart(item) {
      return this.cartItems.some(cartItem => cartItem.clothId === item._id);
    },
    goToCart() {
      this.$router.push('/cart');
    },
    goToAuthor(authorId) {
      const token = localStorage.getItem('token');
      if (token) {
        this.$router.push({ name: 'users', params: { id: authorId } });
      } else {
        this.$router.push({ name: 'login' });
      }
    }
  },
  mounted() {
    this.loadProduct();
    this.loadCart();
  }
};
</script>

<template>
  <div class="product-container">
    <div v-if="error">
      <p class="text-danger">{{ error }}</p>
    </div>

    <div v-else-if="product" class="product-wrapper">
      <div class="product-image">
        <img :src="product.img" alt="Product image" class="product-img" />
      </div>

      <div class="product-info">
        <h2 class="product-title">{{ product.brand }} - {{ product.model }}</h2>
        <h2 class="product-type">{{ translate('type', product.type) }}</h2>
        <p class="product-price">{{ product.price }} ₽</p>
        <p class="product-prop">
          <strong>Размер:</strong> {{ product.size }}
        </p>
        <p class="product-prop">
          <strong>Состояние:</strong> {{ translate('condition', product.condition) }}
        </p>
        <p class="product-prop">
          <strong>Пол:</strong> {{ translate('sex', product.sex) }}
        </p>
        <p class="product-prop">
          <strong>Страна:</strong> {{ translate('country', product.country) }}
        </p>
        <p>
          <strong>Автор (почта):</strong>
          <template v-if="product.author">
            <a href="#" @click.prevent="goToAuthor(product.author._id)">
              {{ product.author.email }}
            </a>
          </template>
          <span v-else>Неизвестный автор</span>
        </p>
        <button 
          v-if="!isInCart(product)" 
          class="btn btn-primary cart-button" 
          @click.stop="addToCart(product)">
          Купить
        </button>
        <button 
          v-else 
          class="btn btn-secondary cart-button" 
          @click.stop="goToCart">
          Перейти в корзину
        </button>
      </div>
    </div>

    <div v-if="product" class="product-description">
      <h3>Описание</h3>
      <p>{{ product.description }}</p>
    </div>

    <div v-else>
      <p>Загрузка товара...</p>
    </div>
  </div>
</template>

<style scoped>
.product-container {
  max-width: 1200px;
  margin: 30px auto;
  font-family: 'InriaSans', sans-serif;
}

.product-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
}

.product-image {
  flex: 1 1 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.product-img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}

.product-info {
  flex: 1 1 400px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.product-title {
  font-size: 1.6rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.product-type {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 10px;
  color: #646363;
}

.product-price {
  font-size: 2rem;
  color: #000000;
  margin-bottom: 10px;
}

.product-prop {
  margin: 0;
  margin-bottom: 6px;
  font-size: 1.5rem;
}

.cart-button {
  width: 50%;
  margin-top: 10px;
  border-radius: 6px;
  font-size: 30px;
}

.product-description {
  margin-top: 10px;
}

.product-description h3 {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>
