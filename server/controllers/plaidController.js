const PlaidItem = require('../models/PlaidItem');

class PlaidController {
  static async getPlaidItems(req, res) {
    try {
      const items = await PlaidItem.findAll();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).json({ message: 'Server error fetching Plaid items.' });
    }
  }
}

module.exports = PlaidController;
