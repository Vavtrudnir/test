export function createStaffRecord() {
  return {
    id: crypto.randomUUID(),
    namn: '',
    personnummerEllerRoll: '',
    enhet: '',
    lakemedelsDelegation: {
      aktiv: false,
      datumFran: '',
      datumTill: '',
      ansvarig: ''
    },
    insulinDelegation: {
      aktiv: false,
      datumFran: '',
      datumTill: '',
      ansvarig: ''
    },
    kommentar: ''
  }
}

function exempelPersonal() {
  return [
    {
      id: crypto.randomUUID(),
      namn: 'Anna Lindgren',
      personnummerEllerRoll: '197803124521',
      enhet: 'Hemtjänst Centrum',
      lakemedelsDelegation: { aktiv: true,  datumFran: '2025-01-15', datumTill: '2026-01-14', ansvarig: 'Maria Ek' },
      insulinDelegation:    { aktiv: true,  datumFran: '2025-01-15', datumTill: '2026-01-14', ansvarig: 'Maria Ek' },
      kommentar: ''
    },
    {
      id: crypto.randomUUID(),
      namn: 'Björn Karlsson',
      personnummerEllerRoll: '198506237890',
      enhet: 'Hemtjänst Centrum',
      lakemedelsDelegation: { aktiv: true,  datumFran: '2025-03-01', datumTill: '2026-02-28', ansvarig: 'Maria Ek' },
      insulinDelegation:    { aktiv: false, datumFran: '',           datumTill: '',           ansvarig: '' },
      kommentar: 'Ej insulindelegerad – remitterad för utbildning'
    },
    {
      id: crypto.randomUUID(),
      namn: 'Fatima Hassan',
      personnummerEllerRoll: '199211085673',
      enhet: 'Hemtjänst Nord',
      lakemedelsDelegation: { aktiv: true,  datumFran: '2024-11-01', datumTill: '2025-10-31', ansvarig: 'Jonas Strand' },
      insulinDelegation:    { aktiv: true,  datumFran: '2024-11-01', datumTill: '2025-10-31', ansvarig: 'Jonas Strand' },
      kommentar: 'Förnyelse planerad okt 2025'
    },
    {
      id: crypto.randomUUID(),
      namn: 'Lars Pettersson',
      personnummerEllerRoll: '196704191234',
      enhet: 'Hemtjänst Nord',
      lakemedelsDelegation: { aktiv: false, datumFran: '',           datumTill: '',           ansvarig: '' },
      insulinDelegation:    { aktiv: false, datumFran: '',           datumTill: '',           ansvarig: '' },
      kommentar: 'Ny anställd – delegering ej påbörjad'
    },
    {
      id: crypto.randomUUID(),
      namn: 'Sara Månsson',
      personnummerEllerRoll: '200001234567',
      enhet: 'Hemtjänst Centrum',
      lakemedelsDelegation: { aktiv: true,  datumFran: '2025-06-01', datumTill: '2026-05-31', ansvarig: 'Maria Ek' },
      insulinDelegation:    { aktiv: false, datumFran: '',           datumTill: '',           ansvarig: '' },
      kommentar: ''
    },
  ]
}

export function createDefaultState() {
  return {
    formMeta: {
      enhetNamn: 'Hemtjänst Centrum',
      datum: new Date().toISOString().slice(0, 10),
      ansvarigSjukskoterska: 'Maria Ek'
    },
    staff: exempelPersonal(),
    isExample: true
  }
}
