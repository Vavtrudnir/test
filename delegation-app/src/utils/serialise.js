const FILE_OPTS = {
  types: [{ description: 'JSON-fil', accept: { 'application/json': ['.json'] } }],
}

export async function saveJSON(state, suggestedName) {
  const json = JSON.stringify(state, null, 2)

  if (window.showSaveFilePicker) {
    const handle = await window.showSaveFilePicker({
      ...FILE_OPTS,
      suggestedName,
    })
    const writable = await handle.createWritable()
    await writable.write(json)
    await writable.close()
  } else {
    // Fallback: download via <a>
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = suggestedName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }
}

export async function openJSON(onSuccess, onError) {
  if (window.showOpenFilePicker) {
    let handle
    try {
      ;[handle] = await window.showOpenFilePicker(FILE_OPTS)
    } catch {
      return // User cancelled
    }
    try {
      const file = await handle.getFile()
      const text = await file.text()
      const parsed = JSON.parse(text)
      if (!parsed.formMeta || !Array.isArray(parsed.staff)) {
        throw new Error('Ogiltig filstruktur – saknar formMeta eller staff')
      }
      onSuccess(parsed)
    } catch (err) {
      onError(`Kunde inte läsa filen: ${err.message}`)
    }
  } else {
    // Fallback: hidden file input
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json,application/json'
    input.onchange = () => {
      const file = input.files[0]
      if (!file) return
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
    input.click()
  }
}
