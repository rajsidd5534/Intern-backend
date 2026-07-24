const liveUsers = [];

const socketHandler = (io) => {

    io.on("connection", (socket) => {

        console.log("User Connected:", socket.id);

        socket.emit("live_users_list", liveUsers);

        socket.on("join_live_users", (user) => {

            socket.join("live_users");

            // Remove old entry if same email already exists
            const oldUserIndex = liveUsers.findIndex(
                (u) => u.email === user.email
            );

            if (oldUserIndex !== -1) {
                liveUsers.splice(oldUserIndex, 1);
            }

            // Add current socket
            liveUsers.push({
                socketId: socket.id,
                name: user.name,
                email: user.email
            });

            console.log("Joined Room:", socket.id);
            console.log(liveUsers);

            io.emit("live_users_list", liveUsers);

        });

        socket.on("disconnect", () => {

            const index = liveUsers.findIndex(
                (u) => u.socketId === socket.id
            );

            if (index !== -1) {
                liveUsers.splice(index, 1);
            }

            console.log("User Disconnected:", socket.id);
            console.log(liveUsers);

            io.emit("live_users_list", liveUsers);

        });

    });

};

module.exports = socketHandler;