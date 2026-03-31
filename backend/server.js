const express = require('express');
const cors = require('cors');
const alarmRoutes = require('./routes/alarm');
const popupRoutes = require('./routes/popup');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/alarm', alarmRoutes);
app.use('/popup', popupRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});