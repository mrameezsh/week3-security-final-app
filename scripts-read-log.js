const fs = require('fs');
const logFile = 'security.log';

if (!fs.existsSync(logFile)) {
  console.log('security.log does not exist yet. Run the app and perform login/signup/logout actions first.');
  process.exit(0);
}

const lines = fs.readFileSync(logFile, 'utf8').trim().split('\n').filter(Boolean);
const parsed = lines.map((line) => {
  try {
    return JSON.parse(line);
  } catch {
    return { raw: line };
  }
});

console.table(parsed.map((entry) => ({
  time: entry.timestamp || '',
  level: entry.level || '',
  event: entry.event || '',
  message: entry.message || '',
  username: entry.username || '',
  reason: entry.reason || ''
})));
