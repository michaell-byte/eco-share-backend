const router =
require('express').Router();

const itemController =
require('../controllers/itemController');

const auth =
require('../middleware/authMiddleware');

const role =
require('../middleware/roleMiddleware');

// tambah barang
router.post(
  '/',
  auth,
  role('owner'),
  itemController.createItem
);

// lihat barang
router.get(
  '/',
  itemController.getItems
);

module.exports = router;