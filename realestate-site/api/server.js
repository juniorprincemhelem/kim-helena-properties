require('dotenv').config();
const express = require('express');
const app = express();

// Setup server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Setup API routes
app.get('/getProperties', (req, res) => {
  res.json([
    {
      id: 'hh-1042',
      lot_number: '1042',
      title: 'Craftsman on Birchwood',
      address: '214 Birchwood Lane',
      city: 'Asheville',
      state: 'NC',
      zip: '28801',
      price: 512000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2380,
      lot_sqft: 6500,
      year_built: 1998,
      property_type: 'Single Family',
      status: 'For Sale',
      description: 'A restored craftsman with original fir floors, rebuilt kitchen with soapstone counter and 6-burner range.'
    }
  ]);
});

// Setup default route
app.get('*', (req, res) => {
  res.status(404).send('404 Not Found');
});