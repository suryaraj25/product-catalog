const express = require('express');
const connectDB = require('./lib/db.js');
const productRoutes = require('./routes/product.route.js');
const userRoutes = require('./routes/user.route.js');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

app.use(express.json()); 

app.use(cors());

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => res.send('API is running...'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    connectDB();
});