import React from 'react'
import pc from '../data/pseudocode.json'

export default function PseudocodePanel({algo, line}){
  const lines = pc[algo] || pc['default']
  return (
    <div className="panel pseudocode">
      <div className="panel-title">Pseudocode</div>
      {lines.map((l,i)=> <div key={i} className={'line' + (line===i ? ' active' : '')}>{l}</div>)}
    </div>
  )
}