import React, { useCallback, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';
import * as api from '../services/api';
import { Button } from '@mui/material';

const PlaidLinkButton = ({ onAccessTokenSet }) => {
  const [linkToken, setLinkToken] = useState(null);
  const [error, setError] = useState(null);

  const generateToken = async () => {
    try {
      const response = await api.createLinkToken();
      setLinkToken(response.link_token);
    } catch (err) {
      setError(err.message);
    }
  };

  const onSuccess = useCallback(async (public_token, metadata) => {
    try {
      await api.setAccessToken(public_token, metadata.institution.name);
      onAccessTokenSet();
    } catch (err) {
      setError(err.message);
    }
  }, [onAccessTokenSet]);

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  React.useEffect(() => {
    if (!linkToken) {
      generateToken();
    }
  }, [linkToken]);

  if (error) {
    return <Button disabled>Error: {error}</Button>;
  }

  return (
    <Button onClick={() => open()} disabled={!ready} variant="outlined">
      Connect a bank account
    </Button>
  );
};

export default PlaidLinkButton;
