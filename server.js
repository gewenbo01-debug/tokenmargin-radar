import http from "node:http";
import { handleNodeRequest } from "./src/router.js";

const PORT = Number(process.env.PORT || 3405);

const server = http.createServer((req, res) => {
  handleNodeRequest(req, res);
});

server.listen(PORT, () => {
  console.log(`TokenMargin Radar listening on http://127.0.0.1:${PORT}`);
});
