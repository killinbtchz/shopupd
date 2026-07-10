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
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Unisex" v-model="selectedSex" @change="onSexChange" />
              <span> Унисекс</span>
            </label>
          </div>
        </div>
      </details>
      <details open class="filter-details">
        <summary>Состояние</summary>
        <div class="checkbox-group">
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="New" v-model="selectedCondition" @change="onConditionChange" />
              <span> Новое</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Used" v-model="selectedCondition" @change="onConditionChange" />
              <span> Б/У</span>
            </label>
          </div>
        </div>
      </details>
      <!-- Фильтр по типу одежды -->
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
              <span> Брюки</span>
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
      <!-- Фильтр по размерам -->
      <details open class="filter-details">
        <summary>Размер</summary>
        <div class="checkbox-group">
          <div v-for="size in availableSizes" :key="size" class="checkbox-item">
            <label>
              <input type="checkbox" :value="size" v-model="selectedSizes" @change="onSizeChange" />
              <span>{{ size }}</span>
            </label>
          </div>
        </div>
      </details>
      <!-- Фильтр по стране -->
      <details open class="filter-details">
        <summary>Страна</summary>
        <div class="checkbox-group">
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Russia" v-model="selectedCountries" @change="onCountryChange" />
              <span> Россия</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="China" v-model="selectedCountries" @change="onCountryChange" />
              <span> Китай</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Turkey" v-model="selectedCountries" @change="onCountryChange" />
              <span> Турция</span>
            </label>
          </div>
          <div class="checkbox-item">
            <label>
              <input type="checkbox" value="Brazil" v-model="selectedCountries" @change="onCountryChange" />
              <span> Бразилия</span>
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
        <div v-for="(cloth, index) in clothes" :key="cloth._id" class="col-lg-4 col-md-6 col-sm-12 mb-4">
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
              <p class="card-text">Пол: {{ translate('sex', cloth.sex) }}</p>
              <p class="card-text">Состояние: {{ translate('condition', cloth.condition) }}</p>
              <p class="card-text">Местонахождение: {{ translate('country', cloth.country) }}</p>
              <p class="card-text">Добавлено: {{ formatDate(cloth.createdAt) }}</p>
              <!-- Условное отображение кнопки -->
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

<script>
import axios from 'axios';
import dayjs from 'dayjs';

export default {
  data() {
    return {
      clothes: [],
<<<<<<< HEAD
      cartItems: [], // Состояние корзины
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
      sort: null,
      search: '',
      selectedTypes: [],
      selectedBrands: [],
      selectedSex: [],
<<<<<<< HEAD
      selectedCondition: [],
      selectedSizes: [],
      selectedCountries: [],
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
      priceRange: {
        min: 0,
        max: 10000
      },
      availableBrands: []
    };
  },
<<<<<<< HEAD
  computed: {
    isSneakersPage() {
      if (this.selectedTypes.length === 1 && this.selectedTypes[0] === 'SNEAKERS') return true;
      if (this.$route.query.type === 'SNEAKERS') return true;
      return false;
    },
    availableSizes() {
      if (this.isSneakersPage) {
        let sizes = [];
        for (let i = 35; i <= 46; i++) {
          sizes.push(i.toString());
        }
        return sizes;
      } else {
        return ['S', 'M', 'L', 'XL', 'XXL'];
      }
    },
    translations() {
      return {
        sex: {
          Men: 'Мужской',
          Women: 'Женский',
          Unisex: 'Унисекс'
        },
        condition: {
          New: 'Новое',
          Used: 'Б/У'
        },
        country: {
          Russia: 'Россия',
          China: 'Китай',
          Turkey: 'Турция',
          Brazil: 'Бразилия'
        },
        type: {
          'T-SHIRTS': 'Футболка',
          HOODIES: 'Толстовка',
          JACKETS: 'Куртка',
          PANTS: 'Штаны',
          SNEAKERS: 'Кроссовки'
        }
      };
    }
  },
  methods: {
    formatDate(date) {
      return dayjs(date).format('DD.MM.YYYY');
    },
    translate(field, value) {
      return this.translations[field]?.[value] || value;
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
      if (this.$route.query.condition) {
        this.selectedCondition = Array.isArray(this.$route.query.condition)
          ? this.$route.query.condition
          : [this.$route.query.condition];
      } else {
        this.selectedCondition = [];
      }
      if (this.$route.query.brand) {
        this.selectedBrands = Array.isArray(this.$route.query.brand)
          ? this.$route.query.brand
          : [this.$route.query.brand];
      } else {
        this.selectedBrands = [];
      }
      if (this.$route.query.size) {
        this.selectedSizes = Array.isArray(this.$route.query.size)
          ? this.$route.query.size
          : [this.$route.query.size];
      } else {
        this.selectedSizes = [];
      }
      if (this.$route.query.country) {
        this.selectedCountries = Array.isArray(this.$route.query.country)
          ? this.$route.query.country
          : [this.$route.query.country];
      } else {
        this.selectedCountries = [];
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
      if (this.selectedCondition.length) {
        query.condition = this.selectedCondition;
      } else {
        delete query.condition;
      }
      if (this.selectedBrands.length) {
        query.brand = this.selectedBrands;
      } else {
        delete query.brand;
      }
      if (this.selectedSizes.length) {
        query.size = this.selectedSizes;
      } else {
        delete query.size;
      }
      if (this.selectedCountries.length) {
        query.country = this.selectedCountries;
      } else {
        delete query.country;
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
      this.$router.push({ query });
    },
    async loadClothes() {
      let params = {
        search: this.search || this.$route.query.search || '',
        sort: this.sort || this.$route.query.sort || null,
        country: this.$route.query.country || null,
        model: this.$route.query.model || null,
        size: this.selectedSizes.length ? this.selectedSizes : (this.$route.query.size || null),
        description: this.$route.query.description || null,
        condition: this.$route.query.condition || (this.selectedCondition.length ? this.selectedCondition : null),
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
        let type = this.selectedTypes.length === 1 ? this.selectedTypes[0] : this.$route.query.type;
        const response = await axios.get('/brands', {
          params: { type }
        });
        this.availableBrands = response.data;
        this.selectedBrands = this.selectedBrands.filter(brand =>
          this.availableBrands.includes(brand)
        );
      } catch (error) {
        console.error('Ошибка при загрузке брендов:', error);
      }
    },
    async loadCart() {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          this.cartItems = [];
          return;
        }
        const { data } = await axios.get('http://localhost:3005/cart', {
          headers: { Authorization: 'Bearer ' + token }
        });
        this.cartItems = data.items;
      } catch (error) {
        console.error('Ошибка при получении корзины:', error);
      }
    },
    async addToCart(item) {
      try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:3005/cart', {
          clothId: item._id,
          brand: item.brand,
          model: item.model,
          price: item.price,
          img: item.img
        }, {
          headers: { Authorization: 'Bearer ' + token }
        });
        // После успешного добавления обновляем состояние корзины
        await this.loadCart();
      } catch (error) {
        console.error('Ошибка при добавлении в корзину', error);
      }
    },
    isInCart(item) {
      return this.cartItems.some(cartItem => cartItem.clothId === item._id);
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
      this.loadBrands();
    },
    onBrandChange() {
      this.updateRouteQuery();
      this.loadClothes();
    },
    onConditionChange() {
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
    },
    onSizeChange() {
      this.updateRouteQuery();
      this.loadClothes();
    },
    onCountryChange() {
      this.updateRouteQuery();
      this.loadClothes();
    }
  },
  watch: {
    selectedTypes: {
      handler() {
        this.loadBrands();
      },
      deep: true
    },
=======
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
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
    '$route.query': {
      deep: true,
      handler() {
        this.initFiltersFromRoute();
        this.loadClothes();
<<<<<<< HEAD
        this.loadBrands();
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
      }
    }
  },
  mounted() {
<<<<<<< HEAD
    this.loadBrands();
    this.initFiltersFromRoute();
    this.loadClothes();
    this.loadCart();
=======
    this.initFiltersFromRoute();
    this.loadClothes();
    this.loadBrands();
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
  }
};
</script>

<<<<<<< HEAD
<style scoped>
.form-select {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
  margin-right: 15px;
  width: 250px;
  border-radius: 1px;
}
.row {
  display: flex;
  flex-wrap: wrap;
}
.card-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card-text {
  flex-grow: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 10px;
}
.btn-reg {
  margin-top: 10px;
}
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

=======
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

>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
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
<<<<<<< HEAD
  background-color: #3E00ED;
=======
  background-color: #007bff;
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
  color: #fff;
  border: none;
}
.btn-secondary {
  background-color: #fff;
  color: #333;
  border: 1px solid #ccc;
}
</style>
