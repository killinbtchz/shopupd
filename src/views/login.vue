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
