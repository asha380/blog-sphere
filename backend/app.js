let express = require('express');
let mainRoute = require('./src/routes/mian.route');
require('dotenv').config();
let cors = require('cors');
let app = express();
let mongoose = require('mongoose');
let port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

let dburl = process.env.dbURL;
mongoose.connect(dburl)
  .then(() => console.log('db connected'))
  .catch((e) => console.log('error :', e));

// Health check route
app.get('/', (req, res) => {
  res.send('BlogSphere Backend API is running!');
});

app.use('/api', mainRoute);

// Local development ke liye listen, Vercel par serverless export
if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log('server running on port :', port);
  });
}

module.exports = app;