import { useEffect, useRef } from 'react'
import { DOCS } from '../data.js'

export default function LegalDialog({ docKey, onClose }) {
  const ref = useRef(null)
  const bodyRef = useRef(null)
  const doc = docKey ? DOCS[docKey] : null

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (doc && !dlg.open) {
      dlg.showModal()
      if (bodyRef.current) bodyRef.current.scrollTop = 0
    } else if (!doc && dlg.open) {
      dlg.close()
    }
  }, [doc])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dt"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      <div className="dh">
        <h3 id="dt">{doc ? doc[0] : ''}</h3>
        <button aria-label="Close" onClick={onClose}>×</button>
      </div>
      {/* DOCS content is static, trusted HTML defined in data.js */}
      <div className="db" ref={bodyRef} dangerouslySetInnerHTML={{ __html: doc ? doc[1] : '' }} />
    </dialog>
  )
}
