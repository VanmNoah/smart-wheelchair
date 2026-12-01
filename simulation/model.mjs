// Browser-only educational telemetry reconstruction. No hardware I/O.
export function telemetry({voltage, current, speed, distance}) {
  const valid = (value, min, max) => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
  const v = valid(voltage, 0, 30) ? voltage : null;
  const a = valid(current, 0, 50) ? current : null;
  const s = valid(speed, 0, 20) ? speed : null;
  const d = valid(distance, 0, 400) ? distance : null;
  return {voltage:v,current:a,speed:s,distance:d,
    power: v === null || a === null ? null : Math.round(v*a*10)/10,
    // Fictional display bands for demonstration; not hardware safety thresholds.
    proximity:d===null?'unavailable':d<20?'near':d<60?'medium':'far'};
}
export function csv(rows) {
  const fields=['voltage','current','speed','distance','power','proximity'];
  return [fields.join(','),...rows.map(row=>fields.map(k=>row[k]===null?'':row[k]).join(','))].join('\n');
}
