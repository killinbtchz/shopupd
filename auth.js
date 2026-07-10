const jwt = require('jsonwebtoken');
const JWT_SECRET = '439875cvyg3n7ychcuf239j'; // или другой секретный ключ

function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({ message: 'No token provided' });
  }

  // Формат заголовка обычно "Bearer <token>"
  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).send({ message: 'Invalid token format' });
  }

  try {
    // Проверяем токен
    const decoded = jwt.verify(token, JWT_SECRET);
<<<<<<< HEAD
    req.user = decoded; 
    next(); 
=======
    // Сохраняем данные пользователя в req.user
    req.user = decoded; 
    // decoded обычно содержит { id: user._id, email: user.email, iat, exp }
    next(); // передаём управление следующему обработчику
>>>>>>> a1815f4052b7f50bdf23cb03434a1255c14d3088
  } catch (error) {
    return res.status(401).send({ message: 'Token is not valid' });
  }
}

module.exports = auth;
