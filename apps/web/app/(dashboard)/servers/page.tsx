'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Input, Skeleton, EmptyState } from '@pinguin/ui';
import { ErrorMessage } from '@pinguin/ui';
import { PageLayout } from '@/components/layout/PageLayout';
import { fetchGuilds, api } from '@/lib/api';
import { formatNumber } from '@/lib/utils';
import type { GuildItemDTO } from '@pinguin/shared';

export default function ServersPage() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/overview';
  const [guilds, setGuilds] = useState<GuildItemDTO[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchGuilds();
      if (res.success && res.data) setGuilds(res.data.guilds);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Chargement impossible');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = guilds.filter((g) => g.name.toLowerCase().includes(search.toLowerCase()));

  const invite = (id: string) => {
    api
      .get<{ data: { url: string } }>(`/api/bot/invite?guild_id=${id}`)
      .then((res) => {
        const url = (res as { data?: { url: string } }).data?.url;
        if (url) window.open(url, '_blank');
      })
      .catch(() => {});
  };

  return (
    <PageLayout
      title="Serveurs"
      description="Choisissez un serveur à configurer."
      actions={
        <Input
          label="Rechercher"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: '14rem' }}
          aria-label="Rechercher un serveur"
        />
      }
    >
      {error && <ErrorMessage title="Chargement impossible" message={error} onRetry={load} />}

      {!error && loading && (
        <div className="server-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="card" className="h-36" />
          ))}
        </div>
      )}

      {!error && !loading && filtered.length === 0 && (
        <EmptyState
          title="Aucun serveur"
          description={search ? 'Aucun résultat pour cette recherche.' : 'Aucun serveur n’est disponible pour vous.'}
        />
      )}

      {!error && !loading && filtered.length > 0 && (
        <div className="rows">
          {filtered.map((g) => (
            <div className="rows__row" key={g.id}>
              <div style={{ minWidth: 0 }}>
                <div className="rows__title" style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {g.name}
                  <span className="badge badge--default">{g.botPresent ? 'présent' : 'absent'}</span>
                  <span className="badge badge--default">{g.premium !== 'FREE' ? 'premium' : 'gratuit'}</span>
                </div>
                <div className="rows__desc">
                  {formatNumber(g.memberCount)} membres · id {g.id}
                </div>
              </div>
              {g.botPresent ? (
                <Link href={`/servers/${g.id}${redirect}`} className="btn">
                  Ouvrir
                </Link>
              ) : (
                <button type="button" className="btn" onClick={() => invite(g.id)}>
                  Inviter
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </PageLayout>
  );
}
