import Resolver from '@forge/resolver';
import { asApp, route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getSpaceName', async (req) => {
  const startTime = Date.now();
  const spaceKey = req.payload?.spaceKey;
  const accountId = req.context?.accountId;

  // Log 1: Function invoked
  console.log(JSON.stringify({
    level: 'INFO',
    event: 'function_invoked',
    functionName: 'getSpaceName',
    spaceKey,
    accountId,
  }));

  if (!spaceKey) {
    throw new Error('Missing spaceKey in resolver payload');
  }

  // Log 2: API request sent
  const endpoint = `/wiki/api/v2/spaces?keys=${spaceKey}`;
  console.log(JSON.stringify({
    level: 'INFO',
    event: 'api_request',
    endpoint,
  }));

  const spacePath = route`/wiki/api/v2/spaces?keys=${spaceKey}`;
  const response = await asApp().requestConfluence(spacePath);

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Confluence API error ${response.status}: ${body}`);
  }

  const data = await response.json();
  const space = data?.results?.[0];
  const result = { name: space?.name || null };

  // Log 3: Function completed successfully
  console.log(JSON.stringify({
    level: 'INFO',
    event: 'function_completed',
    functionName: 'getSpaceName',
    durationMs: Date.now() - startTime,
    resultSummary: { spaceName: result.name, found: result.name !== null },
  }));

  return result;
});

export const handler = resolver.getDefinitions();
