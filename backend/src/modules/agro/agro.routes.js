const express = require('express');
const agroController = require('./agro.controller');
const { authenticate } = require('../../middleware/auth');

const router = express.Router();

router.get('/weather', agroController.getCurrentWeather);
router.get('/forecast', agroController.getWeatherForecast);
router.post('/irrigation-advice', authenticate, agroController.getIrrigationAdvice);
router.get('/soil', authenticate, agroController.getSoilData);
router.get('/satellite', authenticate, agroController.getSatelliteImagery);

module.exports = router;
