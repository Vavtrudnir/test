export default function Header({ formMeta, onMetaChange }) {
  return (
    <section className="form-header screen-only">
      <h2>Formulärinformation</h2>
      <div className="form-header-fields">
        <div className="field-group">
          <label htmlFor="enhetNamn">Enhetens namn</label>
          <input
            id="enhetNamn"
            type="text"
            value={formMeta.enhetNamn}
            onChange={e => onMetaChange('enhetNamn', e.target.value)}
            placeholder="t.ex. Hemtjänst Centrum"
          />
        </div>
        <div className="field-group">
          <label htmlFor="datum">Datum</label>
          <input
            id="datum"
            type="date"
            value={formMeta.datum}
            onChange={e => onMetaChange('datum', e.target.value)}
          />
        </div>
        <div className="field-group">
          <label htmlFor="ansvarigSjukskoterska">Ansvarig sjuksköterska</label>
          <input
            id="ansvarigSjukskoterska"
            type="text"
            value={formMeta.ansvarigSjukskoterska}
            onChange={e => onMetaChange('ansvarigSjukskoterska', e.target.value)}
            placeholder="Namn"
          />
        </div>
      </div>
    </section>
  )
}
