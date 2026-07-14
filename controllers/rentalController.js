const rentalService =
require('../services/rentalService');

// --- Existing (unchanged) ---
exports.createRental =
async (req, res, next) => {

  try {

    const rental =
    await rentalService.createRental({

      ...req.body,
      user_id: req.user.id

    });

    res.status(201).json({
      message: 'Peminjaman berhasil',
      data: rental
    });

  } catch (error) {

    next(error);

  }

};

// --- NEW: GET /api/rentals/mine ---
exports.getMyRentals = async (req, res) => {
  try {
    const rentals = await rentalService.listMyRentals(req.user.id);
    res.json({ data: rentals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- NEW: GET /api/rentals/incoming ---
exports.getIncomingRentals = async (req, res) => {
  try {
    const rentals = await rentalService.listIncomingRentals(req.user.id);
    res.json({ data: rentals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- NEW: PATCH /api/rentals/:id/return ---
exports.returnRental = async (req, res) => {
  try {
    const rental = await rentalService.returnRental(req.params.id, req.user.id);
    res.json({
      message: 'Barang berhasil ditandai dikembalikan',
      data: rental
    });
  } catch (error) {
    // 400 here just means the action was invalid (not your rental,
    // already returned, etc) - not a server failure.
    res.status(400).json({ message: error.message });
  }
};
