const jwt = require('jsonwebtoken');
const JWT_SECRET = '439875cvyg3n7ychcuf239j'; 
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).send({ message: 'Invalid token format' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; 
    next(); 
  } catch (error) {
    return res.status(401).send({ message: 'Token is not valid' });
  }
}

module.exports = auth;
