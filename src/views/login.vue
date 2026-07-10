<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: '',
      password: '',
      error: null,
    };
  },
  methods: {
    async login() {
      try {
        const response = await axios.post('http://localhost:3005/login', {
          email: this.email,
          password: this.password,
        });
        localStorage.setItem('token', response.data.token);
        this.$router.push({ name: 'account' }); 
      } catch (err) {
        console.error('Ошибка при логине:', err);
        this.error = err.response && err.response.data && err.response.data.message
          ? err.response.data.message
          : 'Ошибка при входе';
      }
    },
  },
};
</script>

<template>
  <div class="login-page">
    <div class="image-container">
      <!-- Фоновое изображение, аналогичное главной странице -->
      <img class="login-bg" src="/src/assets/temp.jpg" alt="background">
      <div class="centered-login">
        <div class="login-card">
          <h2>Вход в аккаунт</h2>
          <form @submit.prevent="login">
            <div class="form-group">
              <label for="email">Почта</label>
              <input 
                type="email" 
                id="email" 
                v-model="email" 
                placeholder="Введите вашу почту" 
                required>
            </div>
            <div class="form-group">
              <label for="password">Пароль</label>
              <input 
                type="password" 
                id="password" 
                v-model="password" 
                placeholder="Введите ваш пароль" 
                required>
            </div>
            <button type="submit" class="btn btn-custom">Войти</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  font-family: 'InriaSans';
}

/* Аналог контейнера с изображением на главной */
.image-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  margin-bottom: 0;
}

.login-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Центрирование формы входа */
.centered-login {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

/* Оформление карточки логина */
.login-card {
  background-color: rgba(255, 255, 255, 0.95);
  border: 2px solid #685a41;
  border-radius: 10px;
  padding: 30px;
  text-align: center;
}

.login-card h2 {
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

/* Кнопка в том же стиле, что и на главной */
.btn-custom {
  background-color: #685a41;
  border: 2px solid #685a41;
  color: #ffffff;
  padding: 10px 40px;
  margin: 0;
  font-size: 1.2rem;
  text-transform: uppercase;
  transition: all 0.3s ease;
  text-shadow: none;
}

.btn-custom:hover {
  background-color: transparent;
  color: #000000;
}

/* Адаптивные стили */
@media (max-width: 768px) {
  .login-card h2 {
    font-size: 2rem;
  }
  .btn-custom {
    font-size: 1rem;
    padding: 8px 16px;
  }
}

@media (max-width: 576px) {
  .login-card h2 {
    font-size: 1.5rem;
  }
  .btn-custom {
    font-size: 0.9rem;
    padding: 6px 12px;
  }
}
</style>
