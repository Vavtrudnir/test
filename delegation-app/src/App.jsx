import { useState } from 'react'
import { createDefaultState, createStaffRecord } from './data/defaultState'
import { saveJSON, openJSON } from './utils/serialise'
import Header from './components/Header'
import PrintHeader from './components/PrintHeader'
import Toolbar from './components/Toolbar'
import StaffTable from './components/StaffTable'

function createBlankState() {
  const s = createDefaultState()
  return { formMeta: { enhetNamn: '', datum: s.formMeta.datum, ansvarigSjukskoterska: '' }, staff: [] }
}

function App() {
  const [appState, setAppState] = useState(createDefaultState)
  const [errorMsg, setErrorMsg] = useState(null)

  const showError = (msg) => {
    setErrorMsg(msg)
    setTimeout(() => setErrorMsg(null), 4000)
  }

  const updateMeta = (field, value) => {
    setAppState(prev => ({
      ...prev,
      formMeta: { ...prev.formMeta, [field]: value }
    }))
  }

  const updateStaff = (id, path, value) => {
    setAppState(prev => ({
      ...prev,
      staff: prev.staff.map(s => {
        if (s.id !== id) return s
        if (typeof value === 'object' && value !== null && !path.includes('.')) {
          return { ...s, [path]: value }
        }
        if (path.includes('.')) {
          const [group, field] = path.split('.')
          return { ...s, [group]: { ...s[group], [field]: value } }
        }
        return { ...s, [path]: value }
      })
    }))
  }

  const addStaff = () => {
    setAppState(prev => ({
      ...prev,
      staff: [...prev.staff, createStaffRecord()]
    }))
  }

  const removeStaff = (id) => {
    setAppState(prev => ({
      ...prev,
      staff: prev.staff.filter(s => s.id !== id)
    }))
  }

  const handleSave = async () => {
    const enhet = (appState.formMeta.enhetNamn || 'enhet').replace(/[^\w\u00C0-\u017E]/g, '_')
    const datum = appState.formMeta.datum || 'odaterad'
    const suggestedName = `delegationer-${enhet}-${datum}.json`
    try {
      await saveJSON(appState, suggestedName)
    } catch (err) {
      if (err.name !== 'AbortError') showError(`Kunde inte spara: ${err.message}`)
    }
  }

  const handleLoad = () => openJSON((loaded) => setAppState(loaded), showError)

  const handleClear = () => setAppState(createBlankState())

  const dismissExample = () => setAppState(prev => ({ ...prev, isExample: false, staff: [], formMeta: { enhetNamn: '', datum: prev.formMeta.datum, ansvarigSjukskoterska: '' } }))

  const handlePrint = () => window.print()

  return (
    <div className="app">
      <h1 className="app-title screen-only">
        Delegeringsformulär
        <span>Läkemedel &amp; Insulin</span>
      </h1>

      <PrintHeader formMeta={appState.formMeta} />

      {appState.isExample && (
        <div className="example-banner screen-only">
          <span>⚠ Detta är exempeldata med påhittade personer. Radera dem innan du fyller i riktig personal.</span>
          <button className="btn btn-primary" onClick={dismissExample}>Rensa exempeldata</button>
        </div>
      )}

      <Toolbar
        onSave={handleSave}
        onLoad={handleLoad}
        onAddStaff={addStaff}
        onClear={handleClear}
        onPrint={handlePrint}
      />

      <Header formMeta={appState.formMeta} onMetaChange={updateMeta} />

      <StaffTable
        staff={appState.staff}
        onUpdateStaff={updateStaff}
        onRemoveStaff={removeStaff}
        onAddStaff={addStaff}
      />

      {errorMsg && (
        <div className="toast" role="alert">{errorMsg}</div>
      )}
    </div>
  )
}

export default App
