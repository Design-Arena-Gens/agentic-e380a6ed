import nextDynamic from 'next/dynamic';

export const dynamic = 'force-dynamic';

const ClientApp = nextDynamic(() => import('../components/ClientApp'), {
  ssr: false
});

export default function Page() {
  return <ClientApp />;
}
