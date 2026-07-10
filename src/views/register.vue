<script>
<<<<<<< HEAD
import axios from 'axios';
=======
import axios from 'axios'; 
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088

export default {
  data() {
    return {
      email: '',
      password: '',
<<<<<<< HEAD
      confirmPassword: '',
      country: '',
      error: null,
      success: null
=======
      error: null,
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
    };
  },
  methods: {
    async createUser() {
<<<<<<< HEAD
      // Сначала проверяем, что пароли совпадают
      if (this.password !== this.confirmPassword) {
        this.error = 'Пароли не совпадают';
        return;
      }
      if (!this.country) {
        this.error = 'Выберите страну регистрации';
        return;
      }
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
      try {
        await axios.post('/user', {
          email: this.email,
          password: this.password,
<<<<<<< HEAD
          country: this.country
        });
        this.success = 'Регистрация прошла успешно';
        this.error = null;
=======
        });
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
      } catch (err) {
        console.error('Ошибка при регистрации:', err);
        this.error = 'Пользователь с такой почтой уже существует';
      }
<<<<<<< HEAD
    }
  }
=======
    },
  },
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
};
</script>

<template>
<<<<<<< HEAD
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
=======
  <div
    class="d-flex flex-column min-vh-100"
    style="background-color: #f8f9fc; font-family: 'Work Sans', 'Noto Sans', sans-serif; overflow-x: hidden;"
  >
    <div class="d-flex flex-column flex-grow-1">
      <form @submit.prevent="createUser" class="d-flex justify-content-center py-5 px-4" style="flex: 1;">
        <div class="d-flex flex-column py-5 mx-auto" style="width: 512px; max-width: 512px;">
          <h1
            class="px-4 pt-5 pb-3"
            style="font-size: 22px; color: #0d131b; font-weight: bold;"
          >
            Welcome back
          </h1>
          <p class="px-4 pt-1 pb-3" style="color: #0d131b;">
            Log in to MSBANK and get access to your accounts
          </p>

          <div class="px-4 py-3" style="max-width: 480px;">
            <input v-model="email" type="email" placeholder="Email" class="form-control mb-2" required/>
            <input
              v-model="password"
              type="password"
              placeholder="Password"
              class="form-control mb-2"
              required
            />
          </div>

          <!-- Отображение ошибки, если она есть -->
          <div v-if="error" class="px-4">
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

          <p
            class="text-center px-4 pt-1 pb-3"
            style="color: #4c6a9a; font-size: 0.875rem; text-decoration: underline;"
          >
            Forgot your username or password?
          </p>
          <p
            class="text-center px-4 pt-1 pb-3"
            style="color: #4c6a9a; font-size: 0.875rem; text-decoration: underline;"
          >
            Don't have an account? Sign up
          </p>
          <p
            class="text-center px-4 pt-1 pb-3"
            style="color: #4c6a9a; font-size: 0.875rem;"
          >
            By logging in, you agree to MSBANK's terms of use and privacy policy.
          </p>
        </div>
      </form>
    </div>
  </div>
</template>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
