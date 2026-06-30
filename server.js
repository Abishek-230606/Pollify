const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'users.json');

// Helper to read users from users.json
async function readUsers() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

// Helper to write users to users.json
async function writeUsers(users) {
  await fs.writeFile(DB_FILE, JSON.stringify(users, null, 2), 'utf8');
}

const server = http.createServer(async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Parse path
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  // Route: GET /api/users
  if (url.pathname === '/api/users' && req.method === 'GET') {
    try {
      const users = await readUsers();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(users));
    } catch (error) {
      console.error('Error fetching users:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Internal server error' }));
    }
    return;
  }

  // Route: POST /api/register
  if (url.pathname === '/api/register' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const { fullName, email, password } = JSON.parse(body || '{}');

        if (!fullName || !email || !password) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Full name, email, and password are required' }));
          return;
        }

        const users = await readUsers();
        const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());

        if (exists) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Email already registered' }));
          return;
        }

        const newUser = {
          id: String(Date.now()),
          fullName,
          email,
          password
        };

        users.push(newUser);
        await writeUsers(users);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, user: newUser }));
      } catch (error) {
        console.error('Error during registration:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Internal server error' }));
      }
    });
    return;
  }

  // Route: POST /api/login
  if (url.pathname === '/api/login' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const { email, password } = JSON.parse(body || '{}');

        if (!email || !password) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Email and password are required' }));
          return;
        }

        const users = await readUsers();
        const foundUser = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (!foundUser) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid email or password' }));
          return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, user: foundUser }));
      } catch (error) {
        console.error('Error during login:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Internal server error' }));
      }
    });
    return;
  }

  // Route: POST /api/vote
  if (url.pathname === '/api/vote' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const { email, pollId } = JSON.parse(body || '{}');

        if (!email || !pollId) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Email and pollId are required' }));
          return;
        }

        const users = await readUsers();
        const userIndex = users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());

        if (userIndex === -1) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'User not found' }));
          return;
        }

        const user = users[userIndex];
        if (!user.votedPolls) {
          user.votedPolls = [];
        }

        const pollIdStr = String(pollId);
        if (!user.votedPolls.includes(pollIdStr)) {
          user.votedPolls.push(pollIdStr);
          await writeUsers(users);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, user }));
      } catch (error) {
        console.error('Error during record vote:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Internal server error' }));
      }
    });
    return;
  }

  // 404 Not Found
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, message: 'Not Found' }));
});

server.listen(PORT, () => {
  console.log(`Pure Node.js server is running on port ${PORT}`);
});
