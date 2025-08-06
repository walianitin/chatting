"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.get("", (req, res) => {
    res.json({ message: "hello world" });
});
app.get("/getRoom", (req, res) => {
    const roomId = Math.random() * 10000;
    console.log(roomId);
    res.json({ roomId: roomId });
});
app.post("/joinRoom", ({ req, res }) => {
    const roomId = req.headers;
    console.log(roomId);
});
app.listen(3000, () => {
    console.log("server started");
});
