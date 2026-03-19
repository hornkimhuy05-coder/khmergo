const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./modules/auth/auth.routes');
const userRoutes = require('./modules/users/user.routes');
const destinationRoutes = require('./modules/destinations/destination.routes');
const tourRoutes = require('./modules/tours/tour.routes');
const hotelRoutes = require('./modules/hotels/hotel.routes');
const restaurantRoutes = require('./modules/restaurants/restaurant.routes');
const bookingRoutes = require('./modules/bookings/booking.routes');
const favoriteRoutes = require('./modules/favorites/favorite.routes');
const reviewRoutes = require('./modules/reviews/review.routes');
const errorMiddleware = require('./core/middlewares/error.middleware');
const { apiRateLimiter } = require('./core/middlewares/rateLimiter.middleware');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(apiRateLimiter);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'KhmerGo API', version: '1.0.0' });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/destinations', destinationRoutes);
app.use('/api/v1/tours', tourRoutes);
app.use('/api/v1/hotels', hotelRoutes);
app.use('/api/v1/restaurants', restaurantRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/favorites', favoriteRoutes);
app.use('/api/v1/reviews', reviewRoutes);

app.use(errorMiddleware);

module.exports = app;
