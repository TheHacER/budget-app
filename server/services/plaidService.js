const { Configuration, PlaidApi, PlaidEnvironments } = require('plaid');
const PlaidItem = require('../models/PlaidItem');

const configuration = new Configuration({
  basePath: PlaidEnvironments[process.env.PLAID_ENV],
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    },
  },
});

const plaidClient = new PlaidApi(configuration);

const createLinkToken = async () => {
  const response = await plaidClient.linkTokenCreate({
    user: {
      client_user_id: 'user-id', // This should be a unique ID for the user
    },
    client_name: 'Budget App',
    products: ['transactions'],
    country_codes: ['GB'],
    language: 'en',
  });
  return response.data.link_token;
};

const setAccessToken = async (publicToken, institutionName) => {
  const exchangeResponse = await plaidClient.itemPublicTokenExchange({
    public_token: publicToken,
  });
  const accessToken = exchangeResponse.data.access_token;
  const itemId = exchangeResponse.data.item_id;

  await PlaidItem.create(itemId, accessToken, institutionName);
  return {
    item_id: itemId,
    access_token: accessToken,
    institution_name: institutionName,
  };
};

const getTransactions = async (accessToken) => {
  const response = await plaidClient.transactionsSync({
    access_token: accessToken,
  });
  return response.data.added;
};

module.exports = {
  createLinkToken,
  setAccessToken,
  getTransactions,
};
