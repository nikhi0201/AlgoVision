export function generateArray(len=20, min=10, max=300){
  const a = []
  for(let i=0;i<len;i++){
    a.push(Math.floor(Math.random()*(max-min))+min)
  }
  return a
}