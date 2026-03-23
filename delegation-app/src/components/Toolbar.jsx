export default function Toolbar({ onSave, onLoad, onAddStaff, onClear, onPrint }) {
  return (
    <div className="toolbar screen-only" role="toolbar" aria-label="Verktygsfält">
      <div className="toolbar-group">
        <button
          className="btn btn-primary"
          onClick={onSave}
          aria-label="Spara formulär som JSON-fil"
          title="Välj filnamn och plats"
        >
          💾 Spara
        </button>

        <button
          className="btn btn-secondary"
          onClick={onLoad}
          aria-label="Öppna JSON-fil"
          title="Öppna ett sparat formulär"
        >
          📂 Öppna
        </button>
      </div>

      <div className="toolbar-group">
        <button
          className="btn btn-primary"
          onClick={onAddStaff}
          aria-label="Lägg till ny personalrad"
        >
          + Lägg till personal
        </button>
      </div>

      <div className="toolbar-group">
        <button
          className="btn btn-accent"
          onClick={onPrint}
          aria-label="Skriv ut formuläret"
          title="Öppnar utskriftsdialog"
        >
          🖨️ Skriv ut
        </button>

        <button
          className="btn btn-danger"
          onClick={() => {
            if (confirm('Rensa formuläret? Alla ändringar kommer att tas bort.')) {
              onClear()
            }
          }}
          aria-label="Rensa formuläret"
          title="Återställ till tomt formulär"
        >
          Rensa formulär
        </button>
      </div>
    </div>
  )
}
