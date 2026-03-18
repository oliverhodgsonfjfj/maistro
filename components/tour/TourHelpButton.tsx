'use client'

import { useState, useEffect } from 'react'

export function TourHelpButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(!!localStorage.getItem('maistro_tour_complete'))
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => {
        localStorage.removeItem('maistro_tour_complete')
        localStorage.removeItem('maistro_tour_step')
        window.location.reload()
      }}
      style={{
        position: 'fixed',
        bottom: 72,
        right: 20,
        zIndex: 50,
        width: 36,
        height: 36,
        borderRadius: '50%',
        background: '#fff',
        border: '0.5px solid #E5E7EB',
        color: '#6B7280',
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      title="Restart product tour"
    >
      ?
    </button>
  )
}
