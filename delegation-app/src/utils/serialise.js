export function exportJSON(state) {
  const json = JSON.stringify(state, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  const enhet = (state.formMeta.enhetNamn || 'enhet').replace(/[^\w\u00C0-\u017E]/g, '_')
  const datum = state.formMeta.datum || 'odaterad'
  a.download = `delegationer-${enhet}-${datum}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function importJSON(file, onSuccess, onError) {
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result)
      if (!parsed.formMeta || !Array.isArray(parsed.staff)) {
        throw new Error('Ogiltig filstruktur – saknar formMeta eller staff')
      }
      onSuccess(parsed)
    } catch (err) {
      onError(`Kunde inte läsa filen: ${err.message}`)
    }
  }
  reader.onerror = () => onError('Filläsningen misslyckades')
  reader.readAsText(file)
}
