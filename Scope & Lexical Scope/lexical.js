let name = "User";

function outer() {
  let age = "😊";

  function inner() {
    // console.log(name);
    // console.log(age);

    return `Hello-${name}-your-Age-is-${age}`;
  }

  return {
    Name: "hello-User",
    Details: inner(),
  };
}

// console.log(outer());

// ===========================================
// Express Server
// ===========================================

const express = require("express");
const os = require("os");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
        <h1>Hello Chandan!</h1>
        <p>My Express server is running.</p>
    `);
});

app.get("/a", (req, res) => {
  console.log(req);

  res.json({
    success: true,
    Data: [outer()],
    request: {
      method: req.method,
      url: req.url,
      originalUrl: req.originalUrl,
      baseUrl: req.baseUrl,
      path: req.path,

      query: req.query,
      params: req.params,

      headers: req.headers,
      ip: req.ip,

      protocol: req.protocol,
      hostname: req.hostname,

      secure: req.secure,
      xhr: req.xhr,
    },
    os: {
      platform: os.platform(),
      architecture: os.arch(),
      hostname: os.hostname(),
      type: os.type(),
      release: os.release(),
      cpu: os.cpus(),
      totalMemory: os.totalmem(),
      freeMemory: os.freemem(),
      uptime: os.uptime(),
      network: os.networkInterfaces(),
    },
  });
});

app.listen(PORT, "0.0.0.0", () => {
  const interfaces = os.networkInterfaces();

  for (const name of Object.keys(interfaces)) {
    for (const network of interfaces[name]) {
      if (network.family === "IPv4" && !network.internal) {
        console.log(`Server running at http://${network.address}:${PORT}`);
      }
    }
  }
});

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });
