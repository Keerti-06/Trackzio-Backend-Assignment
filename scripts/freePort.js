require('dotenv').config();

const { execSync } = require('child_process');

const PORT = process.env.PORT || 5000;

const freePort = () => {
  try {
    const output = execSync(`netstat -ano | findstr :${PORT}`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore'],
    });

    const pids = new Set();

    for (const line of output.split('\n')) {
      if (!line.includes('LISTENING')) continue;
      const pid = line.trim().split(/\s+/).pop();
      if (pid && pid !== '0') pids.add(pid);
    }

    for (const pid of pids) {
      try {
        execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
        console.log(`Freed port ${PORT} (stopped PID ${pid})`);
      } catch {
        // process may have already exited
      }
    }
  } catch {
    // port is already free
  }
};

freePort();
