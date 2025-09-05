const express = require('express');
const app = express();
const db = require('./models');
const userRoutes = require('./routes/user.routes');

app.use(express.json());
app.use('/users', userRoutes);

const PORT = 3000;
db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
