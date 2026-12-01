/** A single, static product visual. No invented numbers: values stay as "—". */
export function DashboardVisual() {
  return (
    <div
      className="dash-shot"
      role="img"
      aria-label="pinguin boat dashboard preview: overview, modules and audit log"
    >
      <div className="dash-shot__bar">
        <span className="dash-shot__brand">pinguin boat</span>
        <span className="dash-shot__crumb">overview</span>
      </div>

      <div className="dash-shot__body">
        <div className="dash-shot__side" aria-hidden="true">
          <span className="is-active">overview</span>
          <span>servers</span>
          <span>modules</span>
          <span>audit log</span>
          <span>settings</span>
        </div>

        <div className="dash-shot__main">
          <div className="dash-shot__head">
            <span className="dash-shot__title">Overview</span>
            <span className="dash-shot__pill">alpha</span>
          </div>

          <div className="dash-shot__kpis">
            <div>
              <span className="dash-shot__kpi-label">servers</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
            <div>
              <span className="dash-shot__kpi-label">members</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
            <div>
              <span className="dash-shot__kpi-label">events / 24h</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
            <div>
              <span className="dash-shot__kpi-label">open tickets</span>
              <span className="dash-shot__kpi-value">—</span>
            </div>
          </div>

          <div className="dash-shot__rows" aria-hidden="true">
            <div>
              <span>moderation</span>
              <span className="dash-shot__tag">on</span>
            </div>
            <div>
              <span>automod</span>
              <span className="dash-shot__tag">on</span>
            </div>
            <div>
              <span>tickets</span>
              <span className="dash-shot__tag">off</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
