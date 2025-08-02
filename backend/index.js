const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const shortid = require('shortid');
const validUrl = require('valid-url');

const app = express();
const Port = 5000;


app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://localhost:27017/urlshort', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));


const urlSchema = new mongoose.Schema({
  originalUrl: String,
  shortId: String,
});

const Url = mongoose.model('Url', urlSchema);


app.post('/url', async (req, res) => {
  const { originalUrl } = req.body;

 
  if (!validUrl.isWebUri(originalUrl)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    let exist = await Url.findOne({ originalUrl });
    if (exist) {
      return res.json({ shortUrl: `${req.headers.host}/${exist.shortId}` });
    }

    const shortId = shortid.generate();
    const newUrl = new Url({ originalUrl, shortId });
    await newUrl.save();

    res.json({ shortUrl: `${req.headers.host}/${shortId}` });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

app.get('/:shortId', async (req, res) => {
  const { shortId } = req.params;

  try {
    const found = await Url.findOne({ shortId });
    if (found) {
      return res.redirect(found.originalUrl);
    } else {
      return res.status(404).send('URL not found');
    }
  } catch (err) {
    res.status(500).send('Server error');
  }
});


app.listen(Port, () => {
  console.log(`Server running at http://localhost:${Port}`);
});
