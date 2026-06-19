const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const cookieParser = require('cookie-parser')

const errorHandler = require('./middlewares/errorMiddleware')

const testRoutes = require('./versions/v1/routes/testRoutes')
const authRoutes = require('./modules/auth/auth.routes')

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send("API running...");
})

app.use("/api/v1/test", testRoutes);
app.use("/api/v1/auth", authRoutes);

app.use(errorHandler);

module.exports = app;