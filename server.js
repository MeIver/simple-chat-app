const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const moment = require('moment');
const _ = require('lodash');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('New user connected');

    socket.on('chat message', (msg) => {
        const timestamp = moment().format('HH:mm:ss');
        io.emit('chat message', { msg, timestamp });
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});