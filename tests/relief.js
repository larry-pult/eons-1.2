// Sample the same elevation function used by locomotion. North is negative Z.
const grid = new Float32Array(1025*1025);
for (let j=0;j<=1024;j++) for (let i=0;i<=1024;i++)
  grid[j*1025+i] = ground(2*i-1024, 2*j-1024);
fs.writeFileSync('results/height.bin',Buffer.from(grid.buffer));
fs.writeFileSync('results/landings.json', JSON.stringify(sites.map(([name,desc,x,z])=>({name,x,z}))));
check(grid.every(Number.isFinite), 'finite relief');
