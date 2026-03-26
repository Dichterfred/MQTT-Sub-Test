import mqtt from "mqtt";

const url = "mqtt://localhost:1883";
const url2 = "mqtt://10.18.154.149:1883";

const options = {
    clean: true,
    connectTimeout: 4000,
    clientId: "simulator-01",
    username: "mqtt-user",
    password: "3zuazXCTSooma1lmfDLF",
};

const client = mqtt.connect(url, options);

let index = 0

const message = {
    topic: "mqtt-message",
    name: "mqtt-message",
    number: 1,
    number2: index
};

client.on("connect", () => {
    console.log("connecting...");
    client.subscribe("mqtt-message");
})

client.on("message", message => {
    console.log(message);
})