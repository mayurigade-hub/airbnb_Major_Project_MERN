const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/ExpressError');
const { reviewSchema } = require('../schema.js');
const Review = require('../models/review');
const { isLoggedIn } = require('../middleware.js');
const Listing = require('../models/listing');
const { isReviewAuthor } = require('../middleware.js');

const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map(el => el.message).join(',');
        throw new ExpressError(errMsg, 400);
    } else {
    next();
    }
}

//reviews
//Post route for creating a new review
router.post('/', isLoggedIn, validateReview, wrapAsync(async (req, res) => {
   let listing = await Listing.findById(req.params.id);
   let newReview = new Review(req.body.review);
   listing.reviews.push(newReview);
   newReview.author = req.user._id;
   await newReview.save();
   await listing.save();
   req.flash('success', 'Successfully created a new review');
   res.redirect(`/listings/${listing._id}`);
}));

//Delete Review route 
router.delete('/:reviewId', isLoggedIn, isReviewAuthor, wrapAsync(async (req, res) => {
    const { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash('success', 'Successfully deleted the review');
    res.redirect(`/listings/${id}`);
}));

module.exports = router;