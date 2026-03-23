import { useRef } from 'react'

export default function Toolbar({ onSave, onLoad, onAddStaff, onClear, onPrint }) {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      onLoad(file)
      e.target.value = ''
    }
  }

  return (
    <div className="toolbar screen-only" role="toolbar" aria-label="Verktygsfält">
      <div className="toolbar-group">
        <button
          className="btn btn-primary"
          onClick={onSave}
          aria-label="Spara formulär som JSON-fil"
          title="Ladda ned formuläret som JSON"
        >
          💾 Spara JSON
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Öppna JSON-fil"
          title="Ladda ett sparat formulär"
        >
          📂 Öppna JSON
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          aria-hidden="true"
        />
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
