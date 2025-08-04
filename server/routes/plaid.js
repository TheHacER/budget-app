const express = require('express');
const router = express.Router();
const { createLinkToken, setAccessToken } = require('../services/plaidService');
const PlaidController = require('../controllers/plaidController');
const isAuthenticated = require('../middleware/isAuthenticated');

router.use(isAuthenticated);

router.get('/items', PlaidController.getPlaidItems);

router.post('/create_link_token', async (req, res) => {
  try {
    const linkToken = await createLinkToken();
    res.json({ link_token: linkToken });
  } catch (error) {
    res.status(500).json({ message: 'Error creating link token.', error: error.message });
  }
});

router.post('/set_access_token', async (req, res) => {
  const { public_token, institution_name } = req.body;
  try {
    const newItem = await setAccessToken(public_token, institution_name);
    res.json(newItem);
  } catch (error) {
    console.error('Error setting access token:', error);
    res.status(500).json({ message: 'Error setting access token.', error: error.message });
  }
});

module.exports = router;
