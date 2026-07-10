<script>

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
            sort: null,
        };
    },
  
  methods:{
    goCatalog(sex, country) {
      let query = {};
      
      if (sex) {
        query.sex = sex; 
      } else if (country) {
        query.country = country; 
      }

      this.$router.push({
        name: "catalog",
        query: query 
      });
    }
      }
}
</script>


<template>
    <div class="image-container">
      <img class="wear" src="/src/assets/blue.jpg" alt="wear">
      <div class="centered-text">
        <h1>Покупка, продажа оригинальной одежды со всего мира.</h1>
        <div>
          <a @click="goCatalog('Men')" class="btn btn-custom">Мужская одежда</a>
          <a @click="goCatalog('Women')" class="btn btn-custom">Женская одежда</a>
        </div>
      </div>
    </div>

    <div class="container-fluid">
    <div class="row justify-content-center">
      <div class="col-md-5 card-container">
        <div class="card">
          <img class="card-img-top" src="/src/assets/brazil.jpg">
          <div class="card-body">
            <div class="card-text-container">
<<<<<<< HEAD
              <h5 class="card-title">Одежда из Бразилии</h5>
              <a @click="goCatalog(null, 'Brazil')" class="btn btn-card">Смотреть больше</a>
=======
              <h5 class="card-title">Японская одежда</h5>
              <a @click="goCatalog(null, 'Japan')" class="btn btn-card">Смотреть больше</a>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-5 card-container">
        <div class="card">
          <img class="card-img-top" src="/src/assets/china.jpg">
          <div class="card-body">
            <div class="card-text-container">
<<<<<<< HEAD
              <h5 class="card-title">Одежда из Китая</h5>
              <a @click="goCatalog(null, 'China')" class="btn btn-card">Смотреть больше</a>
=======
              <h5 class="card-title">Американская одежда</h5>
              <a @click="goCatalog(null, 'USA')" class="btn btn-card">Смотреть больше</a>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-5 card-container">
        <div class="card">
          <img class="card-img-top" src="/src/assets/russia.jpg">
          <div class="card-body">
            <div class="card-text-container">
<<<<<<< HEAD
              <h5 class="card-title">Одежда из России</h5>
=======
              <h5 class="card-title">Российская одежда</h5>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
              <a @click="goCatalog(null, 'Russia')" class="btn btn-card">Смотреть больше</a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-5 card-container">
        <div class="card">
          <img class="card-img-top" src="/src/assets/turkey.jpg">
          <div class="card-body">
            <div class="card-text-container">
<<<<<<< HEAD
              <h5 class="card-title">Одежда из Турции</h5>
              <a @click="goCatalog(null, 'Turkey')" class="btn btn-card">Смотреть больше</a>
=======
              <h5 class="card-title">Английская одежда</h5>
              <a @click="goCatalog(null, 'England')" class="btn btn-card">Смотреть больше</a>
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
    
  </template>
  
  <style>
  html{
    font-family: 'DejaVuSerif', serif;
  }
  .image-container {
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 50px;
  }
  
  .wear {
    width: 100%;
    height: auto;
    max-height: 600px; /* или любое другое подходящее значение */
    object-fit: cover; 
    object-position: 50% 10%;
  }
  
  .centered-text {
    position: absolute;
    text-align: center;
    color: rgb(255, 255, 255);
    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
  }
  
  .centered-text h1 {
    font-size: 4rem;
    font-weight: bold;
    margin-bottom: 1rem;
    width: 1000px;
  }
  
  
  .btn-custom {
<<<<<<< HEAD
    background-color: #ffffff;
    border: 2px solid #000000;
    color: rgb(0, 0, 0);
=======
    background-color: white;
    border: 2px solid #000000;
    color: rgb(255, 255, 255);
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
    padding: 10px 40px;
    margin: 5px;
    margin-left: 50px;
    margin-right: 50px;
    font-size: 1.2rem;
    text-transform: uppercase;
    transition: all 0.3s ease;
    text-shadow: none;
  }
  


  .btn-custom:hover {
    border: 2px solid black;
    background-color: transparent;
<<<<<<< HEAD
    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
=======
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
  }
  
  @media (max-width: 768px) {
    .centered-text h1 {
      font-size: 2rem;
    }
  
    .centered-text p {
      font-size: 1rem;
    }
  
    .btn-custom {
      font-size: 1rem;
      padding: 8px 16px;
    }
  }
  
  @media (max-width: 576px) {
    .centered-text h1 {
      font-size: 1.5rem;
    }
  
    .centered-text p {
      font-size: 0.9rem;
    }
  
    .btn-custom {
      font-size: 0.9rem;
      padding: 6px 12px;
    }
  }

.container-fluid {
  padding: 0; 
}

.row {
  margin: 0; 
}

.card-container {
  display: flex;
  justify-content: center; 
  margin: 20px;
  padding: 0;
}

.card {
  width: 100%; 
  border: 2px solid gray; 
  border-radius: 10px; 
}


.card-img-top {
  width: 100%; 
  height: auto; 
}

.card-body {
  display: flex;
  flex-direction: column; 
}

.card-text-container {
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
}

.card-title {
  margin: 0; 
}

.btn {
  margin-left: 10px; 
}

.btn-card{
    border: 2px solid #3E00ED;
    background-color: #ffffff;
    color: #3E00ED;
}

.btn-card:hover {
    background-color: #3E00ED;
    color: white;
  }
  </style>