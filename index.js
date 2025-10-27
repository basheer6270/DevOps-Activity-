require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models/user.js');
const userRoutes = require('./routes/userRoutes.js');

const app = express();
app.use(express.json());
app.use('/auth', userRoutes);

app.get('/health', (_, res) => res.send('User Service OK'));

const port = process.env.PORT || 3000;
sequelize.sync().then(() => {
  app.listen(port, () => console.log(`✅ User Service running on port ${port}`));
});
