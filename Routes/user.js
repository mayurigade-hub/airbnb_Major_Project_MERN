const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const { saveRedirectUrl } = require('../middleware');

const UserController = require('../Controllers/users.js') ;

router.get('/signup', (req, res) => {
    res.render("User/signup.ejs");
});

router.post(
    "/signup",
    wrapAsync(UserController.signup)
);

router.get('/login', UserController.renderLogin);

router.post(
    "/login",
    saveRedirectUrl,
    UserController.login
);

router.get("/logout", UserController.logout);

module.exports = router;
