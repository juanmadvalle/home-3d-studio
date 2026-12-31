// A visual replacement for a table. Keep the original footprint for navigation.
export function workstationParts(table, height) {
  if (!Number.isFinite(height) || height < 70 || height > 118) throw RangeError('Invalid desk height');
  const [width, originalHeight, depth] = table.size;
  if (width < 1.1 || depth < .6) throw RangeError('Table is too small');
  const [cx, cy, cz] = table.center, angle = table.rotation;
  const c = Math.cos(angle), s = Math.sin(angle), y = height / 100;
  const parts = [];
  const dark = 0x202932, steel = 0x65727c;
  function box(x, bottom, z, w, h, d, color) {
    parts.push({
      type: 'box', id: table.id, material: 'furniture', color, rotation: angle,
      center: [cx + x*c + z*s, cy - originalHeight/2 + bottom + h/2, cz - x*s + z*c],
      size: [w,h,d]
    });
  }
  for (const side of [-1,1]) {
    const x = side * width * .39;
    box(x,0,0,.09,.04,depth*.84,dark);
    box(x,.04,0,.08,.6,.08,dark);
    box(x,.64,0,.06,y-.68,.06,steel);
  }
  box(0,y-.04,0,width,.04,depth,0xbc8e64);
  box(-.12,y,-.17,.23,.02,.15,dark);
  box(-.12,y+.02,-.20,.04,.21,.04,steel);
  box(-.12,y+.12,-.16,.60,.35,.04,dark);
  box(-.12,y+.135,-.137,.57,.32,.007,0x337095);
  box(-.12,y,.12,.38,.018,.14,dark);
  box(.16,y,.12,.06,.025,.10,dark);
  const tower = width/2-.16;
  box(tower,y,-.045,.22,.46,.40,dark);
  for (const [i,color] of [0x53cdd5,0xa48ce8,0xf482a1].entries()) {
    box(tower,y+.04+i*.14,.16,.12,.112,.012,color);
    box(tower,y+.055+i*.14,.17,.09,.082,.01,dark);
  }
  return parts;
}
