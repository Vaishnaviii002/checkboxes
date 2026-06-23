import http from "node:http";
import express from "express";
import { log } from "node:console";
import path from "node:path";
import { Server } from "socket.io";

const chackboxCount = 1000;

const state ={
  checkboxes: new Array(chackboxCount).fill(false),
}

async function main() {
  const app = express();
  const server = http.createServer(app);

  const io = new Server(server);
  io.attach(server);

  io.on("connection", (socket) => {
    console.log(`socket connected`, { id: socket.id });

    socket.on("client:checkbox:change", (data) => {
      console.log(`socket:${socket.id}:client:checkbox:change`, data);
      io.emit("server:checkbox:change",data);

    });

    
  });

  const PORT = process.env.PORT ?? 8000;

  

  

  app.use(express.static(path.resolve("./public")));

  app.get("/health", (req, res) => {
    res.json({ healthy: true });
  });

  app.get("/checkboxes", (req,res)=>{
    return res.json({checkboxes :state.checkboxes});
  });

  server.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`);
  });
}

main();
