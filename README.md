<div align="center">

# Wanderlust 🏡

### Find a place to stay. Share a place of your own.

*A full-stack, Airbnb-inspired lodging application for exploring stays, managing listings, and sharing reviews.*

[![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com)
[![EJS](https://img.shields.io/badge/Views-EJS-B4CA65?style=flat-square)](https://ejs.co)
[![Cloudinary](https://img.shields.io/badge/Images-Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white)](https://cloudinary.com)

[🚀 Getting Started](#getting-started) · [🏗️ Architecture](#architecture) · [✨ Features](#features) · [🌐 Live Demo](#live-demo)

</div>

---

## 🧭 About Wanderlust

Wanderlust is a full-stack lodging marketplace project built with Express, EJS, and MongoDB. Visitors can browse accommodation listings and view their details, photos, reviews, and map locations. Registered users can create listings, manage listings they own, and leave reviews.

The application renders pages on the server with EJS. MongoDB stores users, listings, reviews, and sessions; Cloudinary stores listing images; and Mapbox provides location geocoding and maps.

---

<a name="features"></a>

## ✨ Features

| Feature | Description |
|---|---|
| **Browse stays** | View available listings and open a page with the listing description, price, location, and reviews |
| **Accounts** | Sign up, log in, and log out using Passport Local |
| **Create listings** | Authenticated users can add a listing with an uploaded image |
| **Manage your listings** | Listing owners can edit or delete their own listings |
| **Cloud image uploads** | Listing photos are uploaded to Cloudinary |
| **Location maps** | Listing locations are geocoded with Mapbox and shown on a map |
| **Reviews** | Logged-in users can leave a comment and 1–5 star rating; review authors can delete their reviews |
| **Input validation** | Joi validates listing and review form data |
| **Session persistence** | Express sessions are stored in MongoDB, with flash messages for user feedback |
| **Responsive interface** | EJS templates use Bootstrap styling for a responsive layout |

---

<a name="architecture"></a>

## 🏗️ Architecture

```text
Browser
   │
   ▼
Express routes ──► authentication, authorization, and validation middleware
   │
   ▼
Controllers ─────► Mongoose models ─────► MongoDB Atlas
   │
   ├─────────────► Cloudinary (listing images)
   └─────────────► Mapbox (geocoding and listing maps)
   │
   ▼
EJS templates and static assets
```

### Main routes

| Route | Purpose |
|---|---|
| `/` | Redirects to the listings page |
| `/listings` | Browse listings |
| `/listings/new` | Create a listing (login required) |
| `/listings/:id` | View a listing and its reviews |
| `/listings/:id/edit` | Edit a listing (owner only) |
| `/listings/:id/reviews` | Add a review (login required) |
| `/signup` and `/login` | Register or log in |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Server** | Node.js, Express |
| **Views and styling** | EJS, EJS-Mate, Bootstrap, custom CSS |
| **Database and sessions** | MongoDB Atlas, Mongoose, connect-mongo |
| **Authentication** | Passport, passport-local, passport-local-mongoose |
| **Validation** | Joi |
| **Image uploads** | Multer, Cloudinary |
| **Geocoding and maps** | Mapbox SDK, Mapbox GL JS |

---

## 📂 Project Structure

```text
.
├── Controllers/       # Listing, review, and user request handlers
├── Routes/            # Express route definitions
├── models/            # Mongoose models for listings, reviews, and users
├── views/             # EJS pages and shared layout partials
├── public/            # CSS, browser JavaScript, and static assets
├── init/              # Sample listing data and database initialization
├── utils/             # Express error and async helpers
├── app.js             # Express app, middleware, and server startup
└── schema.js          # Joi validation schemas
```

---

<a name="getting-started"></a>

## 🚀 Getting Started

### Prerequisites

- Node.js `24.18.0` (the version specified in `package.json`)
- A MongoDB Atlas database
- A Cloudinary account for listing image uploads
- A Mapbox access token for geocoding and maps

### 1. Install dependencies

```bash
git clone https://github.com/mayurigade-hub/airbnb_Major_Project_MERN.git
cd airbnb_Major_Project_MERN
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
ATLAS_URL=mongodb+srv://<username>:<password>@<cluster>/<database>
SECRET_KEY=replace_with_a_long_random_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_LINK=your_mapbox_access_token
```

Use your own credentials. URL-encode any reserved characters in the MongoDB username or password, and never commit `.env` to source control. The Mapbox token is used in the browser, so configure it as a public token and restrict it to your app’s domains.

Ensure your MongoDB Atlas network access rules allow connections from your development machine or deployment host.

### 3. Start the application

```bash
node app.js
```

Open [http://localhost:8080](http://localhost:8080).

---

<a name="live-demo"></a>

## 🌐 Live Demo

[https://airbnb-major-project-mern.onrender.com/](https://airbnb-major-project-mern.onrender.com/)

---

<div align="center">

*Built with Express, EJS, MongoDB, Cloudinary, and Mapbox.*

**Wanderlust — discover your next stay.**

</div>
