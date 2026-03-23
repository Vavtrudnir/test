import StaffRow from './StaffRow'

export default function StaffTable({ staff, onUpdateStaff, onRemoveStaff, onAddStaff }) {
  return (
    <div className="table-wrapper">
      <table className="staff-table" aria-label="Personal och delegering">
        <colgroup>
          <col className="col-nr" />
          <col className="col-namn" />
          <col className="col-pers" />
          <col className="col-enhet" />
          {/* Läkemedelsdelegation: aktiv, fr.o.m., t.o.m., ansvarig */}
          <col className="col-del-aktiv" />
          <col className="col-del-fran" />
          <col className="col-del-till" />
          <col className="col-del-ansv" />
          {/* Insulindelegation */}
          <col className="col-del-aktiv" />
          <col className="col-del-fran" />
          <col className="col-del-till" />
          <col className="col-del-ansv" />
          <col className="col-komm" />
          <col className="col-ta-bort" />
        </colgroup>

        <thead>
          {/* Group headers */}
          <tr className="group-headers">
            <th rowSpan={2} className="col-nr">#</th>
            <th rowSpan={2}>Namn</th>
            <th rowSpan={2}>Personnr / Roll</th>
            <th rowSpan={2}>Enhet</th>
            <th colSpan={4} className="group-lakemedel">Läkemedelsdelegation</th>
            <th colSpan={4} className="group-insulin">Insulindelegation</th>
            <th rowSpan={2}>Kommentar</th>
            <th rowSpan={2} className="screen-only"></th>
          </tr>
          {/* Sub-column headers */}
          <tr className="sub-headers">
            <th className="group-lakemedel">Aktiv</th>
            <th className="group-lakemedel">Fr.o.m.</th>
            <th className="group-lakemedel">T.o.m.</th>
            <th className="group-lakemedel">SSK</th>
            <th className="group-insulin">Aktiv</th>
            <th className="group-insulin">Fr.o.m.</th>
            <th className="group-insulin">T.o.m.</th>
            <th className="group-insulin">SSK</th>
          </tr>
        </thead>

        <tbody>
          {staff.map((record, index) => (
            <StaffRow
              key={record.id}
              record={record}
              index={index}
              onUpdate={onUpdateStaff}
              onRemove={onRemoveStaff}
            />
          ))}
        </tbody>
      </table>

      <div className="table-footer screen-only">
        <button
          className="btn btn-secondary"
          onClick={onAddStaff}
          aria-label="Lägg till ny personalrad"
        >
          + Lägg till personal
        </button>
      </div>
    </div>
  )
}
