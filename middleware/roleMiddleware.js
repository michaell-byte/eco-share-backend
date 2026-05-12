module.exports = (role) => {

  return (req, res, next) => {

    // cek role user
    if (req.user.role !== role) {

      return res.status(403).json({
        message: 'Forbidden access'
      });

    }

    next();

  };

};