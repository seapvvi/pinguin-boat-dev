"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  Heart,
  MessageCircle,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { Card, Skeleton, KPICard, StatGrid } from "@pinguin/ui";
import { PageLayout } from "@/components/layout/PageLayout";
import { api } from "@/lib/api";

const KOFI_URL = "https://ko-fi.com/pvvi";

interface Donor {
  id: string;
  userId: string;
  username: string;
  avatarUrl: string | null;
  amount: number;
  message: string | null;
}

const PERKS = [
  {
    icon: <Shield size={16} />,
    title: "Rôle donateur Discord",
    desc: "Un rôle exclusif sur notre serveur officiel.",
  },
  {
    icon: <MessageCircle size={16} />,
    title: "Salon privé",
    desc: "Un espace pour échanger directement avec l’équipe.",
  },
  {
    icon: <Star size={16} />,
    title: "Badge sur votre profil",
    desc: "Un badge donateur visible dans le dashboard.",
  },
  {
    icon: <Heart size={16} />,
    title: "Soutien visible",
    desc: "Votre nom apparaît dans la liste des soutiens.",
  },
];

export default function SupportPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ data?: { donors?: Donor[] }; donors?: Donor[] }>("/api/donors")
      .then((res) => {
        const list = res?.data?.donors ?? res?.donors ?? [];
        setDonors(list);
      })
      .finally(() => setLoading(false));
  }, []);

  const sortedDonors = [...donors].sort((a, b) => b.amount - a.amount);

  return (
    <PageLayout
      title="Soutenir pinguin boat"
      description="Les dons couvrent l’hébergement et le temps de développement. Aucune fonctionnalité n’est verrouillée."
      actions={
        <a href={KOFI_URL} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
          <ExternalLink size={16} aria-hidden="true" /> Soutenir le projet
        </a>
      }
    >
      <StatGrid>
        <KPICard
          label="Soutiens"
          value={loading ? "—" : String(donors.length)}
          icon={<Users size={16} />}
        />
        <KPICard
          label="Total récolté"
          value={loading ? "—" : `${donors.reduce((s, d) => s + d.amount, 0).toFixed(0)} €`}
          icon={<Heart size={16} />}
        />
      </StatGrid>

      <Card>
        <div className="panel__head">
          <h2 className="panel__title">À partir de 5 €</h2>
          <span className="label">Avantages cosmétiques et communautaires</span>
        </div>
        <div className="panel__body">
          <p className="note">Tous les modules du bot restent gratuits.</p>
          <div className="perks-grid">
            {PERKS.map((p) => (
              <article key={p.title}>
                <span aria-hidden="true" className="perk-icon">{p.icon}</span>
                <h3 className="card-title">{p.title}</h3>
                <p className="note">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div className="panel__head">
          <h2 className="panel__title">Ils soutiennent le projet</h2>
          <span className="label">{donors.length} soutiens</span>
        </div>
        <div className="panel__body">
          {loading ? (
            <Skeleton className="h-32 w-full" />
          ) : sortedDonors.length === 0 ? (
            <p className="note">Soyez le premier à soutenir le projet.</p>
          ) : (
            <div className="stack">
              {sortedDonors.map((d) => (
                <div className="kv" key={d.id}>
                  <span className="kv__key">{d.username}</span>
                  <span className="kv__value">{d.amount.toFixed(2)} €</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </PageLayout>
  );
}
