import { REST, Routes } from "discord.js";
import "dotenv/config";
import fs from "fs";
import path from "path";

// ---- Vul hier je SERVER ID in ----
const GUILD_ID = "1431591463069814846";
// -----------------------------------

const commands = [];
const commandsPath = path.join(process.cwd(), "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
  const command = await import(`./commands/${file}`);
  commands.push(command.data.toJSON());
}

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

async function deploy() {
  try {
    console.log("Slash commands registreren...");

    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, GUILD_ID),
      { body: commands }
    );

    console.log("Slash commands succesvol geregistreerd!");
  } catch (error) {
    console.error(error);
  }
}

deploy();
