const express = require('express');
const Record = require('../models/record');
const router = express.Router();

// Build filter object from query parameters
function buildFilter(query) {
    const f = {};
    if (query.end_year) f.end_year = Number(query.end_year);
    if (query.sector) f.sector = { $in: query.sector.split(',') };
    if (query.topic) f.topic = { $in: query.topic.split(',') };
    if (query.region) f.region = { $in: query.region.split(',') };
    if (query.country) f.country = { $in: query.country.split(',') };
    if (query.minIntensity) f.intensity = { $gte: Number(query.minIntensity) };
    if (query.maxIntensity) {
        f.intensity = f.intensity || {};
        f.intensity.$lte = Number(query.maxIntensity);
    }
    return f;
}

// GET /api/records?page=1&limit=100&topic=A&region=B
router.get('/', async (req, res) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(1000, Number(req.query.limit) || 200);
        const skip = (page - 1) * limit;
        const filter = buildFilter(req.query);
        const [items, total] = await Promise.all([
            Record.find(filter).skip(skip).limit(limit).lean(),
            Record.countDocuments(filter)
        ]);
        res.json({ page, limit, total, items });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Aggregation: counts & average intensity by region and end_year
router.get('/agg/region-year', async (req, res) => {
    try {
        const match = buildFilter(req.query);
        const agg = [
            { $match: match },
            { $group: { _id: { region: "$region", year: "$end_year" }, count: { $sum: 1 }, avgIntensity: { $avg: "$intensity" } } },
            { $project: { _id: 0, region: "$_id.region", year: "$_id.year", count: 1, avgIntensity: 1 } },
            { $sort: { region: 1, year: 1 } }
        ];
        const resu = await Record.aggregate(agg);
        res.json(resu);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Aggregation: topics over years
router.get('/agg/topics-year', async (req, res) => {
    try {
        const match = buildFilter(req.query);
        const agg = [
            { $match: match },
            { $group: { _id: { topic: "$topic", year: "$end_year" }, count: { $sum: 1 }, avgIntensity: { $avg: "$intensity" } } },
            { $project: { _id: 0, topic: "$_id.topic", year: "$_id.year", count: 1, avgIntensity: 1 } },
            { $sort: { topic: 1, year: 1 } }
        ];
        const out = await Record.aggregate(agg);
        res.json(out);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
