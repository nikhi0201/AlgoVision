// Generates frames by performing merges and snapshots. This is a simple illustrative implementation.
export default function mergeSort(arr){
  const frames = []
  const a = [...arr]
  function merge(left, right){
    const merged = []
    while(left.length && right.length){
      frames.push({ snapshot: [...a], action:'compare', message:`Compare ${left[0]} and ${right[0]}`, line:2 })
      if(left[0] <= right[0]) merged.push(left.shift())
      else merged.push(right.shift())
    }
    return merged.concat(left).concat(right)
  }
  function msort(start, end){
    if(end - start <= 1) return a.slice(start,end)
    const mid = Math.floor((start+end)/2)
    const l = msort(start, mid)
    const r = msort(mid, end)
    const merged = merge([...l],[...r])
    // write back
    for(let i=0;i<merged.length;i++){
      a[start+i] = merged[i]
      frames.push({ snapshot:[...a], action:'write', message:`Write ${merged[i]} at position ${start+i}`, line:3 })
    }
    return merged
  }
  msort(0,a.length)
  frames.push({ snapshot:[...a], action:'done', message:'Merge sort complete', line:0 })
  return frames
}