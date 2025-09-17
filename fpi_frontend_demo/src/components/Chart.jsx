import React, {useEffect, useRef} from 'react'

export default function Chart({type='line', data}){
  const canvasRef = useRef(null)

  useEffect(()=>{
    const ctx = canvasRef.current.getContext('2d')
    if(window._chart_instance) window._chart_instance.destroy()
    window._chart_instance = new window.Chart(ctx, {
      type: type,
      data: data,
      options: { responsive: true, maintainAspectRatio: false }
    })
  }, [data, type])

  return <canvas ref={canvasRef} style={{height:220}}></canvas>
}
