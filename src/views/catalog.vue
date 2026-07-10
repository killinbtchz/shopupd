<script>
import axios from 'axios';
import dayjs from 'dayjs';

export default {
  data() {
    return {
      clothes: [],
      sort: null,
      search: '',
      selectedTypes: [],
      selectedBrands: [],
      selectedSex: [],
      priceRange: {
        min: 0,
        max: 10000
      },
      availableBrands: []
    };
  },
  methods: {
    formatDate(date) {
      return dayjs(date).format('DD.MM.YYYY');
    },
    initFiltersFromRoute() {
      if (this.$route.query.type) {
        this.selectedTypes = Array.isArray(this.$route.query.type)
          ? this.$route.query.type
          : [this.$route.query.type];
      } else {
        this.selectedTypes = [];
      }
      if (this.$route.query.sex) {
        this.selectedSex = Array.isArray(this.$route.query.sex)
          ? this.$route.query.sex
          : [this.$route.query.sex];
      } else {
        this.selectedSex = [];
      }
      if (this.$route.query.brand) {
        this.selectedBrands = Array.isArray(this.$route.query.brand)
          ? this.$route.query.brand
          : [this.$route.query.brand];
      } else {
        this.selectedBrands = [];
      }
      this.search = this.$route.query.search || '';
      if (this.$route.query.priceMin) {
        this.priceRange.min = Number(this.$route.query.priceMin);
      }
      if (this.$route.query.priceMax) {
        this.priceRange.max = Number(this.$route.query.priceMax);
      }
      if (this.$route.query.sort) {
        this.sort = this.$route.query.sort;
      }
    },
    // Обновить параметры в URL на основе локальных фильтров
    updateRouteQuery() {
      let query = { ...this.$route.query };

      if (this.selectedTypes.length) {
        query.type = this.selectedTypes;
      } else {
        delete query.type;
      }
      if (this.selectedSex.length) {
        query.sex = this.selectedSex;
      } else {
        delete query.sex;
      }
      if (this.selectedBrands.length) {
        query.brand = this.selectedBrands;
      } else {
        delete query.brand;
      }
      if (this.search.trim()) {
        query.search = this.search.trim();
      } else {
        delete query.search;
      }
      if (this.priceRange.min || this.priceRange.max) {
        query.priceMin = this.priceRange.min;
        query.priceMax = this.priceRange.max;
      } else {
        delete query.priceMin;
        delete query.priceMax;
      }
      if (this.sort) {
        query.sort = this.sort;
      } else {
        delete query.sort;
      }
      // Обновляем URL – push изменит адресную строку
      this.$router.push({ query });
    },
    async loadClothes() {
      let params = {
        search: this.search || this.$route.query.search || '',
        sort: this.sort || this.$route.query.sort || null,
        country: this.$route.query.country || null,
        model: this.$route.query.model || null,
        size: this.$route.query.size || null,
        description: this.$route.query.description || null,
        condition: this.$route.query.condition || null,
        sex: this.$route.query.sex || (this.selectedSex.length ? this.selectedSex : null),
        type: this.$route.query.type || (this.selectedTypes.length ? this.selectedTypes : null)
      };
      if (this.selectedBrands.length) {
        params.brand = this.selectedBrands;
      }
      if (this.priceRange.min || this.priceRange.max) {
        params.priceMin = this.priceRange.min;
        params.priceMax = this.priceRange.max;
      }
      try {
        let response = await axios.get('/clothes', { params });
        this.clothes = response.data;
      } catch (error) {
        console.error('Ошибка при загрузке одежды:', error);
      }
    },
    async loadBrands() {
      try {
        const response = await axios.get('/brands');
        this.availableBrands = response.data;
      } catch (error) {
        console.error('Ошибка при загрузке брендов:', error);
      }
    },
    addToCart(item) {
      // Логика добавления в корзину
    },
    isInCart(item) {
      return false;
    },
    goToCart() {
      this.$router.push('/cart');
    },
    onSexChange() {
      this.updateRouteQuery();
      this.loadClothes();
    },
    onTypeChange() {
      this.updateRouteQuery();
      this.loadClothes();
    },
    onBrandChange() {
      this.updateRouteQuery();
      this.loadClothes();
    },
    onPriceChange() {
      this.updateRouteQuery();
      this.loadClothes();
    },
    onSortChange() {
      this.updateRouteQuery();
      this.loadClothes();
    }
  },
  watch: {
    '$route.query': {
      deep: true,
      handler() {
        this.initFiltersFromRoute();
        this.loadClothes();
      }
    }
  },
  mounted() {
    this.initFiltersFromRoute();
    this.loadClothes();
    this.loadBrands();
  }
};
</script>

<template>
  <div class="catalog-container">
    <!-- Сайдбар с фильтрами -->
    <aside class="sidebar">
      <details open class="filter-details">
        <summary>Бренды</summary>
        <div class="checkbox-group">
          <div v-for="brand in availableBrands" :key="brand" class="checkbox-item">
            <label>
              <input type="checkbox" :value="brand" v-model="selectedBrands" @change="onBrandChange" />
              <span>{{ brand }}</span>
            </label>
          </div>
        </div>
      </details>
      <details open class="filter-details">
        <summary>Пол</summary>
        <div class="checkbox-group">
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Men" v-model="selectedSex" @change="onSexChange" />
              <span> Мужской</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Women" v-model="selectedSex" @change="onSexChange" />
              <span> Женский</span>
            </label>
          </div>
        </div>
      </details>
      <details open class="filter-details">
        <summary>Тип одежды</summary>
        <div class="checkbox-group">
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="T-SHIRTS" v-model="selectedTypes" @change="onTypeChange" />
              <span> Футболки</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="HOODIES" v-model="selectedTypes" @change="onTypeChange" />
              <span> Толстовки</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="JACKETS" v-model="selectedTypes" @change="onTypeChange" />
              <span> Куртки</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="PANTS" v-model="selectedTypes" @change="onTypeChange" />
              <span> Штаны</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="SNEAKERS" v-model="selectedTypes" @change="onTypeChange" />
              <span> Кроссовки</span>
            </label>
          </div>
        </div>
      </details>
      <details open class="filter-details">
        <summary>Цена</summary>
        <div class="price-group">
          <label>
            От: <input type="number" v-model.number="priceRange.min" @change="onPriceChange" />
          </label>
          <label>
            До: <input type="number" v-model.number="priceRange.max" @change="onPriceChange" />
          </label>
        </div>
      </details>
    </aside>

    <!-- Основная область с товарами -->
    <main class="products-container">
      <select class="form-select sort-select" v-model="sort" @change="onSortChange">
        <option value="-1">От большей цены к меньшей</option>
        <option value="1">От меньшей цены к большей</option>
      </select>
      <div class="row">
        <div v-for="(cloth, index) in clothes" :key="index" class="col-lg-4 col-md-6 col-sm-12 mb-4">
          <div class="card">
            <img
              :src="cloth.img"
              class="img-fixed"
              alt="Image of cloth"
              @click="$router.push({ name: 'product', params: { id: cloth._id } })"
              style="cursor: pointer"
            />
            <div class="card-body">
              <h5 class="card-title">{{ cloth.brand }} - {{ cloth.model }}</h5>
              <p class="card-text">Цена: {{ cloth.price }} ₽</p>
              <p class="card-text">Размер: {{ cloth.size }}</p>
              <p class="card-text">Пол: {{ cloth.sex }}</p>
              <p class="card-text">Страна: {{ cloth.country }}</p>
              <p class="card-text">Добавлено: {{ formatDate(cloth.createdAt) }}</p>
              <button
                v-if="!isInCart(cloth)"
                class="btn btn-primary"
                @click.stop="addToCart(cloth)"
              >
                Купить
              </button>
              <button
                v-else
                class="btn btn-secondary"
                @click.stop="goToCart"
              >
                Перейти в корзину
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.catalog-container {
  display: flex;
  gap: 20px;
  max-width: 1200px;
  margin: 20px auto;
  padding: 0 20px;
}
.sidebar {
  flex: 0 0 250px;
  background: #f9f9f9;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  max-height: 80vh;
  overflow-y: auto;
}
.filter-details {
  margin-bottom: 15px;
}
.filter-details summary {
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  padding: 5px;
  border-bottom: 1px solid #ccc;
  margin-bottom: 5px;
}
.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.checkbox-item {
  font-size: 0.95rem;
  color: #555;
}
.price-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.price-group label {
  font-size: 0.95rem;
  color: #555;
}
.price-group input {
  width: 80px;
  padding: 4px 6px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.products-container {
  flex: 2;
}
.sort-select {
  margin-bottom: 15px;
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.card {
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
}
.card:hover {
  transform: scale(1.03);
}
.img-fixed {
  width: 100%;
  height: 200px;
  object-fit: cover;
  object-position: center;
}
.card-body {
  padding: 15px;
  text-align: center;
  font-family: 'InriaSans', sans-serif;
  flex-grow: 1;
}
.btn {
  margin-top: 10px;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
}
.btn-primary {
  background-color: #007bff;
  color: #fff;
  border: none;
}
.btn-secondary {
  background-color: #fff;
  color: #333;
  border: 1px solid #ccc;
}
</style>
