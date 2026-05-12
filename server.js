const app = require('./app');

const sequelize =
require('./config/database');

require('dotenv').config();

const PORT =
process.env.PORT || 5000;

// sync database
sequelize.sync()
.then(() => {

  app.listen(PORT, () => {

    console.log(
      `Server running on port ${PORT}`
    );

  });

})
.catch((error) => {

  console.log(error);

});