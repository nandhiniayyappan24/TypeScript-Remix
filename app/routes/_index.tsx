import type { LoaderFunctionArgs } from '@remix-run/node';
import { json } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';
import { describeVersion } from '../services/versionSignature';

export async function loader(_args: LoaderFunctionArgs) {
  return json({ message: 'Remix Full-stack Application', version: describeVersion() });
}

export default function Index() {
  const data = useLoaderData<typeof loader>();
  return (
    <main style={{ fontFamily: 'Segoe UI, sans-serif', padding: '2rem' }}>
      <h1>TypeScript Remix Monolithic</h1>
      <p>{data.message}</p>
      <p>{data.version}</p>
      <p><a href="/health">Health check</a></p>
    </main>
  );
}
