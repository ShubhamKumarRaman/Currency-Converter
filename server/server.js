require('dotenv').config();

const app = require('./src/app');

const connecDB = require('./src/config/db')

connecDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`)
})