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
<<<<<<< HEAD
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
=======
  <div
    class="d-flex flex-column min-vh-100"
    style="background-color: #f8f9fc; font-family: 'Work Sans', 'Noto Sans', sans-serif; overflow-x: hidden;"
  >
    <div class="d-flex flex-column flex-grow-1">
      <form @submit.prevent="login" class="d-flex justify-content-center py-5 px-4" style="flex: 1;">
        <div class="d-flex flex-column py-5 mx-auto" style="width: 512px; max-width: 512px;">
          <h1 class="px-4 pt-5 pb-3" style="font-size: 22px; color: #0d131b; font-weight: bold;">
            Welcome back
          </h1>
          <p class="px-4 pt-1 pb-3" style="color: #0d131b;">
            Log in to MSBANK and get access to your accounts
          </p>
  
          <div class="d-flex flex-wrap align-items-end gap-4 px-4 py-3" style="max-width: 480px;">
            <label class="d-flex flex-column flex-fill">
              <p class="mb-2" style="color: #0d131b; font-weight: 500;">Email</p>
              <input
                type="email"
                placeholder="Enter email"
                class="form-control"
                v-model="email"
                style="background-color: #f8f9fc; color: #0d131b; border: 1px solid #cfd8e7; height: 56px; border-radius: 1rem; padding: 15px; font-size: 1rem; outline: none; box-shadow: none;"
                required
              />
            </label>
          </div>
  
          <div class="d-flex flex-wrap align-items-end gap-4 px-4 py-3" style="max-width: 480px;">
            <label class="d-flex flex-column flex-fill">
              <p class="mb-2" style="color: #0d131b; font-weight: 500;">Password</p>
              <input
                type="password"
                placeholder="Enter password"
                class="form-control"
                v-model="password"
                style="background-color: #f8f9fc; color: #0d131b; border: 1px solid #cfd8e7; height: 56px; border-radius: 1rem; padding: 15px; font-size: 1rem; outline: none; box-shadow: none;"
                required
              />
            </label>
          </div>
  
          <div class="px-4" v-if="error">
            <p class="text-danger">{{ error }}</p>
          </div>
  
          <div class="px-4 py-3">
            <button
              type="submit"
              class="btn d-flex align-items-center justify-content-center w-100"
              style="height: 48px; border-radius: 1rem; background-color: #1366ec; color: #f8f9fc; font-size: 1rem; font-weight: bold; border: none;"
            >
              Log in
            </button>
          </div>
  
          <!-- Ссылки и примечания -->
          <p class="text-center px-4 pt-1 pb-3" style="color: #4c6a9a; font-size: 0.875rem; text-decoration: underline;">
            Forgot your username or password?
          </p>
          <p class="text-center px-4 pt-1 pb-3" style="color: #4c6a9a; font-size: 0.875rem; text-decoration: underline;">
            Don't have an account? Sign up
          </p>
          <p class="text-center px-4 pt-1 pb-3" style="color: #4c6a9a; font-size: 0.875rem;">
            By logging in, you agree to MSBANK's terms of use and privacy policy.
          </p>
        </div>
      </form>
    </div>
  </div>
</template>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
