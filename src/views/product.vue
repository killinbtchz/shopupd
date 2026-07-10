<script>
import axios from 'axios';

export default {
  data() {
    return {
      product: null,
      error: null,
      
    };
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
    }
  },
  mounted() {
    this.loadProduct();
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
        <h2 class="product-type">{{ product.type }}</h2>
        <p class="product-price">{{ product.price }} ₽</p>
        <p class="product-prop">
          <strong>Размер:</strong> {{ product.size }}
        </p>
        <p class="product-prop">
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