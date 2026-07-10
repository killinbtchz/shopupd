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
    async createUser() {
      try {
        await axios.post('/user', {
          email: this.email,
          password: this.password,
        });
      } catch (err) {
        console.error('Ошибка при регистрации:', err);
        this.error = 'Пользователь с такой почтой уже существует';
      }
    },
  },
};
</script>

<template>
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
