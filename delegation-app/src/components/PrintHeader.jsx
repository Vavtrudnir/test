export default function PrintHeader({ formMeta }) {
  const now = new Date()
  const utskriven = `${now.toLocaleDateString('sv-SE')} ${now.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`

  const formatDate = (iso) => iso
    ? new Date(iso).toLocaleDateString('sv-SE')
    : '—'

  return (
    <div className="print-header print-only">
      <div className="print-header-left">
        <h1>Delegeringsformulär – Läkemedel &amp; Insulin</h1>
        <p>
          <strong>Enhet:</strong> {formMeta.enhetNamn || '—'} &nbsp;&nbsp;
          <strong>Datum:</strong> {formatDate(formMeta.datum)} &nbsp;&nbsp;
          <strong>Ansvarig sjuksköterska:</strong> {formMeta.ansvarigSjukskoterska || '—'}
        </p>
      </div>
      <div className="print-header-right">
        Utskriven: {utskriven}
      </div>
    </div>
  )
}
