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
// .post(
//     validateListing,
//     isLoggedIn,
//     wrapAsync(ListingController.create)
// );
.post(upload.single('listing[image][filename]'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image file was uploaded' });
    }

    res.json(req.file);
})

//New Route 
router.get('/new', isLoggedIn, ListingController.new);

router
.route('/:id')
.get(wrapAsync(ListingController.show))
.put(validateListing,
    isLoggedIn,
    isOwner,
    wrapAsync(ListingController.update))
.delete(isLoggedIn, isOwner, wrapAsync(ListingController.delete));

//Edit route
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(ListingController.edit));

router.get('/', (req, res) => {
    res.send('Hi, I am root');
});

module.exports = router;