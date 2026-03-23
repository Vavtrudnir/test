import DelegationCell from './DelegationCell'

export default function StaffRow({ record, index, onUpdate, onRemove }) {
  const handleInput = (path) => (e) => onUpdate(record.id, path, e.target.value)

  return (
    <tr>
      <td className="cell-nr">{index + 1}</td>
      <td>
        <input
          type="text"
          className="table-input screen-only"
          value={record.namn}
          onChange={handleInput('namn')}
          placeholder="Namn"
          aria-label="Personalens namn"
        />
        <span className="print-val">{record.namn}</span>
      </td>
      <td>
        <input
          type="text"
          className="table-input screen-only"
          value={record.personnummerEllerRoll}
          onChange={handleInput('personnummerEllerRoll')}
          placeholder="Personnr / roll"
          aria-label="Personnummer eller roll"
        />
        <span className="print-val">{record.personnummerEllerRoll}</span>
      </td>
      <td>
        <input
          type="text"
          className="table-input screen-only"
          value={record.enhet}
          onChange={handleInput('enhet')}
          placeholder="Enhet"
          aria-label="Enhet"
        />
        <span className="print-val">{record.enhet}</span>
      </td>

      {/* Läkemedelsdelegation */}
      <td colSpan={4}>
        <DelegationCell
          value={record.lakemedelsDelegation}
          onChange={(updated) => onUpdate(record.id, 'lakemedelsDelegation', updated)}
        />
      </td>

      {/* Insulindelegation */}
      <td colSpan={4}>
        <DelegationCell
          value={record.insulinDelegation}
          onChange={(updated) => onUpdate(record.id, 'insulinDelegation', updated)}
        />
      </td>

      <td>
        <textarea
          className="table-input textarea-input screen-only"
          value={record.kommentar}
          onChange={handleInput('kommentar')}
          placeholder="Kommentar"
          rows={2}
          aria-label="Kommentar"
        />
        <span className="print-val">{record.kommentar}</span>
      </td>

      <td className="screen-only">
        <button
          className="remove-btn"
          onClick={() => onRemove(record.id)}
          aria-label={`Ta bort rad ${index + 1}`}
          title="Ta bort rad"
        >
          ✕
        </button>
      </td>
    </tr>
  )
}
