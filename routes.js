const { parse } = require("querystring");
const { generatePage, sanitize } = require("./utils");

function handleRoute(req, res) {
  const method = req.method;
  const path = new URL(req.url, `http://${req.headers.host}`).pathname;

 
  if (method === "GET") {
    if (path === "/") return sendHTML(res, generatePage("Home", "Welcome to the Home Page"));
    if (path === "/about") return sendHTML(res, generatePage("About", "Learn more about us"));
    if (path === "/contact") return sendHTML(res, generatePage("Contact", "Get in touch"));
    return notFound(res);
  }

  
  if (method === "POST" && path === "/submit") {
    let body = "";
    let limit = 1 * 1024 * 1024; // 1 MB

    req.on("data", chunk => {
      body += chunk;
      if (body.length > limit) {
        res.writeHead(413, { "Content-Type": "text/html; charset=utf-8" });
        return res.end("<h1>413 Payload Too Large</h1>");
      }
    });

    req.on("end", () => {
      const form = parse(body);
      const name = sanitize(form.name || "");
      const email = sanitize(form.email || "");

      if (!name || !email) {
        res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
        return res.end("<h1>400 Invalid form data</h1>");
      }

      const html = `
        <h1>Form Submitted</h1>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
      `;
      sendHTML(res, html);
    });

    return;
  }

  // Інші методи
  notFound(res);
}

function sendHTML(res, html) {
  const buffer = Buffer.from(html, "utf8");
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Length": buffer.length,
    "X-Content-Type-Options": "nosniff",
  });
  res.end(buffer);
}

function notFound(res) {
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>404 Page Not Found</h1>");
}

module.exports = { handleRoute };
