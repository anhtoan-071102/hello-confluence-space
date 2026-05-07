import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, useProductContext } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [spaceName, setSpaceName] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const context = useProductContext();
  const spaceKey = context?.extension?.space?.key;

  useEffect(() => {
    if (!spaceKey) {
      return;
    }

    setError(null);
    setLoading(true);

    invoke('getSpaceName', { spaceKey })
      .then((result) => {
        setSpaceName(result?.name || null);
      })
      .catch((err) => {
        console.error(err);
        setError('Không lấy được tên space từ Confluence API.');
      })
      .finally(() => setLoading(false));
  }, [spaceKey]);

  return (
    <>
      <Text>{spaceKey ? `Space key: ${spaceKey}` : 'Đang tải context...'}</Text>
      <Text>
        {loading
          ? 'Đang tải tên space...'
          : error
          ? error
          : `Tên space: ${spaceName}`}
      </Text>
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
