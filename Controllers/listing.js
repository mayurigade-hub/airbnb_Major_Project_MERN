const Listing = require('../models/listing.js');

module.exports.index = async (req, res) => {
    const allListing = await Listing.find({});
    res.render('listings/index.ejs', { allListing });
}

module.exports.new = (req, res) => {
    res.render('listings/new.ejs');
}

module.exports.show = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({ 
        path: 'reviews', 
        populate: { path: 'author' } 
    })
        .populate('owner');
        if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    console.log(listing);
    res.render('listings/show.ejs', { listing });
}

module.exports.create = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.image = { url, filename };
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash('success', 'Successfully created a new listing');
    res.redirect('/listings');
}

module.exports.edit = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
        if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace('/upload/', '/upload/w_400,h_400,c_fill/');
    res.render('listings/edit.ejs', { listing, originalImageUrl });
}

module.exports.update = async (req, res) => {
    const { id } = req.params;
    const updatedListing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true });
    if(typeof req.file != "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    updatedListing.image = { url, filename };
    updatedListing.save();
    }
    req.flash('success', 'Successfully updated the listing');
    res.redirect(`/listings/${updatedListing._id}`);
}

module.exports.delete = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findByIdAndDelete(id);
    req.flash('success', 'Successfully deleted the listing');
    res.redirect('/listings');
}