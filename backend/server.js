const jsonServer = require("json-server");
const auth = require("json-server-auth");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

// 1. Mandatory: Bind the database to the server so json-server-auth can see it
server.db = router.db;

// 2. Load default middlewares (logger, static, cors)
server.use(middlewares);

// 3. (Optional) Set up resource rules
const rules = auth.rewriter({
  users: 600,
  posts: 644,
});

// 4. Apply rules and auth middleware
server.use(rules);
server.use(auth);

// 5. Use the router AFTER the auth middleware
server.use(router);

server.listen(8000, () => {
  console.log("✅ Mock API with Auth is running on http://localhost:8000");
});
