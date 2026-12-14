export class ParallelStates {
 constructor(emit=()=>{}){this.states=new Map();this.emit=emit;}
 init(machine,state){if(!this.states.has(machine)){this.states.set(machine,state);this.emit(machine,state,'enter');}}
 transition(machine,from,to){if(!this.states.has(machine)||this.states.get(machine)!==from||from===to)return false;this.emit(machine,from,'exit');this.states.set(machine,to);this.emit(machine,to,'enter');return true;}
 is(machine,state){return this.states.has(machine)&&this.states.get(machine)===state;}
}
