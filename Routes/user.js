const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const { saveRedirectUrl } = require('../middleware');

const UserController = require('../Controllers/users.js') ;

router
.route('/signup')
.get((req, res) => {
    res.render("User/signup.ejs");
})
.post(
    wrapAsync(UserController.signup)
);

router
.route('/login')
.get(UserController.renderLogin)
.post(
    saveRedirectUrl,
    UserController.login
);

router.get("/logout", UserController.logout);

module.exports = router;
