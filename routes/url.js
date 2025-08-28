const express = require('express');
const {
    HandleGenerateShortId,
    HandleUrlRedirect,
    HandleGetAnalytics
} = require('../controller/url');
const router = express.Router();

router.post('/', HandleGenerateShortId);

router.get('/:id', HandleUrlRedirect);

router.get('/analytics/:id',HandleGetAnalytics);

module.exports = router;