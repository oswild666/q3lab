export function decalRecipe(d){
 if(!d||!Array.isArray(d.position)||d.position.length!==3||!Array.isArray(d.normal)||d.normal.length!==3||![...d.position,...d.normal,d.width,d.height,d.rotation,d.opacity].every(Number.isFinite)||Math.hypot(...d.normal)<.001||d.width<.02||d.width>20||d.height<.02||d.height>20||d.opacity<0||d.opacity>1||!Number.isInteger(d.target)||d.target<0||!/^data:image\/(png|webp);base64,[A-Za-z0-9+/=]+$/.test(d.image)||d.image.length>3000000)throw Error('Invalid decal recipe');
 return structuredClone(d);
}
