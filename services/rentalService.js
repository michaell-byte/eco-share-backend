const sequelize = require('../config/database');
const { Item, Rental, User } = require('../models');

// --- Existing function (unchanged from your project) ---
exports.createRental = async (data) => {

  const transaction = await sequelize.transaction();

  try {

    const item = await Item.findByPk(data.item_id);

    if (!item) {
      throw new Error('Barang tidak ditemukan');
    }

    if (item.stock <= 0) {
      throw new Error('Stok habis');
    }

    const days = Math.ceil(
      (new Date(data.end_date) -
      new Date(data.start_date))
      /
      (1000 * 60 * 60 * 24)
    );

    const totalPrice =
      days * item.price_per_day;

    const rental = await Rental.create({

      user_id: data.user_id,
      item_id: data.item_id,
      start_date: data.start_date,
      end_date: data.end_date,
      total_price: totalPrice

    }, { transaction });

    item.stock -= 1;

    if (item.stock === 0) {
      item.status = 'rented';
    }

    await item.save({ transaction });

    await transaction.commit();

    return rental;

  } catch (error) {

    await transaction.rollback();

    throw error;
  }
};

// --- NEW: riwayat transaksi untuk renter (miliknya sendiri) ---
exports.listMyRentals = async (userId) => {
  return await Rental.findAll({
    where: { user_id: userId },
    include: [{ model: Item, attributes: ['id', 'name', 'price_per_day'] }],
    order: [['createdAt', 'DESC']]
  });
};

// --- NEW: daftar penyewaan masuk untuk owner (atas barang miliknya) ---
exports.listIncomingRentals = async (ownerId) => {
  const ownedItems = await Item.findAll({
    where: { owner_id: ownerId },
    attributes: ['id']
  });
  const itemIds = ownedItems.map((i) => i.id);

  if (itemIds.length === 0) return [];

  return await Rental.findAll({
    where: { item_id: itemIds },
    include: [
      { model: Item, attributes: ['id', 'name', 'price_per_day'] },
      { model: User, attributes: ['id', 'name', 'email'] }
    ],
    order: [['createdAt', 'DESC']]
  });
};

// --- NEW: tandai rental sebagai dikembalikan + kembalikan stok ---
exports.returnRental = async (rentalId, userId) => {
  const transaction = await sequelize.transaction();

  try {
    const rental = await Rental.findByPk(rentalId, { transaction });

    if (!rental) {
      throw new Error('Rental tidak ditemukan');
    }

    if (rental.user_id !== userId) {
      throw new Error('Anda tidak berhak mengubah rental ini');
    }

    if (rental.status === 'returned') {
      throw new Error('Rental ini sudah ditandai dikembalikan sebelumnya');
    }

    rental.status = 'returned';
    await rental.save({ transaction });

    const item = await Item.findByPk(rental.item_id, { transaction });
    if (item) {
      item.stock += 1;
      item.status = 'available';
      await item.save({ transaction });
    }

    await transaction.commit();
    return rental;

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};
