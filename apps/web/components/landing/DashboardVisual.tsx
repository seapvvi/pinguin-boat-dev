/** A single, static product visual. No invented numbers: values stay as "—". */
export function DashboardVisual() {
  return (
    <div
      className="dash-shot"
      role="img"
      aria-label="Aperçu du dashboard pinguin boat : vue d'ensemble, modules et journal d'audit"
    >
      <div className="dash-shot__bar">
        <span className="dash-shot__brand">pinguin boat</span>
        <span className="dash-shot__crumb">Vue d&apos;ensemble</span>
      </div>

      <div className="dash-shot__body">
        <div className="dash-shot__side" aria-hidden="true">
          <span className="is-active">Vue d&apos;ensemble</span>
          <span>Serveurs</span>
          <span>Modules</span>
          <span>Docs</span>
          <span>Support</span>
        </div>

        <div className="dash-shot__main">
          <div className="dash-shot__head">
            <span className="dash-shot__title">Vue d&apos;ensemble</span>
            <span className="dash-shot__pill">alpha</span>
          </div>

          <div className="dash-shot__kpis">
            <div>
              <span className="dash-shot__kpi-label">Serveurs</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
            <div>
              <span className="dash-shot__kpi-label">Membres</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
            <div>
              <span className="dash-shot__kpi-label">Commandes</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
            <div>
              <span className="dash-shot__kpi-label">En ligne</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
          </div>

          <div className="dash-shot__rows" aria-hidden="true">
            <div>
              <span>Modération</span>
              <span className="dash-shot__tag">activé</span>
            </div>
            <div>
              <span>Automod</span>
              <span className="dash-shot__tag">activé</span>
            </div>
            <div>
              <span>Tickets</span>
              <span className="dash-shot__tag">désactivé</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
