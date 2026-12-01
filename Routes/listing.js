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
const multer  = require('multer')
const { storage } = require('../cloudinaryConfig');
const upload = multer({ storage })

router
.route('/')
.get(wrapAsync(ListingController.index))
.post(
    isLoggedIn,
    upload.single('listing[image][filename]'),
    validateListing,
    wrapAsync(ListingController.create)
);

//New Route 
router.get('/new', isLoggedIn, ListingController.new);

router
.route('/:id')
.get(wrapAsync(ListingController.show))
.put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image][filename]'),
    validateListing,
    wrapAsync(ListingController.update))
.delete(isLoggedIn, isOwner, wrapAsync(ListingController.delete));

//Edit route
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(ListingController.edit));

module.exports = router;
