'use client';

import { useEffect, useState } from 'react';
import { Button, Modal } from '@pinguin/ui';
import { getUser } from '@/lib/auth';

const DISCORD_URL = 'https://discord.gg/EJHhcYkXMQ';
const STORAGE_PREFIX = 'pinguin-alpha-seen-';

export function EarlyAlphaPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const user = await getUser();
      if (cancelled || !user) return;
      if (localStorage.getItem(`${STORAGE_PREFIX}${user.id}`) === '1') return;
      setOpen(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const close = async () => {
    const user = await getUser();
    if (user) localStorage.setItem(`${STORAGE_PREFIX}${user.id}`, '1');
    setOpen(false);
  };

  return (
    <Modal open={open} onClose={close} title="Le projet est en alpha">
      <p className="note">
        Certains réglages sont encore incomplets et le comportement peut évoluer
        entre deux mises à jour.
      </p>
      <p className="note" style={{ marginTop: '0.75rem' }}>
        Les bugs et les demandes de fonctionnalités se partagent sur le Discord.
      </p>
      <div className="modal__actions">
        <Button variant="secondary" onClick={close}>
          Compris
        </Button>
        <a className="btn btn--solid" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
          Rejoindre le Discord
        </a>
      </div>
    </Modal>
  );
}
