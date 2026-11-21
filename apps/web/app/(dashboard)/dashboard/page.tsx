'use client';

import { useEffect, useState } from 'react';
import { Server, Users, TrendingUp, MessageSquare } from 'lucide-react';
import { Card, KPICard, StatGrid, Skeleton, EmptyState } from '@pinguin/ui';
import { ErrorMessage } from '@pinguin/ui';
import { PageLayout } from '@/components/layout/PageLayout';
import { fetchBotStats, fetchChangelogs, fetchGuilds, api } from '@/lib/api';
import { InviteBotButton } from '@/components/InviteBotButton';
import { formatNumber } from '@/lib/utils';
import type { BotStats, Changelog, GuildItemDTO, LeaderboardEntry } from '@pinguin/shared';

interface Donor {
  id: string;
  username: string;
  amount: number;
  message: string | null;
}

interface OverviewData {
  stats: BotStats | null;
  changelogs: Changelog[];
  topXP: LeaderboardEntry[];
  topGuilds: GuildItemDTO[];
  donors: Donor[];
}

export default function OverviewPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, changelogsRes, guildsRes, donorsRes, lbRes] = await Promise.allSettled([
        fetchBotStats(),
        fetchChangelogs({ page: '1', limit: '5' }),
        fetchGuilds(),
        api.get<{ data: { donors: Donor[] } }>('/api/donors'),
        api.get<{ data: { entries: LeaderboardEntry[] } }>('/api/overview/leaderboard/global?limit=5'),
      ]);
      setData({
        stats: statsRes.status === 'fulfilled' ? statsRes.value.data ?? null : null,
        changelogs: changelogsRes.status === 'fulfilled' ? changelogsRes.value.data?.entries ?? [] : [],
        topXP:
          lbRes.status === 'fulfilled'
            ? (
                (
                  lbRes.value.data as
                    | { entries?: Array<Partial<LeaderboardEntry> & { totalXp?: number }> }
                    | undefined
                )?.entries?.map((e: Partial<LeaderboardEntry> & { totalXp?: number }) => ({
                  rank: e.rank ?? 0,
                  userId: String(e.userId ?? ''),
                  username: String(e.username ?? 'inconnu'),
                  avatar: String(e.avatar ?? ''),
                  xp: Number(e.totalXp ?? e.xp ?? 0),
                  level: Number(e.level ?? 0),
                  guildId: String(e.guildId ?? ''),
                })) ?? []
              )
            : [],
        topGuilds: guildsRes.status === 'fulfilled' ? guildsRes.value.data?.guilds?.slice(0, 5) ?? [] : [],
        donors: donorsRes.status === 'fulfilled' ? (donorsRes.value.data as { donors?: Donor[] })?.donors?.slice(0, 5) ?? [] : [],
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Chargement impossible');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (error) {
    return (
      <PageLayout title="Vue d’ensemble">
        <ErrorMessage title="Chargement impossible" message={error} onRetry={load} />
      </PageLayout>
    );
  }

  const stats = data?.stats as
    | (BotStats & { isOwner?: boolean; activeChannels?: number })
    | null;

  const kpis = stats
    ? [
        { icon: <Server size={16} />, label: 'Serveurs', value: formatNumber(stats.totalGuilds) },
        { icon: <Users size={16} />, label: 'Membres', value: formatNumber(stats.totalUsers) },
        { icon: <TrendingUp size={16} />, label: 'En ligne', value: formatNumber(stats.onlineMembers ?? 0) },
        { icon: <MessageSquare size={16} />, label: 'Canaux actifs', value: formatNumber(stats.activeChannels ?? 0) },
      ]
    : [];

  return (
    <PageLayout
      title="Vue d’ensemble"
      description="Les chiffres du bot, lus directement depuis l’API."
      actions={<InviteBotButton />}
    >
      <StatGrid>
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))
          : kpis.map((kpi) => (
              <KPICard key={kpi.label} label={kpi.label} value={kpi.value} icon={kpi.icon} />
            ))}
      </StatGrid>

      {data && data.donors.length > 0 && (
        <Card>
          <div className="panel__head">
            <h2 className="panel__title">Soutiens</h2>
          </div>
          <div className="panel__body">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {data.donors.map((d) => (
                <span className="badge badge--default" key={d.id}>
                  {d.username} · {d.amount.toFixed(2)} €
                </span>
              ))}
            </div>
          </div>
        </Card>
      )}

      <div className="content-grid">
        <div className="content-grid__body stack">
          <Card>
            <div className="panel__head">
              <h2 className="panel__title">XP global</h2>
              <span className="label">top cinq</span>
            </div>
            <div className="panel__body">
              {loading ? (
                <div className="stack">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : data?.topXP.length === 0 ? (
                <EmptyState title="Aucune donnée" description="Le classement XP est vide pour l’instant." />
              ) : (
                data?.topXP.map((entry, i) => (
                  <div className="kv" key={entry.userId}>
                    <span className="kv__key">#{i + 1}</span>
                    <span className="kv__value" style={{ flex: 1, textAlign: 'left', marginLeft: '0.6rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {entry.username}
                    </span>
                    <span className="kv__value">{entry.level} niv.</span>
                    <span className="kv__value">{formatNumber(entry.xp)} xp</span>
                  </div>
                ))
              )}
            </div>
          </Card>

          <Card>
            <div className="panel__head">
              <h2 className="panel__title">Meilleurs serveurs</h2>
              <span className="label">top cinq</span>
            </div>
            <div className="panel__body">
              {loading ? (
                <div className="stack">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : data?.topGuilds.length === 0 ? (
                <EmptyState title="Aucun serveur" description="Aucun serveur n’est encore enregistré." />
              ) : (
                data?.topGuilds.map((g) => (
                  <div className="kv" key={g.id}>
                    <span className="kv__key" style={{ maxWidth: '16ch', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {g.name}
                    </span>
                    <span className="kv__value">
                      <span className="badge badge--default">{g.botPresent ? 'présent' : 'absent'}</span>
                    </span>
                  </div>
                ))
              )}
            </div>
          </Card>

          <Card>
            <div className="panel__head">
              <h2 className="panel__title">Journal des versions</h2>
              <span className="label">cinq dernières</span>
            </div>
            <div className="panel__body">
              {loading ? (
                <div className="stack">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-14 w-full" />
                  ))}
                </div>
              ) : data?.changelogs.length === 0 ? (
                <EmptyState title="Rien de publié" description="Aucune note de version pour l’instant." />
              ) : (
                data?.changelogs.map((cl) => (
                  <div className="kv" key={cl.id} style={{ alignItems: 'flex-start' }}>
                    <span className="kv__key" style={{ flexShrink: 0 }}>v{cl.version}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: 'var(--ink)', fontSize: 'var(--text-sm)' }}>{cl.title}</div>
                      {cl.content && (
                        <div className="caption" style={{ marginTop: '0.2rem' }}>{cl.content.slice(0, 120)}</div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
