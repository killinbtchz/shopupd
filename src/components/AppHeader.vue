<script>
import axios from 'axios';

export default {
  name: "AppHeader",
  data() {
    return {
      searchQuery: '', // для поля поиска
      type: '',        // если понадобятся дополнительные фильтры
      brand: '',
      model: '',
      sort: null,
      clothes: []      // если понадобится использовать loadClothes
    };
  },
  methods: {
    goMain() {
      this.$router.push({ path: '/' });
    },
    goAccount() {
      const token = localStorage.getItem('token');
      if (token) {
        this.$router.push({ name: 'account' });
      } else {
        this.$router.push({ name: 'login' });
      }
    },
    goLogin() {
      this.$router.push({ name: 'login' });
    },
    goRegister() {
      this.$router.push({ name: 'register' });
    },
    goCart() {
      this.$router.push({ name: 'cart' });
    },
    goCatalog(type) {
      // Передаём фильтр типа через query-параметр.
      // Обратите внимание: если в каталоге логика фильтрации ожидает параметр "type" из $route.query,
      // то его нужно там обработать (см. пример ниже).
      this.$router.push({ name: 'catalog', query: { type } });
    },
    searchClothes() {
      // Переход на страницу каталога с поисковым запросом.
      this.$router.push({
        name: "catalog",
        query: { search: this.searchQuery }
      });
    },
    async loadClothes() {
      try {
        let response = await axios.get('/clothes', {
          params: {
            sort: this.sort || null,
          },
        });
        this.clothes = response.data;
      } catch (error) {
        console.error('Error loading clothes:', error);
      }
    }
  }
};
</script>

<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-light bg-white">
      <a class="navbar-brand" @click="goMain">МАРКЕТ</a>
      <form class="form-inline my-2 my-lg-0" @submit.prevent="searchClothes">
        <div class="search-container">
          <input class="form-control mr-sm-2 search-input" type="search" placeholder="Поиск товаров" v-model="searchQuery">
          <button class="btn btn-light search-button" type="submit">Искать</button>
        </div>
      </form>
      <div class="auth">
        <button type="button" class="btn btn-light btn-login" @click="goAccount">Мой аккаунт</button>
        <button type="button" class="btn btn-light btn-login" @click="goCart">Корзина</button>
        <button type="button" class="btn btn-light btn-login" @click="goLogin">Логин</button>
        <button type="button" class="btn btn-light btn-login" @click="goRegister">Регистрация</button>
      </div>
    </nav>
    <hr>
    <div class="nav-container">
      <ul class="nav-links">
        <li><a class="catalog" @click="goCatalog('')">Смотреть всё</a></li>
        <li><a class="catalog" @click="goCatalog('T-SHIRTS')">Футболки</a></li>
        <li><a class="catalog" @click="goCatalog('HOODIES')">Толстовки</a></li>
        <li><a class="catalog" @click="goCatalog('JACKETS')">Куртки</a></li>
        <li><a class="catalog" @click="goCatalog('PANTS')">Штаны</a></li>
        <li><a class="catalog" @click="goCatalog('SNEAKERS')">Кроссовки</a></li>
      </ul>
    </div>
  </div>
</template>


<style>
.catalog{
  cursor: pointer;
}

@font-face {
    font-family: 'InknutAntiqua';
    src: url('../fonts/InknutAntiqua-Regular.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}

@font-face {
    font-family: 'InriaSans';
    src: url('../fonts/InriaSans-Regular.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}

.navbar-light{
    display: flex;
    margin-top: 20px;
    justify-content: center;
    flex-wrap: nowrap;
}
.form-inline{
    display: flex;
    margin: 10px;
    gap: 10px;
}
.navbar-brand{
    display: flex;
    margin-left: -20px;
    margin-right: 50px;
    font-size: 30px;
    cursor: pointer;
    font-family: 'InknutAntiqua';
}
.form-control {
    width: 400px; 
  }
  .search-container {
    position: relative;
    display: inline-block;
  }

  .search-input {
    width: 800px;
    height: 50px;
    border-radius: 1px;
    font-family: 'InriaSans'; 
  }

  .search-button {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    padding: 1px 20px;
    border: none;
    background-color: white;
    cursor: pointer;
    border: 2px solid black;
    font-family: 'InriaSans';
  }
.btn {
    border-radius: 1px;
    font-family: 'InriaSans';
}

.btn-login{
    border: 2px solid #777777;
    background-color: white;
}
.auth{
    display: flex;
    gap: 20px;
    margin-left: 70px;
}
.nav-links {
    display: flex;
    justify-content: center; 
    gap: 50px; 
    list-style-type: none;
    padding: 0;
    font-family: 'InriaSans';
  }

  .nav-links a {
    text-decoration: none;
    color: #000; 
    font-size: 25px; 
    padding: 10px;
    transition: color 0.3s ease;
  }

  .nav-links a:hover {
    color: #340acc; 
  }
  
  @media (max-width: 1400px) {
    .search-input {
      max-width: 600px;
    }

    .navbar-brand {
      font-size: 26px;
      margin-left: 50px;
    }
    .auth{
        margin-left: 10px;
    }
  }
  
  @media (max-width: 1068px) {
    .search-input {
      max-width: 500px;
    }

  }

  @media (max-width: 992px) {
    .search-input {
      max-width: 400px;
    }

    .navbar-light {
      flex-wrap: nowrap; 
    }

    .auth {
      gap: 5px;
    }
  }

  @media (max-width: 943px) {
    .nav-links {
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .navbar-brand {
      margin-right: 10px;
      margin-left: 10px;
    }

  }

  @media (max-width: 768px) {
    .search-input {
      max-width: 300px;
      height: 45px;
      margin-left: 10px;
    }

    .auth {
      gap: 5px;
    }

    .btn {
      padding: 5px 10px;
    }
  }

  @media (max-width: 768px) {
    .nav-links {
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    .search-input{
      max-width: 250px;
      height: 40px;
      margin-left: 10px;
    }
  }

  @media (max-width: 576px) {
    .search-input {
      max-width: 200px;
      height: 40px;
      margin-left: 0px;
    }

    .navbar-light {
      flex-direction: row;
      justify-content: space-between;
    }

    .auth {
      gap: 5px;
      margin-right: 10px;
    }

    .navbar-brand {
      font-size: 20px;
      margin-right: 0px;
      margin-left: 10px;
    }
    .auth{
        margin-left: 0px;
    }
  }

  @media (max-width: 400px) {
    .search-input {
      max-width: 200px;
      height: 35px;
      margin-left: 10px;
    }

    .navbar-brand {
      font-size: 20px;
      margin-right: 10px;
    }

    .nav-links {
      gap: 5px;
    }
  }
</style>