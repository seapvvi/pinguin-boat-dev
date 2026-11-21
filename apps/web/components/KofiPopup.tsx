'use client';

import { Card, Button, Modal } from '@pinguin/ui';

const KOFI_URL = 'https://ko-fi.com/pvvi';

interface KofiPopupProps {
  onClose: () => void;
}

export default function KofiPopup({ onClose }: KofiPopupProps) {
  return (
    <Modal open onClose={onClose} title="Avant de continuer">
      <Card>
        <p className="note">
          Le montant minimum pour obtenir les privilèges est de <strong>5 €</strong>.
        </p>
        <p className="note" style={{ marginTop: '0.6rem' }}>
          Indiquez votre identifiant Discord dans le message lors du paiement.
        </p>
      </Card>
      <p className="caption" style={{ marginTop: '0.9rem' }}>
        Activez le mode développeur dans Discord pour trouver votre identifiant.
      </p>
      <div className="modal__actions">
        <Button variant="ghost" onClick={onClose}>
          Plus tard
        </Button>
        <a className="btn btn--solid" href={KOFI_URL} target="_blank" rel="noopener noreferrer" onClick={onClose}>
          Faire un don
        </a>
      </div>
    </Modal>
  );
}
