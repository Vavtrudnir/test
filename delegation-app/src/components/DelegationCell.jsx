export default function DelegationCell({ value, onChange, colorClass }) {
  const handleAktiv = (e) => onChange({ ...value, aktiv: e.target.checked })
  const handleField = (field) => (e) => onChange({ ...value, [field]: e.target.value })

  return (
    <div className="delegation-cell">
      <div className="delegation-cell-aktiv">
        <input
          type="checkbox"
          checked={value.aktiv}
          onChange={handleAktiv}
          aria-label="Delegering aktiv"
        />
        <span className="print-val">{value.aktiv ? '✓' : '☐'}</span>
        <span style={{ fontSize: '0.78rem' }}>{value.aktiv ? 'Aktiv' : 'Ej aktiv'}</span>
      </div>

      <div className="delegation-cell-dates">
        <div className="delegation-date-row">
          <label>Fr.o.m.</label>
          <input
            type="date"
            className="table-input date-input screen-only"
            value={value.datumFran}
            onChange={handleField('datumFran')}
            disabled={!value.aktiv}
            max={value.datumTill || undefined}
          />
          <span className="print-val">{value.datumFran || '—'}</span>
        </div>
        <div className="delegation-date-row">
          <label>T.o.m.</label>
          <input
            type="date"
            className="table-input date-input screen-only"
            value={value.datumTill}
            onChange={handleField('datumTill')}
            disabled={!value.aktiv}
            min={value.datumFran || undefined}
          />
          <span className="print-val">{value.datumTill || '—'}</span>
        </div>
        <div className="delegation-date-row">
          <label>SSK</label>
          <input
            type="text"
            className="table-input screen-only"
            value={value.ansvarig}
            onChange={handleField('ansvarig')}
            placeholder="Signatur"
            disabled={!value.aktiv}
          />
          <span className="print-val">{value.ansvarig || '—'}</span>
        </div>
      </div>
    </div>
  )
}
