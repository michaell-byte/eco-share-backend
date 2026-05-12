const sequelize = require('../config/database');
const { Item, Rental } = require('../models');

exports.createRental = async (data) => {

  // mulai transaction
  const transaction = await sequelize.transaction();

  try {

    // cek barang
    const item = await Item.findByPk(data.item_id);

    if (!item) {
      throw new Error('Barang tidak ditemukan');
    }

    // cek stok
    if (item.stock <= 0) {
      throw new Error('Stok habis');
    }

    // hitung jumlah hari
    const days = Math.ceil(
      (new Date(data.end_date) -
      new Date(data.start_date))
      /
      (1000 * 60 * 60 * 24)
    );

    // hitung total harga
    const totalPrice =
      days * item.price_per_day;

    // buat rental
    const rental = await Rental.create({

      user_id: data.user_id,
      item_id: data.item_id,
      start_date: data.start_date,
      end_date: data.end_date,
      total_price: totalPrice

    }, { transaction });

    // kurangi stok
    item.stock -= 1;

    // ubah status
    if (item.stock === 0) {
      item.status = 'rented';
    }

    await item.save({ transaction });

    // commit transaction
    await transaction.commit();

    return rental;

  } catch (error) {

    // rollback jika gagal
    await transaction.rollback();

    throw error;
  }
};