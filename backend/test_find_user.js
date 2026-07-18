const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI, {})
.then(async () => {
    const user = await User.findOne({ email: 'kunj123@gmail.com' });
    console.log("User:", user ? user.email : "Not found");
    process.exit();
});
