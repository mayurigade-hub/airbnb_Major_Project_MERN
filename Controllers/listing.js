const Listing = require('../models/listing.js');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const ExpressError = require('../utils/ExpressError.js');
const Token = process.env.MAP_LINK;
let geocodingClient = mbxGeocoding({ accessToken: Token });

const geocodeListingLocation = async ({ location, country }) => {
    const response = await geocodingClient
        .forwardGeocode({
            query: [location, country].filter(Boolean).join(', '),
            limit: 1
        })
        .send();

    const feature = response.body.features[0];
    if (!feature) {
        throw new ExpressError(`Could not find coordinates for "${location}".`, 400);
    }
    return feature.geometry;
};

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
    //Geocode the location to get the coordinates
    //Geocoding is the process of converting a location name or address into geographic coordinates (latitude and longitude). In this code, we are using the Mapbox Geocoding API to perform forward geocoding, which means we are converting a location name (provided in req.body.listing.location) into geographic coordinates. The resulting coordinates can then be used to display the location on a map or for other purposes that require geographic data.
    //And the API is called using the geocodingClient object, which is created using the Mapbox SDK and the access token (Token) provided in the environment variables. The forwardGeocode method is called with the location query and a limit of 1, meaning we only want one result. The resulting geographic data is then logged to the console for debugging purposes.

    let url = req.file.path;
    let filename = req.file.filename;
    let newListing = new Listing(req.body.listing);
    newListing.image = { url, filename };
    newListing.owner = req.user._id;
    newListing.geometry = await geocodeListingLocation(req.body.listing);
    let savedListing = await newListing.save();
    console.log(savedListing);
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
    const geometry = await geocodeListingLocation(req.body.listing);
    const updatedListing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing, geometry },
        { new: true }
    );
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