const router =
require('express').Router();

const rentalController =
require('../controllers/rentalController');

const auth =
require('../middleware/authMiddleware');

const role =
require('../middleware/roleMiddleware');

// NOTE: register '/mine' and '/incoming' BEFORE any '/:id' style route
// you might add later, otherwise Express will try to match "mine" or
// "incoming" as an :id param.

// buat rental baru (sudah ada sebelumnya)
router.post(
  '/',
  auth,
  rentalController.createRental
);

// NEW: riwayat rental milik user yang sedang login
router.get(
  '/mine',
  auth,
  rentalController.getMyRentals
);

// NEW: daftar rental masuk untuk barang milik owner yang sedang login
router.get(
  '/incoming',
  auth,
  role('owner'),
  rentalController.getIncomingRentals
);

// NEW: tandai rental sebagai dikembalikan
router.patch(
  '/:id/return',
  auth,
  rentalController.returnRental
);

module.exports = router;
