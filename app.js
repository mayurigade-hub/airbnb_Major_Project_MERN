require('node:dns').setServers(['1.1.1.1', '8.8.8.8']);
if(process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

console.log(process.env.SECRET);

const dbUrl = process.env.ATLAS_URL 

async function main() {
  await mongoose.connect(dbUrl);
}

const express = require('express');
const app = express();
const ejs = require('ejs'); 
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash");
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user');

const mongoose = require('mongoose');
const path = require('path');
const ExpressError = require('./utils/ExpressError');

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET_KEY,
    },
    touchAfter: 24 * 60 * 60, // time period in seconds
});

store.on("error", () => {
    console.log("Session store error");
});

const sessionOptions = { 
    store,
    secret: process.env.SECRET_KEY,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
        maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
        httpOnly: true
    }
}

app.use(session(sessionOptions));
app.use(flash());
app.use(express.json());// to parse incoming JSON requests from postman or other clients

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    //Make flash messages available in all templates
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    // Make the current user available in all templates
    res.locals.currentUser = req.user;
    next();
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));

main().then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});



const listingsRouter = require('./Routes/listing.js');
const reviewsRouter = require('./Routes/review.js');
const usersRouter = require('./Routes/user.js');

app.use('/listings', listingsRouter);
app.use('/listings/:id/reviews', reviewsRouter);
app.use('/', usersRouter);

app.get('/', (req, res) => {
    res.redirect('/listings');
});

//creating a demo user for testing the authentication system
app.get('/demouser', async(req, res) => {
    let fakeUser = new User({
    username: 'demoUser',
    email: 'abc@gmail.com'
});

//Syntax for registering a new user using passport-local-mongoose
//User.register(user, password, callback) is a method provided by the passport-local-mongoose package that simplifies the process of registering a new user with a username and password. It handles hashing the password and storing the user in the database.
let registeredUser = await User.register(fakeUser, 'demoPassword');
res.send(registeredUser);
console.log(registeredUser);
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = 'Something went wrong' } = err;
    res.status(statusCode).render('listings/error.ejs', { message, statusCode });
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
})
