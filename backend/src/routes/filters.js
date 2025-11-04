const express = require('express');
const Record = require('../models/record');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const agg = [
            {
                $group: {
                    _id: null,
                    sectors: { $addToSet: "$sector" },
                    topics: { $addToSet: "$topic" },
                    regions: { $addToSet: "$region" },
                    countries: { $addToSet: "$country" },
                    pestles: { $addToSet: "$pestle" },
                    sources: { $addToSet: "$source" },
                    end_years: { $addToSet: "$end_year" }
                }
            },
            { $project: { _id: 0 } }
        ];
        const r = await Record.aggregate(agg);
        res.json(r[0] || {});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
