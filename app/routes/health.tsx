import type { LoaderFunctionArgs } from '@remix-run/node';
import { json } from '@remix-run/node';

export async function loader(_args: LoaderFunctionArgs) {
  return json({ status: 'healthy', branch: 'ts5.1', typescript: '5.1.6' });
}
