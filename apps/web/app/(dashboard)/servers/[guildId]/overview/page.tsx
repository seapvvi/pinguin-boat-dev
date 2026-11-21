'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Shield, Scale, MessageSquare, Terminal, Activity, Gift,
  Gamepad2, Star, ClipboardList, Users, Music,
  Hash, Clock, Command,
} from 'lucide-react';
import { Toggle, Button, KPICard, StatGrid } from '@pinguin/ui';
import { EmptyState, ErrorMessage } from '@pinguin/ui';
import { SkeletonPage } from '@/components/layout/SkeletonPage';
import { fetchGuildSettings, fetchModCases, updateGuildSettings, fetchAuditLogs } from '@/lib/api';
import { formatNumber, formatDate } from '@/lib/utils';
import type { GuildConfig, ModCase } from '@pinguin/shared';
import { ModuleName } from '@pinguin/shared';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useCountUp } from '@/hooks/useCountUp';
import dynamic from 'next/dynamic';

const OnboardingModal = dynamic(
  () => import('@/components/onboarding/OnboardingModal').then((m) => m.OnboardingModal),
  { ssr: false }
);
import { PageLayout, SectionCard, ModuleGrid } from '@/components/layout';

export default function GuildOverviewPage() {
  const { guildId } = useParams<{ guildId: string }>();
  const router = useRouter();
  const [config, setConfig] = useState<GuildConfig | null>(null);
  const [cases, setCases] = useState<ModCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);
  const [toggleError, setToggleError] = useState<string | null>(null);
  const [memberCount, setMemberCount] = useState<number>(0);
  const [channelCount, setChannelCount] = useState<number>(0);
  const [recentActivity, setRecentActivity] = useState<{ id?: string; action?: string; createdAt?: string }[]>([]);

  const onboarding = useOnboarding(guildId);

  const modules = [
    { key: ModuleName.MODERATION, label: 'Modération', icon: <Shield size={16} /> },
    { key: ModuleName.PROTECTION, label: 'Protection', icon: <Scale size={16} /> },
    { key: ModuleName.TICKETS, label: 'Tickets', icon: <MessageSquare size={16} /> },
    { key: ModuleName.LOGS, label: 'Journaux', icon: <Terminal size={16} /> },
    { key: ModuleName.LEVELS, label: 'Niveaux', icon: <Activity size={16} /> },
    { key: ModuleName.ECONOMY, label: 'Économie', icon: <Activity size={16} /> },
    { key: ModuleName.MUSIC, label: 'Musique', icon: <Music size={16} /> },
    { key: ModuleName.GIVEAWAYS, label: 'Giveaways', icon: <Gift size={16} /> },
    { key: ModuleName.MINIGAMES, label: 'Mini-jeux', icon: <Gamepad2 size={16} /> },
    { key: ModuleName.STARBOARD, label: 'Starboard', icon: <Star size={16} /> },
    { key: ModuleName.FORMS, label: 'Formulaires', icon: <ClipboardList size={16} /> },
    { key: ModuleName.CLANS, label: 'Clans', icon: <Users size={16} /> },
  ];

  const skeletonRows = modules.length > 4 ? 3 : modules.length <= 2 ? 1 : 2;

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, casesRes, auditRes] = await Promise.all([
        fetchGuildSettings(guildId),
        fetchModCases(guildId, { page: '1', limit: '5' }),
        fetchAuditLogs(guildId, { page: '1', limit: '10' }),
      ]);
      if (settingsRes.success && settingsRes.data) {
        const guild = settingsRes.data.guild;
        setConfig(guild);
        setMemberCount((guild as GuildConfig & { memberCount?: number }).memberCount ?? 0);
        setChannelCount((guild as GuildConfig & { channelCount?: number }).channelCount ?? 0);
      }
      if (casesRes.success && casesRes.data) setCases(casesRes.data.cases ?? []);
      if (auditRes.success && auditRes.data) setRecentActivity(auditRes.data.entries ?? []);
    } catch (e) {
      const is404 = e instanceof Error && e.message.includes('404');
      setError(is404 ? 'this server is not reachable' : (e instanceof Error ? e.message : 'could not load'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [guildId]);

  useEffect(() => {
    if (!loading && config) onboarding.checkOnboardingStatus();
  }, [loading, config?.id]);

  const handleModuleToggle = async (module: ModuleName, enabled: boolean) => {
    setToggling(module);
    setToggleError(null);
    try {
      const current = config?.disabledModules ?? [];
      const updated = enabled ? current.filter((m) => m !== module) : [...current, module];
      const res = await updateGuildSettings(guildId, { disabledModules: updated });
      if (res.success && res.data) setConfig(res.data.guild);
    } catch (e) {
      setToggleError(e instanceof Error ? e.message : 'the change did not save');
    } finally {
      setToggling(null);
    }
  };

  const isModuleEnabled = (module: ModuleName) => !config?.disabledModules.includes(module);

  const animatedMembers = useCountUp(memberCount || 0, 700);
  const animatedChannels = useCountUp(channelCount || 0, 700);
  const animatedCases = useCountUp(cases.length || 0, 700);

  if (error) {
    if (error === 'this server is not reachable') {
      return (
        <PageLayout title="Serveur introuvable">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', paddingBlock: '2rem' }}>
            <p className="note">Ce serveur n’est pas disponible pour vous, ou le bot n’y est pas.</p>
            <Button onClick={() => router.push('/servers')}>Retour aux serveurs</Button>
          </div>
        </PageLayout>
      );
    }
    return (
      <PageLayout title="Vue d’ensemble du serveur">
        <ErrorMessage title="Chargement impossible" message={error} onRetry={load} />
      </PageLayout>
    );
  }

  if (loading) {
    return <SkeletonPage rows={skeletonRows} />;
  }

  const stats = [
    { label: 'Membres', value: formatNumber(animatedMembers), icon: <Users size={16} /> },
    { label: 'Canaux', value: formatNumber(animatedChannels), icon: <Hash size={16} /> },
    { label: 'Cas de modération', value: formatNumber(animatedCases), icon: <Command size={16} /> },
    { label: 'Activité', value: recentActivity.length > 0 ? 'récente' : '—', icon: <Clock size={16} /> },
  ];

  return (
    <PageLayout
      title="Vue d’ensemble du serveur"
      description={`Identifiant : ${guildId}`}
      actions={
        <Button onClick={load} size="sm">
          Actualiser
        </Button>
      }
    >
      <StatGrid>
        {stats.map((s) => (
          <KPICard key={s.label} label={s.label} value={s.value} icon={s.icon} />
        ))}
      </StatGrid>

      <div className="content-grid">
        <div className="content-grid__body stack">
          <ModuleGrid>
            <SectionCard title="Modules" description="Un interrupteur par module" expandable>
              {toggleError && (
                <div style={{ border: '1px solid var(--error)', borderRadius: 'var(--radius-sm)', padding: '0.5rem 0.6rem', marginBottom: '0.7rem' }}>
                  <span className="field__error">{toggleError}</span>
                </div>
              )}

              <div>
                {modules.map((mod) => {
                  const enabled = isModuleEnabled(mod.key);
                  return (
                    <div className="switch-row" key={mod.key}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        <span aria-hidden="true" style={{ color: 'var(--ink-dim)', display: 'inline-flex' }}>
                          {mod.icon}
                        </span>
                        <div>
                          <div className="switch-row__title">{mod.label}</div>
                          <div className="switch-row__desc">{enabled ? 'activé sur ce serveur' : 'désactivé sur ce serveur'}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span className="badge badge--default">{enabled ? 'activé' : 'désactivé'}</span>
                        <Toggle
                          checked={enabled}
                          onChange={(v) => handleModuleToggle(mod.key, v)}
                          disabled={toggling === mod.key}
                          label={`toggle ${mod.label}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard title="Cas récents" description="Les cinq derniers">
              {cases.length === 0 ? (
                <EmptyState title="Aucun cas" description="Aucune action n’a encore été enregistrée sur ce serveur." />
              ) : (
                <div className="w-full overflow-x-auto">
                  <table className="table" aria-label="Cas de modération récents">
                    <thead>
                      <tr>
                        <th scope="col">Utilisateur</th>
                        <th scope="col">Type</th>
                        <th scope="col">Raison</th>
                        <th scope="col">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cases.map((c) => (
                        <tr key={c.id}>
                          <td>{c.userId.slice(0, 8)}…</td>
                          <td>
                            <span className="tag">{c.type.toLowerCase()}</span>
                          </td>
                          <td className="dim" style={{ maxWidth: '22ch', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {c.reason}
                          </td>
                          <td className="dim">{formatDate(c.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </SectionCard>
          </ModuleGrid>
        </div>

        <aside className="content-grid__plate">
          <SectionCard title="Journal d’audit" description="Les dix dernières entrées">
            {recentActivity.length === 0 ? (
              <p className="caption">Rien d’enregistré pour l’instant.</p>
            ) : (
              <div>
                {recentActivity.map((act, i: number) => (
                  <div className="kv" key={act.id ?? i}>
                    <span className="kv__key" style={{ maxWidth: '14ch', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {act.action ?? 'action'}
                    </span>
                    <span className="kv__value">{act.createdAt ? formatDate(act.createdAt) : ''}</span>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        </aside>
      </div>

      <OnboardingModal
        guildId={guildId}
        open={onboarding.open}
        currentStep={onboarding.currentStep}
        totalSteps={onboarding.totalSteps}
        data={onboarding.data}
        onClose={onboarding.skipOnboarding}
        onSkip={onboarding.skipOnboarding}
        onComplete={onboarding.completeOnboarding}
        onStepChange={onboarding.setStep}
        onNextStep={onboarding.nextStep}
        onPrevStep={onboarding.prevStep}
      />
    </PageLayout>
  );
}
