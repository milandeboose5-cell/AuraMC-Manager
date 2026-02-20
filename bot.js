import { Client, GatewayIntentBits, Collection } from "discord.js";
import "dotenv/config";
import fs from "fs";
import path from "path";

// Maak de client aan
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages
  ]
});

// Commands map
client.commands = new Collection();

// Commands inladen uit de /commands map
const commandsPath = path.join(process.cwd(), "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
  const command = await import(`./commands/${file}`);
  client.commands.set(command.data.name, command);
}

// Wanneer de bot online komt
client.on("ready", () => {
  console.log(`Bot is online als ${client.user.tag}`);

  // Status instellen
  client.user.setPresence({
    activities: [
      {
        name: "🛡️ Beschermt AuraMC 24/7",
        type: 3 // Watching
      }
    ],
    status: "online"
  });
});

// Slash commands afhandelen
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    await interaction.reply({
      content: "Er ging iets mis tijdens het uitvoeren van dit command.",
      ephemeral: true
    });
  }
});

// Inloggen met token
client.login(process.env.TOKEN);
