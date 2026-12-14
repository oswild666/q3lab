export class Inventory {
 constructor(defs=()=>[],event=()=>{},effect=()=>{}){this.defs=defs;this.event=event;this.effect=effect;this.reset()}
 reset(){this.items=new Map();this.slots=new Map()}
 def(id){return this.defs().find(d=>d.id===id&&d.inventory)}
 count(id){return this.items.get(id)||0}
 add(id,n=1){const d=this.def(id);if(!d||!Number.isSafeInteger(n)||n<1||this.count(id)+n>d.inventory.stack)return false;this.items.set(id,this.count(id)+n);this.event('onInventoryAdd',id);return true}
 remove(id,n=1){if(!Number.isSafeInteger(n)||n<1||this.count(id)<n)return false;const left=this.count(id)-n;if(left)this.items.set(id,left);else{this.items.delete(id);for(const [s,v] of this.slots)if(v===id)this.unequip(s)}this.event('onInventoryRemove',id);return true}
 use(id){const d=this.def(id);if(!d||!this.count(id)||!d.inventory.usable)return false;this.effect(d);if(d.inventory.consume!==false)this.remove(id);this.event('onItemUse',id);return true}
 equip(id){const d=this.def(id),s=d?.inventory.slot;if(!s||!this.count(id))return false;if(this.slots.get(s)===id)return true;this.unequip(s);this.slots.set(s,id);this.event('onEquip',id);return true}
 unequip(s){const id=this.slots.get(s);if(!id)return false;this.slots.delete(s);this.event('onUnequip',id);return true}
}
export function validateInventory(i){if(!i||typeof i!=='object'||!Number.isSafeInteger(i.stack)||i.stack<1||i.stack>9999||typeof i.category!=='string'||typeof i.slot!=='string'||typeof i.usable!=='boolean'||(i.consume!==undefined&&typeof i.consume!=='boolean'))throw Error('Invalid inventory settings');}
