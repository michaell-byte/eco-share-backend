const rentalService =
require('../services/rentalService');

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