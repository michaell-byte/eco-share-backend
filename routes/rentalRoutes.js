const router =
require('express').Router();

const rentalController =
require('../controllers/rentalController');

const auth =
require('../middleware/authMiddleware');

router.post(
  '/',
  auth,
  rentalController.createRental
);

module.exports = router;