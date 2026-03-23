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

export function createDefaultState() {
  return {
    formMeta: {
      enhetNamn: '',
      datum: new Date().toISOString().slice(0, 10),
      ansvarigSjukskoterska: ''
    },
    staff: [createStaffRecord()]
  }
}
