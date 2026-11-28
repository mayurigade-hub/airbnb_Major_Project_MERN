const User = require('../models/user.js');
const passport = require('passport');

module.exports.signup = async (req, res) => {
        try {
            let { username, email, password } = req.body;
            const newUser = new User({ email, username });
            const registeredUser = await User.register(newUser, password);
            console.log(registeredUser);
            req.login(registeredUser, (err) => {
                if (err) {
                    return next(err);
                }
                req.flash("success", "Welcome to Wanderlust!");
                res.redirect(res.locals.redirecturl || "/listings");
            });

        } catch (e) {
            req.flash("error", e.message);
            res.redirect("/signup");
        }
    }

module.exports.renderLogin = (req, res) => {
    res.render("User/login.ejs");
}

module.exports.login = [
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    async (req, res) => {
        req.flash("success", "Welcome back to Wanderlust!");
        let redirectUrl = res.locals.redirecturl || "/listings";
        res.redirect(redirectUrl);
    },
];
    
module.exports.logout = (req, res) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    })
}