import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { createDefaultState, createStaffRecord } from './data/defaultState'
import { exportJSON, importJSON } from './utils/serialise'
import Header from './components/Header'
import PrintHeader from './components/PrintHeader'
import Toolbar from './components/Toolbar'
import StaffTable from './components/StaffTable'

function App() {
  const [appState, setAppState, clearState] = useLocalStorage(
    'delegation-form-v1',
    createDefaultState()
  )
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
        // Support whole-object update: updateStaff(id, 'lakemedelsDelegation', {...})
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

  const handleSave = () => exportJSON(appState)

  const handleLoad = (file) => {
    importJSON(file, (loaded) => setAppState(loaded), showError)
  }

  const handleClear = () => {
    clearState()
    setAppState(createDefaultState())
  }

  const handlePrint = () => window.print()

  return (
    <div className="app">
      <h1 className="app-title screen-only">
        Delegeringsformulär
        <span>Läkemedel &amp; Insulin</span>
      </h1>

      <PrintHeader formMeta={appState.formMeta} />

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
