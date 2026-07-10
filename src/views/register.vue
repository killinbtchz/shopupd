<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: '',
      password: '',
      confirmPassword: '',
      country: '',
      error: null,
      success: null
    };
  },
  methods: {
    async createUser() {
      // Сначала проверяем, что пароли совпадают
      if (this.password !== this.confirmPassword) {
        this.error = 'Пароли не совпадают';
        return;
      }
      if (!this.country) {
        this.error = 'Выберите страну регистрации';
        return;
      }
      try {
        await axios.post('/user', {
          email: this.email,
          password: this.password,
          country: this.country
        });
        this.success = 'Регистрация прошла успешно';
        this.error = null;
      } catch (err) {
        console.error('Ошибка при регистрации:', err);
        this.error = 'Пользователь с такой почтой уже существует';
      }
    }
  }
};
</script>

<template>
  <div class="register-page">
    <div class="image-container">
      <img class="register-bg" src="/src/assets/fashion.jpg" alt="background">
      <div class="centered-register">
        <div class="register-card">
          <h2>Регистрация</h2>
          <form @submit.prevent="createUser">
            <div class="form-group">
              <label for="email">Почта</label>
              <input
                type="email"
                id="email"
                v-model="email"
                placeholder="Введите вашу почту"
                required
              >
            </div>
            <div class="form-group">
              <label for="password">Пароль</label>
              <input
                type="password"
                id="password"
                v-model="password"
                placeholder="Введите ваш пароль"
                required
              >
            </div>
            <div class="form-group">
              <label for="confirmPassword">Подтвердите пароль</label>
              <input
                type="password"
                id="confirmPassword"
                v-model="confirmPassword"
                placeholder="Повторите пароль"
                required
              >
            </div>
            <div class="form-group">
              <label for="country">Страна регистрации</label>
              <select id="country" v-model="country" required>
                <option value="" disabled>Выберите страну</option>
                <option value="Россия">Россия</option>
                <option value="Бразилия">Бразилия</option>
                <option value="Турция">Турция</option>
                <option value="Китай">Китай</option>
              </select>
            </div>
            <!-- Блок для отображения ошибки или успешного сообщения -->
            <div v-if="error" class="error-message">
              {{ error }}
            </div>
            <div v-if="success" class="success-message">
              {{ success }}
            </div>
            <button type="submit" class="btn btn-custom">Зарегистрироваться</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  font-family:'DejaVuSerif', Arial, sans-serif;
}

/* Аналог контейнера с изображением на главной */
.image-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  margin-bottom: 0;
}

.register-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Центрирование формы регистрации */
.centered-register {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

/* Оформление карточки регистрации */
.register-card {
  background-color: rgba(255, 255, 255, 0.95);
  border: 2px solid #685a41;
  border-radius: 10px;
  padding: 30px;
  text-align: center;
}

.register-card h2 {
  margin-bottom: 20px;
  font-size: 2.5rem;
  color: #000000;
}

/* Стили для полей формы */
.form-group {
  margin-bottom: 20px;
  text-align: left;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #000000;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 2px solid #000000;
  border-radius: 5px;
  font-size: 1rem;
}

/* Сообщение об ошибке */
.error-message {
  color: red;
  margin-bottom: 20px;
}

/* Кнопка в том же стиле, что и на главной и странице логина */
.btn-custom {
  background-color: #685a41;
  border: 2px solid #685a41;
  color: #ffffff;
  padding: 10px 40px;
  font-size: 1.1rem;
  margin: 0;
  text-transform: uppercase;
  transition: all 0.3s ease;
  text-shadow: none;
}

.btn-custom:hover {
  background-color: transparent;
  color: #000000;
}
.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.success-message {
  color: green;
  margin-bottom: 10px;
}

/* Адаптивные стили */
@media (max-width: 768px) {
  .register-card h2 {
    font-size: 2rem;
  }
  .btn-custom {
    font-size: 1rem;
    padding: 8px 16px;
  }
}

@media (max-width: 576px) {
  .register-card h2 {
    font-size: 1.5rem;
  }
  .btn-custom {
    font-size: 0.9rem;
    padding: 6px 12px;
  }
}
</style>
