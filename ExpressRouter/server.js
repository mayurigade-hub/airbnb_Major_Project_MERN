const express = require('express');
const app = express();
const session = require('express-session');
const flash = require("connect-flash");
const path = require('path');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));

const sessionOptions = { 
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
}

app.use(session(sessionOptions));
app.use(flash());

app.use((req, res, next) => {
    res.locals.successMsg = req.flash('success');
    res.locals.errorMsg = req.flash('error');
    next(); 
});

app.get('/register' , (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;
    if(name === "anonymous") {
        req.flash('error', 'Name cannot be anonymous');
    } else {
        req.flash('success', 'Successfully registered');
    }
    res.redirect('/login'); 
});


app.get('/login', (req, res) => {
    res.render('views.ejs', { name: req.session.name });
});
 
//What is session?
//A session is a way to store information (in variables) to be used across multiple pages. Unlike cookies, the information is not stored on the users computer. A session creates a unique identifier for each user and stores data on the server side. This allows you to maintain state and track user interactions across different requests and pages within a web application.

//What is express-session?
//express-session is a middleware for Express.js that provides session management capabilities. It allows you to create and manage user sessions in your web application. With express-session, you can store data on the server side and associate it with a unique session ID that is sent to the client as a cookie. This enables you to maintain state and track user interactions across multiple requests and pages.

//What is secret: "mysecretkey"
//Used to sign the session ID cookie so that tampering with it can be detected.
// In production, keep the secret in an environment variable rather than hardcoding it.

//What is resave: false
// Controls whether the session should be saved back to the session store even if it was never modified during the request. Setting this to false can help reduce unnecessary session store writes and improve performance, especially in scenarios where sessions are frequently accessed but not modified.

//What is saveUninitialized: true
// Controls whether a session that is "uninitialized" (new but not modified) should be saved to the store. Setting this to true can be useful for implementing login sessions, but it may also result in storing unnecessary session data for users who don't log in or interact with the application.

app.get('req.seesion', (req, res) => {
    if(req.session.count){
        req.session.count++;
    } else {
        req.session.count = 1;
    }
    res.send(`You have visited this page ${req.session.count} times.`);
});

// app.get('/test', (req, res) => {
//       res.send("test  suuccessful");
// });

// const cookieParser = require('cookie-parser');
// // app.use(cookieParser());

// app.get('/', (req, res) => {
//     res.send('Hi, I am root');
// });

// //Parsing the cookies
// //The cookies are not readable by just req.cookies, we need to use cookie-parser middleware to parse the cookies.
// app.get('/parsecookies', (req, res) => {
//     let { name= "anonymous" } = req.cookies;
//     res.send(`Hi ${name}`);
// });

// //Sending cookies 
// //The cookies are sent using server
// //Here in this example, we are sending a cookie named 'greeting' with the value 'Hello, World!' when the user visits the '/getcookies' route.
// app.get('/getcookies', (req, res) => {
//     res.cookie('greeting', 'Hello, World!');
//     res.send('Cookie has been set!');
// })

// //Signed cookies
// //Signed cookies are a way to ensure the integrity of the cookie data. When a cookie is signed, it includes a signature that can be verified by the server to ensure that the cookie has not been tampered with.
// //To use signed cookies, you need to provide a secret key when initializing the cookie-parser middleware. This secret key is used to sign the cookies and verify their integrity.
// app.use(cookieParser('mysecretkey'));

// app.get('/setsignedcookies', (req, res) => {
//     res.cookie('signedGreeting', 'Hello, Signed World!', { signed: true });
//     res.send('Signed cookie has been set!');
// });


// //Verify cookies
// //to verify signed cookies, you can access the signed cookies using req.signedCookies instead of req.cookies. The cookie-parser middleware will automatically verify the signature of the signed cookies and provide you with the original value if the signature is valid.
// app.get('/verifysignedcookies', (req, res) => {
//     console.log(req.signedCookies);
//     res.send("verified signed cookies");
// });

// const users = require('./Routes/user.js');
// const posts = require('./Routes/post.js');

// app.use('/users', users);
// app.use('/posts', posts);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})
