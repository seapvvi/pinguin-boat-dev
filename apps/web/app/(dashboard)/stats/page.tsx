'use client';
import { useEffect, useState } from 'react';
import { Cpu, Activity, Server, Users, Terminal, Clock } from 'lucide-react';
import { Card, KPICard, StatGrid, Skeleton, ErrorMessage, Button } from '@pinguin/ui';
import { PageLayout } from '@/components/layout/PageLayout';
import { fetchMetricsSnapshots, type SystemMetricsSnapshot } from '@/lib/api';
import { formatNumber, formatDuration } from '@/lib/utils';
import { useVisibleInterval } from '@/lib/hooks';
import dynamic from 'next/dynamic';

const StatsChart = dynamic(() => import('@/components/charts/StatsChart'), { ssr: false });

export default function StatsPage() {
  const [snapshots, setSnapshots] = useState<SystemMetricsSnapshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSnapshots = async () => {
    try {
      const response = await fetchMetricsSnapshots();
      setSnapshots(response.data?.snapshots ?? []);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'could not load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSnapshots();
  }, []);

  useVisibleInterval(loadSnapshots, 30000);

  const latest = snapshots[snapshots.length - 1];

  const chartData = snapshots.map((s) => ({
    time: new Date(s.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    cpu: Number(s.cpuUsage.toFixed(1)),
    ram: Number(s.ramUsage.toFixed(1)),
  }));

  const axis = {
    stroke: 'var(--line)',
    tick: { fill: 'var(--ink-dim)', fontSize: 10, fontFamily: 'var(--f-mono)' },
  } as const;

  const tooltip = {
    backgroundColor: 'var(--bar)',
    border: '1px solid var(--line)',
    borderRadius: 'var(--radius-sm)',
    labelStyle: { color: 'var(--ink-dim)', fontFamily: 'var(--f-mono)', fontSize: 10 },
    itemStyle: { color: 'var(--ink)', fontFamily: 'var(--f-mono)', fontSize: 10 },
  } as const;

  if (error) {
    return (
      <PageLayout title="Statistiques">
        <ErrorMessage title="Chargement impossible" message={error} onRetry={loadSnapshots} />
      </PageLayout>
    );
  }

  const kpis = latest
    ? [
        { icon: <Cpu size={16} />, label: 'CPU', value: `${latest.cpuUsage.toFixed(1)}%` },
        { icon: <Activity size={16} />, label: 'RAM', value: `${latest.ramUsage.toFixed(1)}%` },
        { icon: <Server size={16} />, label: 'Serveurs', value: formatNumber(latest.guildCount) },
        { icon: <Users size={16} />, label: 'Membres', value: formatNumber(latest.userCount) },
        { icon: <Terminal size={16} />, label: 'Commandes', value: formatNumber(latest.commandCount) },
        { icon: <Clock size={16} />, label: 'Disponibilité', value: formatDuration(latest.uptimeSeconds) },
      ]
    : [];

  return (
    <PageLayout
      title="Statistiques"
      description="Mis à jour toutes les 30 secondes."
      actions={
        <Button size="sm" onClick={loadSnapshots}>
          Actualiser
        </Button>
      }
    >
      <StatGrid>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))
          : kpis.map((kpi) => (
              <KPICard key={kpi.label} label={kpi.label} value={kpi.value} icon={kpi.icon} />
            ))}
      </StatGrid>

      <div className="stack">
        <Card>
          <div className="panel__head">
            <h2 className="panel__title">CPU et mémoire</h2>
              <span className="label">dernières 24 h</span>
            </div>
            {loading ? (
              <Skeleton style={{ height: '16rem', width: '100%' }} />
            ) : chartData.length > 0 ? (
              <div style={{ width: '100%', height: 260 }}>
                <StatsChart data={chartData} axis={axis} tooltip={tooltip} />
              </div>
            ) : (
              <p className="caption" style={{ paddingBlock: '2rem', textAlign: 'center' }}>
                Aucune mesure enregistrée pour l’instant.
              </p>
            )}
          </Card>

          <Card>
            <div className="panel__head">
              <h2 className="panel__title">Dernières mesures</h2>
              <span className="label">huit dernières</span>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="table" aria-label="Dernières mesures du système">
                <thead>
                  <tr>
                    <th scope="col">Heure</th>
                    <th scope="col">CPU</th>
                    <th scope="col">RAM</th>
                    <th scope="col">Serveurs</th>
                    <th scope="col">Membres</th>
                    <th scope="col">Commandes</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshots.slice(-8).reverse().map((s) => (
                    <tr key={s.timestamp}>
                      <td>{new Date(s.timestamp).toLocaleTimeString('en-GB')}</td>
                      <td>{s.cpuUsage.toFixed(1)}%</td>
                      <td>{s.ramUsage.toFixed(1)}%</td>
                      <td>{formatNumber(s.guildCount)}</td>
                      <td>{formatNumber(s.userCount)}</td>
                      <td>{formatNumber(s.commandCount)}</td>
                    </tr>
                  ))}
                  {snapshots.length === 0 && (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: '1.6rem' }}>
                        <span className="caption">Aucune mesure pour l’instant</span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
      </div>
    </PageLayout>
  );
}
