<script>
import axios from 'axios';
<<<<<<< HEAD
import dayjs from 'dayjs';
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088

export default {
  data() {
    return {
      product: null,
      error: null,
<<<<<<< HEAD
      cartItems: [] // состояние корзины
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
=======
      
    };
  },
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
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
<<<<<<< HEAD
    },
    // Форматирование даты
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
        // Обновляем состояние корзины после добавления товара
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
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
    }
  },
  mounted() {
    this.loadProduct();
<<<<<<< HEAD
    this.loadCart();
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
  }
};
</script>

<template>
  <div class="product-container">
    <!-- Если есть ошибка, выводим её -->
    <div v-if="error">
      <p class="text-danger">{{ error }}</p>
    </div>

    <!-- Если товар загружен, показываем карточку -->
    <div v-else-if="product" class="product-wrapper">
      <!-- Левая часть: изображение -->
      <div class="product-image">
        <img :src="product.img" alt="Product image" class="product-img" />
      </div>

      <!-- Правая часть: информация о товаре -->
      <div class="product-info">
        <h2 class="product-title">{{ product.brand }} - {{ product.model }}</h2>
<<<<<<< HEAD
        <h2 class="product-type">{{ translate('type', product.type) }}</h2>
=======
        <h2 class="product-type">{{ product.type }}</h2>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
        <p class="product-price">{{ product.price }} ₽</p>
        <p class="product-prop">
          <strong>Размер:</strong> {{ product.size }}
        </p>
        <p class="product-prop">
<<<<<<< HEAD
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
        <!-- Кнопка добавления в корзину с условием: если товара нет в корзине, то "Купить", иначе "Перейти в корзину" -->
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
=======
          <strong>Состояние:</strong> {{ product.condition }}
        </p>
        <p class="product-prop">
          <strong>Пол:</strong> {{ product.sex }}
        </p>
        <p class="product-prop">
          <strong>Страна:</strong> {{ product.country }}
        </p>
        <p>
          <strong>Автор (email):</strong>
          <template v-if="product.author">
            <router-link :to="{ name: 'users', params: { id: product.author._id } }">
              {{ product.author.email }}
            </router-link>
          </template>
          <span v-else>Неизвестный автор</span>
        </p>
        <button class="btn btn-primary cart-button">В корзину</button>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
      </div>
    </div>

    <!-- Блок "Описание" выводим только если product загружен -->
    <div v-if="product" class="product-description">
      <h3>Описание</h3>
      <p>{{ product.description }}</p>
    </div>

    <!-- Если товар ещё не загрузился, выводим сообщение -->
    <div v-else>
      <p>Загрузка товара...</p>
    </div>
  </div>
</template>

<<<<<<< HEAD
<style scoped>
/* Контейнер для всего контента */
.product-container {
  max-width: 1200px;
  margin: 30px auto;
  font-family: 'InriaSans', sans-serif;
}

/* Обёртка, делим на две колонки: слева картинка, справа информация */
.product-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
}

/* Левая колонка (изображение) */
.product-image {
  flex: 1 1 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Картинка */
.product-img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}

/* Правая колонка (информация) */
.product-info {
  flex: 1 1 400px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

/* Название товара */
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

/* Цена */
.product-price {
  font-size: 2rem;
  color: #000000;
  margin-bottom: 10px;
}

/* Характеристики */
.product-prop {
  margin: 0;
  margin-bottom: 6px;
  font-size: 1.5rem;
}

/* Кнопка "В корзину" */
.cart-button {
  width: 50%;
  margin-top: 10px;
  border-radius: 6px;
  font-size: 30px;
}

/* Блок "Описание" */
.product-description {
  margin-top: 10px;
}

.product-description h3 {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>
=======
  
  <style scoped>
  /* Контейнер для всего контента */
  .product-container {
    max-width: 1200px;
    margin: 30px auto;
    font-family: 'InriaSans', sans-serif;
  }
  
  /* Обёртка, делим на две колонки: слева картинка, справа информация */
  .product-wrapper {
    display: flex;
    flex-wrap: wrap; /* чтобы на узких экранах переносилось */
    gap: 20px;
    margin-bottom: 30px;
  }
  
  /* Левая колонка (изображение) */
  .product-image {
    flex: 1 1 300px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  /* Картинка */
  .product-img {
    max-width: 100%;
    height: auto;
    border-radius: 6px;
  }
  
  /* Правая колонка (информация) */
  .product-info {
    flex: 1 1 400px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  
  /* Название товара */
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
  
  /* Цена */
  .product-price {
    font-size: 2rem;
    color: #000000;
    margin-bottom: 10px;
  }
  
  /* Характеристики */
  .product-prop {
    margin: 0;
    margin-bottom: 6px;
    font-size: 1.5rem;
  }
  
  /* Кнопка "В корзину" */
  .cart-button {
    width: 40%;
    margin-top: 10px;
    margin-left: 0px;
    border-radius: 6px;
    font-size: 40px;
  }
  
  /* Блок "Описание" */
  .product-description {
    margin-top: 10px;
  }
  
  .product-description h3 {
    font-size: 1.3rem;
    font-weight: bold;
    margin-bottom: 10px;
  }
  
  .product-description ul {
    list-style-type: disc;
    margin-left: 20px;
    padding-left: 0;
  }
  
  .product-description li {
    margin-bottom: 5px;
  }
  </style>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
