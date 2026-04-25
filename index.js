require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TARGET_USER_ID = "429260427650793473";

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.author.id === TARGET_USER_ID) {
    try {
      await message.react("🦟");
    } catch (error) {
      console.error("Reaction failed:", error);
    }
  }
});

client.login(process.env.DISCORD_TOKEN);