import React, { useState, useEffect } from 'react';
import * as api from '../../services/api';
import { Button, Card, CardHeader, CardContent, Typography, Box, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { Refresh } from '@mui/icons-material';
import PlaidLinkButton from '../PlaidLinkButton';

function PlaidAccountManager() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAccounts = async () => {
    try {
      const data = await api.getPlaidItems();
      setAccounts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleSync = async (itemId) => {
    try {
      await api.syncTransactions(itemId);
      fetchAccounts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAccountAdded = () => {
    fetchAccounts();
  };

  if (loading) {
    return <Typography>Loading accounts...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <Card>
      <CardHeader
        title="Plaid Connections"
        subheader="Manage your linked bank accounts."
        action={
          <PlaidLinkButton onAccessTokenSet={handleAccountAdded} />
        }
      />
      <CardContent>
        <List>
          {accounts.map((account) => (
            <ListItem
              key={account.id}
              secondaryAction={
                <IconButton edge="end" aria-label="sync" onClick={() => handleSync(account.item_id)}>
                  <Refresh />
                </IconButton>
              }
            >
              <ListItemText
                primary={account.institution_name}
                secondary={`Last synced: ${account.last_synced_at ? new Date(account.last_synced_at).toLocaleString() : 'Never'}`}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}

export default PlaidAccountManager;
