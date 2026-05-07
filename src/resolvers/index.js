import Resolver from '@forge/resolver';
import { asApp, route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getSpaceName', async (req) => {
  const spaceKey = req.payload?.spaceKey;
  if (!spaceKey) {
    throw new Error('Missing spaceKey in resolver payload');
  }

  const spacePath = route`/wiki/api/v2/spaces?keys=${spaceKey}`;
  console.log('Fetching Confluence space for key:', spaceKey);
  const response = await asApp().requestConfluence(spacePath);
  console.log('Confluence response status:', response.status);
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Confluence API error ${response.status}: ${body}`);
  }

  const data = await response.json();
  const space = data?.results?.[0];
  return { name: space?.name || null };
});

export const handler = resolver.getDefinitions();
