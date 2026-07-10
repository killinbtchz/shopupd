<script>
import axios from 'axios';

export default {
  data() {
    return {
      clothes: [],
      type: '',
      brand: '',
      model: '',
      price: '',
      size: '',
      sex: '',
      img: '',
      country: '',
      description: '',
      condition: '',
      phone: '',
      name: '',
      address: '',
      showAddForm: false,
      showUserForm: false,
      editingCloth: null,
    };
  },
  computed: {
    // Доступные размеры для создания одежды в зависимости от выбранного типа
    availableSizes() {
      if (this.type === 'Кроссовки') {
        let sizes = [];
        for (let i = 35; i <= 46; i++) {
          sizes.push(i.toString());
        }
        return sizes;
      } else {
        return ['S', 'M', 'L', 'XL', 'XXL'];
      }
    },
    // Для редактирования – зависимости от редактируемого типа
    editingAvailableSizes() {
      if (this.editingCloth && this.editingCloth.type === 'Кроссовки') {
        let sizes = [];
        for (let i = 35; i <= 46; i++) {
          sizes.push(i.toString());
        }
        return sizes;
      } else {
        return ['S', 'M', 'L', 'XL', 'XXL'];
      }
    }
  },
  methods: {
    async loadMyClothes() {
      try {
        const response = await axios.get('http://localhost:3005/myclothes', {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token')
          }
        });
        this.clothes = response.data;
      } catch (error) {
        console.error('Error loading user clothes:', error);
      }
    },
    async addUserData() {
      try {
        await axios.put(
          'http://localhost:3005/users',
          {
            name: this.name,
            phone: this.phone,
            address: this.address
          },
          {
            headers: {
              Authorization: 'Bearer ' + localStorage.getItem('token')
            }
          }
        );
        this.showUserForm = false;
        this.name = '';
        this.phone = '';
        this.address = '';
      } catch (error) {
        console.error('Ошибка при добавлении данных пользователя:', error);
      }
    },
    async createClothes() {
      try {
        await axios.post(
          'http://localhost:3005/clothes',
          {
            type: this.type,
            brand: this.brand,
            model: this.model,
            price: this.price,
            size: this.size,
            sex: this.sex,
            img: this.img,
            country: this.country,
            description: this.description,
            condition: this.condition,
          },
          {
            headers: {
              Authorization: 'Bearer ' + localStorage.getItem('token')
            }
          }
        );
        this.showAddForm = false;
        this.clearForm();
        this.loadMyClothes();
      } catch (error) {
        console.error('Ошибка при создании одежды:', error);
      }
    },
    async removeClothes(id) {
      try {
        await axios.delete('http://localhost:3005/clothes', {
          params: { id },
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token')
          }
        });
        this.loadMyClothes();
      } catch (error) {
        console.error('Ошибка при удалении одежды:', error);
      }
    },
    editClothes(cloth) {
      this.editingCloth = { ...cloth };
    },
    async saveEditClothes() {
      try {
        await axios.put(
          'http://localhost:3005/clothes',
          {
            id: this.editingCloth._id,
            type: this.editingCloth.type,
            brand: this.editingCloth.brand,
            model: this.editingCloth.model,
            price: this.editingCloth.price,
            size: this.editingCloth.size,
            country: this.editingCloth.country,
            sex: this.editingCloth.sex,
            img: this.editingCloth.img,
            description: this.editingCloth.description,
            condition: this.editingCloth.condition,
          },
          {
            headers: {
              Authorization: 'Bearer ' + localStorage.getItem('token')
            }
          }
        );
        this.cancelEdit();
        this.loadMyClothes();
      } catch (error) {
        console.error('Ошибка при редактировании одежды:', error);
      }
    },
    cancelEdit() {
      this.editingCloth = null;
    },
    clearForm() {
      this.type = '';
      this.brand = '';
      this.model = '';
      this.price = '';
      this.size = '';
      this.sex = '';
      this.img = '';
      this.country = '';
      this.description = '';
      this.condition = '';
    },
    logout() {
      localStorage.removeItem('token');
      this.$router.push({ name: 'login' });
    }
  },
  mounted() {
    this.loadMyClothes();
  }
};
</script>

<template>
  <hr>
  <div class="container">
    <div class="d-flex justify-content-end mt-3 mb-3">
      <button class="btn btn-danger" @click="logout">Выйти из аккаунта</button>
    </div>
    <button class="btn btn-success mb-3" @click="showAddForm = true">Добавить новую одежду</button>
    
    <!-- Форма добавления одежды -->
    <div v-if="showAddForm" class="mb-4">
      <h3>Добавить одежду</h3>
      <form @submit.prevent="createClothes">
        <!-- Тип одежды через выпадающий список -->
        <select v-model="type" class="form-control mb-2" required>
          <option value="" disabled>Выберите тип одежды</option>
          <option value="T-SHIRTS">Футболка</option>
          <option value="HOODIES">Толстовка</option>
          <option value="JACKETS">Куртка</option>
          <option value="PANTS">Штаны</option>
          <option value="SNEAKERS">Кроссовки</option>
        </select>
        <input v-model="brand" placeholder="Бренд" class="form-control mb-2" required />
        <input v-model="model" placeholder="Модель" class="form-control mb-2" required />
        <input v-model="price" placeholder="Цена" type="number" class="form-control mb-2" required />
        <!-- Размер через выпадающий список с динамическими опциями -->
        <select v-model="size" class="form-control mb-2" required>
          <option value="" disabled>Выберите размер</option>
          <option v-for="s in availableSizes" :key="s" :value="s">{{ s }}</option>
        </select>
        <input v-model="sex" placeholder="Пол" class="form-control mb-2" required />
        <input v-model="img" placeholder="Ссылка на изображение" class="form-control mb-2" required />
        <input v-model="country" placeholder="Страна" class="form-control mb-2" required />
        <input v-model="description" placeholder="Описание" class="form-control mb-2" required />
        <!-- Поле выбора состояния -->
        <select v-model="condition" class="form-control mb-2" required>
          <option value="" disabled>Выберите состояние</option>
          <option value="Новое">Новая</option>
          <option value="Б/У">Б/У</option>
        </select>
        <button type="submit" class="btn btn-primary">Добавить</button>
        <button type="button" class="btn btn-secondary" @click="showAddForm = false">Отмена</button>
      </form>
    </div>

    <!-- Форма добавления данных пользователя -->
    <button class="btn btn-success mb-3" @click="showUserForm = true">Добавить данные пользователя</button>
    
    <div v-if="showUserForm" class="mb-4">
      <h3>Добавить данные пользователя</h3>
      <form @submit.prevent="addUserData">
        <input v-model="phone" placeholder="Телефон" class="form-control mb-2"/>
        <input v-model="address" placeholder="Адрес" class="form-control mb-2"/>
        <input v-model="name" placeholder="Имя" class="form-control mb-2"/>
        <button type="submit" class="btn btn-primary">Добавить</button>
        <button type="button" class="btn btn-secondary" @click="showUserForm = false">Отмена</button>
      </form>
    </div>

    <!-- Форма редактирования одежды -->
    <div v-if="editingCloth" class="mb-4">
      <h3>Редактировать одежду</h3>
      <form @submit.prevent="saveEditClothes">
        <!-- Тип одежды через выпадающий список -->
        <select v-model="editingCloth.type" class="form-control mb-2" required>
          <option value="" disabled>Выберите тип одежды</option>
          <option value="T-SHIRTS">Футболка</option>
          <option value="HOODIES">Толстовка</option>
          <option value="JACKETS">Куртка</option>
          <option value="PANTS">Штаны</option>
          <option value="SNEAKERS">Кроссовки</option>
        </select>
        <input v-model="editingCloth.brand" placeholder="Бренд" class="form-control mb-2" required />
        <input v-model="editingCloth.model" placeholder="Модель" class="form-control mb-2" required />
        <input v-model="editingCloth.price" placeholder="Цена" type="number" class="form-control mb-2" required />
        <!-- Размер через выпадающий список для редактирования -->
        <select v-model="editingCloth.size" class="form-control mb-2" required>
          <option value="" disabled>Выберите размер</option>
          <option v-for="s in editingAvailableSizes" :key="s" :value="s">{{ s }}</option>
        </select>
        <input v-model="editingCloth.sex" placeholder="Пол" class="form-control mb-2" required />
        <input v-model="editingCloth.img" placeholder="Ссылка на изображение" class="form-control mb-2" required />
        <input v-model="editingCloth.country" placeholder="Страна" class="form-control mb-2" required />
        <input v-model="editingCloth.description" placeholder="Описание" class="form-control mb-2" required />
        <!-- Поле выбора состояния для редактирования -->
        <select v-model="editingCloth.condition" class="form-control mb-2" required>
          <option value="" disabled>Выберите состояние</option>
          <option value="New">Новая</option>
          <option value="Used">Б/У</option>
        </select>
        <button type="submit" class="btn btn-primary">Сохранить</button>
        <button type="button" class="btn btn-secondary" @click="cancelEdit">Отмена</button>
      </form>
    </div>

    <!-- Список вещей пользователя -->
    <div class="row">
      <div v-for="(cloth, index) in clothes" :key="cloth._id" class="col-lg-4 col-md-6 col-sm-12 mb-4">
        <div class="card h-100">
          <img :src="cloth.img" class="card-img-top img-fixed" alt="Image of cloth">
          <div class="card-body">
            <h5 class="card-title">{{ cloth.brand }} - {{ cloth.model }}</h5>
            <p class="card-text">Цена: {{ cloth.price }} $</p>
            <p class="card-text">Размер: {{ cloth.size }}</p>
            <p class="card-text">Пол: {{ cloth.sex }}</p>
            <p class="card-text">Страна: {{ cloth.country }}</p>
            <div class="d-flex justify-content-between">
              <a href="#" class="btn btn-primary" @click.prevent="editClothes(cloth)">Редактировать</a>
              <a href="#" class="btn btn-danger" @click.prevent="removeClothes(cloth._id)">Удалить</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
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
</style>
