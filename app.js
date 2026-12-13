const express = require('express');
const mongoose = require("mongoose");
const passport = require("passport");
const compression = require('compression');
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const users = require('./routes/api/users');
const trips = require('./routes/api/trips');
const app = express();
// nginx is the only proxy in front of the API; trust its X-Forwarded-For so rate limits apply per visitor
app.set('trust proxy', 1);

app.use(helmet({ contentSecurityPolicy: false }));
// Only the travel frontend may call the API from a browser
app.use(cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : false }));
app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use(compression());

//Database
const db = process.env.MONGO_URL;

//Connection to Database
mongoose.connect(db,{ 
    useNewUrlParser:true,
    useCreateIndex: true,
    useUnifiedTopology: true,
    useFindAndModify: false 
})
  .then(() => console.log("MongoDB successfully connected"))
  .catch(err => console.log(err));

// Passport middleware
app.use(passport.initialize());

// Passport config
require("./config/passport")(passport);

// Limit guessing of passwords and reset requests
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: true, message: 'Too many attempts, please try again later' }
});
app.use(["/api/users/login", "/api/users/register", "/api/users/forgot"], authLimiter);

// Routes
app.use("/api/users", users);
app.use("/api/trips", trips);

module.exports = app;