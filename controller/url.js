const URL = require('../models/url')
const { nanoid } = require('nanoid');

async function HandleGenerateShortId(req, res) {
    const body = req.body;
    if (!body.url) {
        return res.status(400).json({ error: 'url is required' });
    }
    const shortId = nanoid(10);
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.json({ id: shortId });
}

async function HandleUrlRedirect(req, res) {
    const shortId = req.params.id;
    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                }
            }
        });

    res.redirect(entry.redirectURL);
}

async function HandleGetAnalytics(req, res) {
    const shortId = req.params.id;
    const entry = await URL.findOne({ shortId: shortId });
    res.json({
        clicks: entry.visitHistory.length,
        History: entry.visitHistory,
    }
    );
}

module.exports = {
    HandleGenerateShortId,
    HandleUrlRedirect,
    HandleGetAnalytics
};