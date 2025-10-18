// Minimal BST that can generate frames for insertion.
export default class BST {
  constructor(){
    this.root = null
  }
  insertFrames(value){
    const frames = []
    if(!this.root){
      this.root = { val:value, left:null, right:null }
      frames.push({ snapshot: this.rootSnapshot(), message:`Insert ${value} as root`, line:0 })
      return frames
    }
    let node = this.root
    while(true){
      frames.push({ snapshot: this.rootSnapshot(), message:`At node ${node.val}`, line:1 })
      if(value < node.val){
        if(!node.left){
          node.left = { val:value, left:null, right:null }
          frames.push({ snapshot: this.rootSnapshot(), message:`Insert ${value} to left of ${node.val}`, line:2 })
          break
        } else node = node.left
      } else {
        if(!node.right){
          node.right = { val:value, left:null, right:null }
          frames.push({ snapshot: this.rootSnapshot(), message:`Insert ${value} to right of ${node.val}`, line:3 })
          break
        } else node = node.right
      }
    }
    return frames
  }
  rootSnapshot(){
    function s(n){
      if(!n) return null
      return { val:n.val, left:s(n.left), right:s(n.right) }
    }
    return s(this.root)
  }
  count(){
    function c(n){ if(!n) return 0; return 1 + c(n.left) + c(n.right) }
    return c(this.root)
  }
}