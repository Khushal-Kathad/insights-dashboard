require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connect } = require('./config/db');
const recordsRouter = require('./routes/records');
const filtersRouter = require('./routes/filters');

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/records', recordsRouter);
app.use('/api/filters', filtersRouter);

const port = process.env.PORT || 4000;
connect().then(() => {
    app.listen(port, () => console.log(`API running on http://localhost:${port}`));
});
