import { REST, Routes } from "discord.js";
import "dotenv/config";

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

async function clearGlobal() {
  try {
    console.log("Alle GLOBAL commands verwijderen...");

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: [] }
    );

    console.log("Alle GLOBAL commands verwijderd!");
  } catch (error) {
    console.error(error);
  }
}

clearGlobal();
