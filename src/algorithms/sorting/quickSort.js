export default function quickSort(arr){
  const a = [...arr]
  const frames = []
  function qs(l,r){
    if(l>=r) return
    const pivot = a[r]
    let i = l
    frames.push({ snapshot:[...a], action:'pivot', message:`Choose pivot ${pivot} at index ${r}`, line:1 })
    for(let j=l;j<r;j++){
      frames.push({ snapshot:[...a], action:'compare', indices:[j,r], message:`Compare ${a[j]} with pivot ${pivot}`, line:2 })
      if(a[j] < pivot){
        const t = a[i]; a[i]=a[j]; a[j]=t
        frames.push({ snapshot:[...a], action:'swap', indices:[i,j], message:`Swap ${a[i]} and ${a[j]}`, line:3 })
        i++
      }
    }
    const t = a[i]; a[i]=a[r]; a[r]=t
    frames.push({ snapshot:[...a], action:'swap', indices:[i,r], message:`Place pivot at index ${i}`, line:4 })
    qs(l,i-1); qs(i+1,r)
  }
  qs(0,a.length-1)
  frames.push({ snapshot:[...a], action:'done', message:'Quick sort complete', line:0 })
  return frames
}