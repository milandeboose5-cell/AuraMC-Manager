import { EmbedBuilder } from "discord.js";

export function createEmbed(title, description, color = "#0078D4") {
  return new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(color)
    .setTimestamp();
}
