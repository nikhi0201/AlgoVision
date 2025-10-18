import React from 'react'
export default function ExplanationPanel({text}){
  return (
    <div className="panel">
      <div className="panel-title">Explanation</div>
      <div className="explain">{text}</div>
    </div>
  )
}