<script>
import axios from 'axios';

export default {
  data() {
    return {
      user: null,
      error: null,
      listings: [], // объявления (товары) пользователя
      reviews: [],  // список отзывов для данного пользователя

      // Состояние формы отзыва для конкретного товара
      activeReviewProductId: null,
      activeReviewRating: null,
      activeReviewText: ''
    };
  },
  computed: {
    // Средняя оценка (если нет отзывов, возвращаем null)
    averageRating() {
      if (!this.reviews.length) return null;
      const sum = this.reviews.reduce((acc, rev) => acc + rev.rating, 0);
      return (sum / this.reviews.length).toFixed(2);
    }
  },
  methods: {
<<<<<<< HEAD
=======
    // Загрузка данных пользователя
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
    async loadUser() {
      try {
        const response = await axios.get(`http://localhost:3005/users/${this.$route.params.id}`);
        this.user = response.data;
      } catch (err) {
        console.error('Ошибка при загрузке пользователя:', err);
        this.error = 'Ошибка загрузки данных пользователя';
      }
    },
    // Загрузка объявлений пользователя
    async loadListings() {
      try {
        const response = await axios.get('http://localhost:3005/clothes');
        this.listings = response.data.filter(
          listing => listing.author && listing.author._id === this.$route.params.id
        );
      } catch (error) {
        console.error('Ошибка при загрузке объявлений:', error);
      }
    },
    // Загрузка отзывов пользователя
    async loadReviews() {
      try {
        const response = await axios.get('http://localhost:3005/reviews', {
          params: { userId: this.$route.params.id }
        });
        this.reviews = response.data;
      } catch (error) {
        console.error('Ошибка при загрузке отзывов:', error);
      }
    },
    // Открыть форму отзыва
    openReviewForm(listing) {
      this.activeReviewProductId = listing._id;
      this.activeReviewRating = null;
      this.activeReviewText = '';
    },
    // Отмена формы
    cancelReviewForm() {
      this.activeReviewProductId = null;
      this.activeReviewRating = null;
      this.activeReviewText = '';
    },
    // Отправить отзыв
    async submitReviewForProduct(listing) {
      if (!this.activeReviewRating) {
        alert('Выберите оценку');
        return;
      }
      if (!this.activeReviewText.trim()) {
        alert('Введите текст отзыва');
        return;
      }
      try {
        await axios.post('http://localhost:3005/reviews', {
          userId: this.$route.params.id, // чей аккаунт
          productId: listing._id,        // ID товара
          productTitle: `${listing.brand} - ${listing.model}`,
          rating: this.activeReviewRating,
          review: this.activeReviewText
        }, {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token')
          }
        });
        this.cancelReviewForm();
        this.loadReviews();
      } catch (error) {
        console.error('Ошибка при отправке отзыва:', error);
        alert('Ошибка при отправке отзыва');
      }
    }
  },
  mounted() {
    this.loadUser();
    this.loadListings();
    this.loadReviews();
<<<<<<< HEAD
  },
  computed: {
  // Средняя оценка (если нет отзывов, возвращаем null)
  averageRating() {
    if (!this.reviews.length) return null;
    const sum = this.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    return (sum / this.reviews.length).toFixed(2);
  },
  currentUserId() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      return decoded.id; // предполагается, что при создании токена вы передавали поле id
    } catch (error) {
      console.error('Ошибка декодирования токена:', error);
      return null;
    }
  }
}


=======
  }
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
};
</script>

<template>
  <div>
    <!-- HERO-СЕКЦИЯ (как на главной) -->
    <div class="hero-user">
      <div class="hero-overlay"></div>
      <div class="hero-text">
        <h1>{{ user ? user.name : 'Профиль пользователя' }}</h1>
        <p v-if="user">{{ user.email }}</p>
        <p v-if="averageRating !== null">
          Средняя оценка: {{ averageRating }}
        </p>
      </div>
    </div>

    <!-- ОСНОВНОЙ КОНТЕЙНЕР: 2 КОЛОНКИ (слева user info, справа объявления) -->
    <div class="content-container">
      <!-- Левая колонка: Информация о пользователе -->
      <div class="left-column">
        <h2>Информация о пользователе</h2>
        <div v-if="user" class="user-details">
<<<<<<< HEAD
          <p><strong>Почта:</strong> {{ user.email }}</p>
=======
          <p><strong>Email:</strong> {{ user.email }}</p>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
          <p v-if="user.name"><strong>Имя:</strong> {{ user.name }}</p>
          <p v-if="user.phone"><strong>Телефон:</strong> {{ user.phone }}</p>
          <p v-if="user.address"><strong>Адрес:</strong> {{ user.address }}</p>
        </div>
        <div v-else>
          <p>Загрузка...</p>
        </div>
      </div>

      <!-- Правая колонка: Объявления -->
      <div class="right-column">
        <h2>Объявления</h2>
        <div v-if="listings.length" class="listings-grid">
          <div v-for="listing in listings" :key="listing._id" class="listing-card">
            <img :src="listing.img" alt="Изображение товара" class="listing-img" />
            <h5 class="listing-title">
              {{ listing.brand }} - {{ listing.model }}
            </h5>
<<<<<<< HEAD
            <button
              v-if="currentUserId !== listing.author._id"
              @click="openReviewForm(listing)"
              class="btn btn-custom"
            >
              Оставить отзыв
            </button>



=======
            <button @click="openReviewForm(listing)" class="btn btn-custom">
              Оставить отзыв
            </button>

>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
            <!-- Форма отзыва для конкретного товара -->
            <div v-if="activeReviewProductId === listing._id" class="review-form">
              <p>Выберите оценку (от 1 до 10):</p>
              <div class="rating-scale">
                <button
                  v-for="n in 10"
                  :key="n"
                  @click="activeReviewRating = n"
                  class="btn rating-btn"
                >
                  {{ n }}
                </button>
              </div>
              <p v-if="activeReviewRating">Оценка: {{ activeReviewRating }}</p>
              <textarea
                v-model="activeReviewText"
                placeholder="Введите ваш отзыв"
              ></textarea>
              <div class="review-buttons">
                <button
                  @click="submitReviewForProduct(listing)"
                  class="btn btn-submit"
<<<<<<< HEAD
                  :disabled="!activeReviewRating"
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
                >
                  Отправить
                </button>
                <button @click="cancelReviewForm" class="btn btn-cancel">
                  Отмена
                </button>
              </div>
            </div>
          </div>
        </div>
        <p v-else>Нет объявлений</p>
      </div>
    </div>

    <!-- СЕКЦИЯ ОТЗЫВОВ (ниже, на всю ширину) -->
    <div class="reviews-section">
      <h2>Отзывы</h2>
      <div v-if="reviews.length" class="reviews-grid">
        <div v-for="review in reviews" :key="review._id" class="review-card">
          <p>
            <strong>{{ review.reviewerName }}</strong> оставил(а) отзыв на товар:
            <router-link
              :to="{ name: 'product', params: { id: review.productId } }"
              class="product-link"
            >
              {{ review.productTitle }}
            </router-link>
          </p>
          <p><strong>Оценка:</strong> {{ review.rating }}</p>
          <p><strong>Отзыв:</strong> {{ review.review }}</p>
        </div>
      </div>
      <p v-else>Нет отзывов</p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inria+Sans&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Inria Sans', sans-serif;
}

/* HERO-СЕКЦИЯ */
.hero-user {
  position: relative;
  width: 100%;
  height: 400px;
  background: url('/src/assets/user-hero.jpg') no-repeat center center/cover;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 50px;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
}
.hero-text {
  position: relative; /* чтобы текст был поверх overlay */
  color: #fff;
  text-align: center;
  z-index: 2;
  text-shadow: -1px -1px 0 #000, 1px -1px 0 #000,
               -1px 1px 0 #000, 1px 1px 0 #000;
}
.hero-text h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}
.hero-text p {
  font-size: 1.3rem;
}

/* ДВУХКОЛОНОЧНАЯ РАЗМЕТКА ДЛЯ ОСНОВНОГО КОНТЕНТА */
.content-container {
  display: grid;
  grid-template-columns: 1fr 2fr; /* Левая колонка уже, правая шире */
  gap: 20px;
  max-width: 1200px; 
  margin: 0 auto; 
  padding: 0 20px 40px; 
}

/* ЛЕВАЯ КОЛОНКА: ИНФОРМАЦИЯ О ПОЛЬЗОВАТЕЛЕ */
.left-column {
  background: #fff;
  border: 2px solid #ccc;
  border-radius: 10px;
  padding: 20px;
}
.left-column h2 {
  margin-bottom: 15px;
  font-size: 1.8rem;
  text-transform: uppercase;
}
.user-details p {
  font-size: 1.1rem;
  margin-bottom: 10px;
}

/* ПРАВАЯ КОЛОНКА: ОБЪЯВЛЕНИЯ */
.right-column {
  background: #fff;
  border: 2px solid #ccc;
  border-radius: 10px;
  padding: 20px;
}
.right-column h2 {
  margin-bottom: 15px;
  font-size: 1.8rem;
  text-transform: uppercase;
  text-align: center;
}

/* Сетка карточек объявлений */
.listings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.listing-card {
  border: 2px solid #ddd;
  border-radius: 10px;
  background-color: #fff;
  padding: 15px;
  transition: transform 0.3s ease;
}
.listing-card:hover {
  transform: scale(1.02);
}
.listing-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 6px;
}
.listing-title {
  margin-top: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  text-transform: uppercase;
}

/* Кнопки */
.btn {
  cursor: pointer;
  font-weight: bold;
  text-transform: uppercase;
  transition: 0.3s;
  border: 2px solid #3E00ED;
  background-color: transparent;
  color: #3E00ED;
  padding: 8px 15px;
  display: inline-block;
}
.btn:hover {
  background-color: #3E00ED;
  color: #fff;
}
.btn-custom {
  margin-top: 10px;
}

/* Форма отзыва */
.review-form {
  margin-top: 15px;
  background: #f9f9f9;
  border: 1px solid #aaa;
  padding: 10px;
  border-radius: 4px;
}
.rating-scale {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 10px;
}
.rating-btn {
  border: 2px solid #3E00ED;
  background-color: #fff;
  color: #3E00ED;
  padding: 5px 10px;
  font-weight: bold;
  text-transform: uppercase;
  transition: 0.3s;
}
.rating-btn:hover {
  background-color: #3E00ED;
  color: #fff;
}
textarea {
  width: 100%;
  min-height: 80px;
  border-radius: 4px;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
}
.review-buttons {
  display: flex;
  gap: 10px;
}
.btn-submit,
.btn-cancel {
  border: 2px solid #3E00ED;
  background-color: #fff;
  color: #3E00ED;
  padding: 5px 15px;
  font-weight: bold;
  text-transform: uppercase;
}
.btn-submit:hover,
.btn-cancel:hover {
  background-color: #3E00ED;
  color: #fff;
}

/* СЕКЦИЯ ОТЗЫВОВ (НА ВСЮ ШИРИНУ) */
.reviews-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 40px;
}
.reviews-section h2 {
  font-size: 1.8rem;
  text-transform: uppercase;
  margin-bottom: 20px;
  text-align: center;
}

/* Сетка карточек отзывов */
.reviews-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.review-card {
  border: 2px solid #ddd;
  border-radius: 10px;
  background-color: #fff;
  padding: 15px;
  transition: transform 0.3s ease;
}
.review-card:hover {
  transform: scale(1.02);
}
.product-link {
  font-weight: bold;
  color: #3E00ED;
  text-decoration: none;
}
.product-link:hover {
  text-decoration: underline;
}

/* Адаптивность */
@media (max-width: 992px) {
  .content-container {
    grid-template-columns: 1fr; /* При средней ширине экрана колонки идут одна под другой */
  }
  .left-column, .right-column {
    margin-bottom: 20px;
  }
}
@media (max-width: 768px) {
  .hero-user {
    height: 300px;
  }
  .hero-text h1 {
    font-size: 2rem;
  }
  .hero-text p {
    font-size: 1rem;
  }
}
</style>
