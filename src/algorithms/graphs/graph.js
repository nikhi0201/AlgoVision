export default class Graph {
  constructor(){
    this.adj = {}
  }
  reset(){ this.adj = {} }
  addEdge(u,v){
    if(!this.adj[u]) this.adj[u]=[]
    if(!this.adj[v]) this.adj[v]=[]
    this.adj[u].push(v)
    this.adj[v].push(u)
  }
  snapshot(){ return this.adj }
  bfsFrames(start){
    const frames = []
    const visited = new Set()
    const q = [start]
    visited.add(start)
    frames.push({ snapshot:this.snapshot(), message:`Start BFS at ${start}`, line:0 })
    while(q.length){
      const cur = q.shift()
      frames.push({ snapshot:this.snapshot(), message:`Visit ${cur}`, line:1 })
      for(const nb of this.adj[cur]||[]){
        if(!visited.has(nb)){
          visited.add(nb)
          q.push(nb)
          frames.push({ snapshot:this.snapshot(), message:`Enqueue ${nb}`, line:2 })
        }
      }
    }
    return frames
  }
  dfsFrames(start){
    const frames = []
    const visited = new Set()
    const self = this
    function dfs(u){
      visited.add(u)
      frames.push({ snapshot:self.snapshot(), message:`Visit ${u}`, line:1 })
      for(const v of self.adj[u]||[]){
        if(!visited.has(v)){
          frames.push({ snapshot:self.snapshot(), message:`Go to ${v}`, line:2 })
          dfs(v)
        }
      }
    }
    frames.push({ snapshot:this.snapshot(), message:`Start DFS at ${start}`, line:0 })
    dfs(start)
    return frames
  }
}