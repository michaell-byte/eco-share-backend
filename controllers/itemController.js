const { Item } = require('../models');

exports.createItem =
async (req, res) => {

  try {

    const item = await Item.create({

      ...req.body,
      owner_id: req.user.id

    });

    res.status(201).json({
      message: 'Barang berhasil ditambahkan',
      data: item
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

exports.getItems =
async (req, res) => {

  try {

    const items =
    await Item.findAll();

    res.json({
      data: items
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};