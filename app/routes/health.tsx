import type { LoaderFunctionArgs } from '@remix-run/node';
import { json } from '@remix-run/node';

export async function loader(_args: LoaderFunctionArgs) {
  return json({ status: 'healthy', branch: 'ts4.9', typescript: '4.9.5' });
}
