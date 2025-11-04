const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connect } = require('./config/db')


const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());


const port = process.env.PORT || 4000;
connect().then(() => {
    app.listen(port, () => console.log(`API running on http://localhost:${port}`));
});