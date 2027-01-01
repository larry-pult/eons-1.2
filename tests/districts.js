// Drop into tests/research.cjs. Match the old shade experiment, counting
// individual residents directly so that travellers are a separate category.
const shade = process.env.CONDITION !== 'day';
const variant = Number(process.env.SEED || 0);
land(6);
solar = .38;
freezeLight = true;
if (variant) phase = (phase + variant * .874535) % TAU;
lightCycle();
resetBeds();
seedFlight();
resetLand(variant);

const rows = [['seed','second','total','travelling','empty',...denNames]];
function observe(s) {
  const bins = denNames.map(() => 0);
  let trips = 0, total = 0;
  for (const o of landLife.all) {
    if (!o.mobile || o.dead || o.type !== 'wick') continue;
    total++;
    if (o.journey) trips++;
    else bins[o.area]++;
  }
  const {born, killed, starved, old} = landLife.tally;
  check(total === 158 + born.wick - killed.wick - starved.wick - old.wick, 'Wicktail balance');
  const empty = bins.filter(n => !n).length;
  rows.push([variant,s,total,trips,empty,...bins]);
  if (s % 228 === 0) console.log(variant,s,total,trips,empty);
}
observe(0);
for (let s=1; s<=684; s++) {
  if (shade && (s === 229 || s === 457)) {
    for (const d of landLife.dens) {
      for (const id of d.plants) landLife.all[id].shaded = s === 229;
    }
  }
  for (let j=0; j<10; j++) advance(.1);
  if (s % 6 === 0) observe(s);
}
fs.writeFileSync('results/'+(shade?'shade':'day')+'-'+variant+'.csv', rows.map(row => row.join(',')).join('\n')+'\n');
