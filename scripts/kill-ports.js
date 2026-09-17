import killPort from 'kill-port';

const ports = [3000, 3001, 3002, 5002, 8000, 8001];

async function freePorts() {
  for (const port of ports) {
    try {
      await killPort(port, 'tcp');
    } catch (err) {
      
    }
  }
}

freePorts();