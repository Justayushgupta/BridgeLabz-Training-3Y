/**
 * Assignment 10 Multi-Port JSON Server Runner
 * Spawns 6 JSON server instances for db1.json through db6.json on ports 3001 through 3006.
 */

const { spawn } = require('child_process');
const path = require('path');

const servers = [
  { file: 'db1.json', port: 3001, desc: 'Q1 Real-Time Live Search' },
  { file: 'db2.json', port: 3002, desc: 'Q2 Employee Status Dashboard' },
  { file: 'db3.json', port: 3003, desc: 'Q3 Task Manager With Filters' },
  { file: 'db4.json', port: 3004, desc: 'Q4 Multi-API Dashboard' },
  { file: 'db5.json', port: 3005, desc: 'Q5 College Timetable Viewer' },
  { file: 'db6.json', port: 3006, desc: 'Q6 User Registration Duplicate Check' }
];

console.log('===============================================================');
console.log('   Starting JSON Server Instances for Assignment 10 (Q1-Q6)    ');
console.log('===============================================================');

servers.forEach(({ file, port, desc }) => {
  const filePath = path.join(__dirname, file);
  const proc = spawn('npx', ['json-server', '--watch', filePath, '--port', port.toString()], {
    shell: true,
    stdio: 'inherit'
  });

  console.log(`[Port ${port}] ${desc} -> ${file}`);

  proc.on('error', (err) => {
    console.error(`Error on port ${port}:`, err.message);
  });
});
