const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/ExpressError');
const { listingSchema, reviewSchema } = require('../schema.js');
const Listing = require('../models/listing');
const { isLoggedIn } = require('../middleware.js');
const { isOwner } = require('../middleware.js');

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map(el => el.message).join(',');
        throw new ExpressError(errMsg, 400);
    } else {
    next();
    }
}

const ListingController = require('../Controllers/listing.js') ;

//Index Route
router.get('/', wrapAsync(ListingController.index));

//New Route 
router.get('/new', isLoggedIn, ListingController.new);

//Show route
router.get('/:id', wrapAsync(ListingController.show));


//Create route
router.post('/',
    validateListing,
    isLoggedIn,
    wrapAsync(ListingController.create)
);

//Edit route
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(ListingController.edit));

//update route
router.put('/:id', 
    validateListing,
    isLoggedIn,
    isOwner,
    wrapAsync(ListingController.update));

//Delete route
router.delete('/:id', isLoggedIn, isOwner, wrapAsync(ListingController.delete));

router.get('/', (req, res) => {
    res.send('Hi, I am root');
});

module.exports = router;