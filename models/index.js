const User = require('./User');
const Item = require('./Item');
const Rental = require('./Rental');

User.hasMany(Item, {
  foreignKey: 'owner_id'
});

Item.belongsTo(User, {
  foreignKey: 'owner_id'
});

User.hasMany(Rental, {
  foreignKey: 'user_id'
});

Rental.belongsTo(User, {
  foreignKey: 'user_id'
});

Item.hasMany(Rental, {
  foreignKey: 'item_id'
});

Rental.belongsTo(Item, {
  foreignKey: 'item_id'
});

module.exports = {
  User,
  Item,
  Rental
};