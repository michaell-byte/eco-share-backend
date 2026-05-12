const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {

  // ambil token dari header
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: 'Access denied'
    });
  }

  try {

    // verifikasi token
    const verified = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // simpan user ke request
    req.user = verified;

    next();

  } catch (error) {

    res.status(401).json({
      message: 'Token invalid'
    });

  }
};