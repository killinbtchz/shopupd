let express = require('express');
let app = express();
let port = 3005;

app.listen(port, function () {
    console.log(`Сервер запущен: http://localhost:${port}`);
});

// Настройка CORS
let cors = require('cors');
app.use(cors());

// Настройка для работы с JSON в POST-запросах
app.use(express.json());

// Подключение к MongoDB
let mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/shop', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('Успешное подключение к базе данных'))
.catch(err => console.error('Ошибка подключения к базе данных:', err));

const jwt = require('jsonwebtoken');
const JWT_SECRET = '439875cvyg3n7ychcuf239j';
const auth = require('./auth'); 

let clothSchema = new mongoose.Schema({
    type: String,
    brand: String,
    model: String,
    price: Number,
    size: String, 
    sex: String,
    img: String,
    country: String,
    description: String,
    condition: { type: String, enum: ['Новое', 'Б/У'], default: 'Новое' },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});


let Clothes = mongoose.model('Clothes', clothSchema);

let userSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    name: { type: String, default: '' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' }
}, {
    timestamps: true
});

let User = mongoose.model('User', userSchema);

app.put('/users', auth, async function(req, res) {
    try {
      const { name, phone, address } = req.body;
      let user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).send({ message: 'Пользователь не найден' });
      }
      user.name = name;
      user.phone = phone;
      user.address = address;
      await user.save();
      res.sendStatus(200);
    } catch (error) {
      console.error('Ошибка при обновлении данных пользователя:', error);
      res.status(500).send({ message: 'Ошибка на сервере' });
    }
  });

app.post('/user', async function (req, res) {
    console.log('Получен запрос на регистрацию пользователя:', req.body);
    let { email, password } = req.body;

    try {
        // Проверяем, существует ли уже пользователь с таким email
        let existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).send({ message: 'Пользователь с такой почтой уже существует' });
        }

        // Если пользователь не найден, создаём нового
        let user = new User({ email, password });
        await user.save();
        console.log('Пользователь успешно сохранён:', user);
        res.sendStatus(201);
    } catch (error) {
        console.error('Ошибка при регистрации пользователя:', error);
        res.status(500).send({ message: 'Ошибка на сервере' });
    }
});

// Логин пользователя
app.post('/login', async function (req, res) {
    let { email, password } = req.body;
    try {
        // Ищем пользователя по email
        let user = await User.findOne({ email });
        // Если пользователь не найден или пароль не совпадает
        if (!user || user.password !== password) {
            return res.status(401).send({ message: 'Неверные данные авторизации' });
        }
        // Если данные корректны, создаём JWT
        let token = jwt.sign(
            { id: user._id, email: user.email, name: user.name },
            JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.send({ token });
    } catch (error) {
        console.error('Ошибка при логине:', error);
        res.status(500).send({ message: 'Ошибка на сервере' });
    }
});

// Получение списка всех вещей (без авторизации)
app.get('/clothes', async function (req, res) {
    // Извлекаем параметры запроса с умолчаниями
    const { 
      search = '', 
      sort, 
      type, 
      brand, 
      model, 
      sex, 
      country, 
      _id, 
      priceMin, 
      priceMax 
    } = req.query;
  
    let searchObj = {};
  
    // Если указан _id, ищем по нему
    if (_id) {
      searchObj._id = _id;
    }
  
    // Если есть поисковый запрос, добавляем условие для полей
    if (search) {
      searchObj.$or = [
        { type: new RegExp(search, 'i') },
        { brand: new RegExp(search, 'i') },
        { model: new RegExp(search, 'i') }
      ];
    }
  
    // Далее, независимо от search, добавляем точные фильтры, если они заданы
    if (type) {
      searchObj.type = type;
    }
    if (brand) {
      searchObj.brand = brand;
    }
    if (model) {
      searchObj.model = model;
    }
    if (sex) {
      searchObj.sex = sex;  // База хранит значения на английском, например "Men" или "Women"
    }
    if (country) {
      searchObj.country = country;
    }
  
    // Фильтрация по диапазону цены
    if (priceMin || priceMax) {
      searchObj.price = {};
      if (priceMin) searchObj.price.$gte = Number(priceMin);
      if (priceMax) searchObj.price.$lte = Number(priceMax);
    }
  
    // Сортировка
    let sorting = {};
    if (sort === '-1') {
      sorting.price = -1;
    } else if (sort === '1') {
      sorting.price = 1;
    }
  
    try {
      let data = await Clothes.find(searchObj)
        .populate('author', 'email')
        .sort(sorting);
      res.send(data);
    } catch (error) {
      console.error('Ошибка при поиске одежды:', error);
      res.status(500).send({ message: 'Ошибка на сервере' });
    }
  });
  
  
  
  app.get('/brands', async function(req, res) {
    try {
      let brands = await Clothes.distinct("brand");
      res.send(brands);
    } catch (error) {
      console.error('Ошибка при получении брендов:', error);
      res.status(500).send({ message: 'Ошибка на сервере' });
    }
  });
  

// Создание новой вещи (требуется авторизация)
app.post('/clothes', auth, async function (req, res) {
    let { type, brand, model, price, size, sex, img, country, description } = req.body;

    let clothes = new Clothes({
        type,
        brand,
        model,
        price,
        size,
        sex,
        img,
        country,
        description,
        author: req.user.id // автор берётся из проверенного токена
    });

    try {
        await clothes.save();
        res.sendStatus(201);
    } catch (error) {
        console.error('Ошибка при сохранении одежды:', error);
        res.status(500).send({ message: 'Ошибка на сервере' });
    }
});

// Получение только «своих» вещей (для личного кабинета)
app.get('/myclothes', auth, async function (req, res) {
    try {
        // Выбираем все вещи, у которых author = текущий пользователь
        let data = await Clothes.find({ author: req.user.id });
        res.send(data);
    } catch (error) {
        console.error('Ошибка при получении моих вещей:', error);
        res.status(500).send({ message: 'Ошибка на сервере' });
    }
});

app.delete('/clothes', auth, async function(req, res) {
    let id = req.query.id;
    try {
        let cloth = await Clothes.findOne({ _id: id });
        if (!cloth) {
            return res.status(404).send({ message: 'Вещь не найдена' });
        }

        await Clothes.deleteOne({ _id: id });
        res.sendStatus(200);
    } catch (error) {
        console.error('Ошибка при удалении одежды:', error);
        res.status(500).send({ message: 'Ошибка на сервере' });
    }
});


app.put('/clothes', auth, async function(req, res) {
    let id = req.body.id;
    try {
        let clothes = await Clothes.findOne({ _id: id });
        if (!clothes) {
            return res.status(404).send({ message: 'Одежда не найдена' });
        }

        clothes.type = req.body.type;
        clothes.brand = req.body.brand;
        clothes.model = req.body.model;
        clothes.price = Number(req.body.price);
        clothes.size = req.body.size;
        clothes.sex = req.body.sex;
        clothes.img = req.body.img;
        clothes.country = req.body.country;
        clothes.description = req.body.description;
        await clothes.save();
        res.sendStatus(200);
    } catch (error) {
        console.error('Ошибка при обновлении одежды:', error);
        res.status(500).send({ message: 'Ошибка на сервере' });
    }
});

app.get('/users/:id', async function(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).send({ message: 'Пользователь не найден' });
      }
      res.send(user);
    } catch (error) {
      console.error('Ошибка при получении пользователя:', error);
      res.status(500).send({ message: 'Ошибка на сервере' });
    }
  });
  
// Предположим, что вы уже создали модель Reviews, например:
let reviewSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Clothes' },
    productTitle: { type: String }, // <-- добавьте, если нет
    rating: { type: Number, required: true },
    review: { type: String, required: true },
    reviewerName: { type: String }
  }, {
    timestamps: true
  });
  
  
  let Reviews = mongoose.model('Reviews', reviewSchema);
  
  // Получение отзывов для пользователя по userId (передаётся через query)
  app.get('/reviews', async function(req, res) {
    try {
      const reviews = await Reviews.find({ userId: req.query.userId });
      res.send(reviews);
    } catch (error) {
      console.error('Ошибка при получении отзывов:', error);
      res.status(500).send({ message: 'Ошибка на сервере' });
    }
  });
  
  // Сохранение нового отзыва (требуется авторизация)
  app.post('/reviews', auth, async function(req, res) {
    const { userId, productId, productTitle, rating, review } = req.body;
    try {
      let newReview = new Reviews({
        userId,
        productId,
        productTitle,  // <— важно сохранить это поле
        rating,
        review,
        reviewerName: req.user.name || req.user.email
      });
      await newReview.save();
      res.sendStatus(201);
    } catch (error) {
      console.error('Ошибка при сохранении отзыва:', error);
      res.status(500).send({ message: 'Ошибка на сервере' });
    }
  });
  
  
  
  
  