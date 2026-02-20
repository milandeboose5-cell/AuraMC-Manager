import { SlashCommandBuilder, EmbedBuilder } from "discord.js";
import fs from "fs";
import path from "path";

const embedsFile = path.join(process.cwd(), "embeds.json");

if (!fs.existsSync(embedsFile)) {
  fs.writeFileSync(
    embedsFile,
    JSON.stringify({ title: "", description: "" }, null, 2)
  );
}

export const data = new SlashCommandBuilder()
  .setName("embed-create")
  .setDescription("Maak een embed")
  .addStringOption(opt =>
    opt.setName("titel").setDescription("Titel van de embed").setRequired(true)
  )
  .addStringOption(opt =>
    opt
      .setName("beschrijving")
      .setDescription("Beschrijving van de embed")
      .setRequired(true)
  )
  .addStringOption(opt =>
    opt
      .setName("thumbnail")
      .setDescription("Thumbnail URL (optioneel)")
      .setRequired(false)
  )
  .addStringOption(opt =>
    opt
      .setName("afbeelding")
      .setDescription("Afbeelding URL (optioneel)")
      .setRequired(false)
  )
  .addStringOption(opt =>
    opt
      .setName("footer")
      .setDescription("Footer tekst (optioneel)")
      .setRequired(false)
  )
  .addStringOption(opt =>
    opt
      .setName("auteur")
      .setDescription("Auteur naam (optioneel)")
      .setRequired(false)
  )
  .addStringOption(opt =>
    opt
      .setName("tijdstip")
      .setDescription("Tijdstip toevoegen? (ja/nee)")
      .setRequired(false)
  );

export async function execute(interaction) {
  const titel = interaction.options.getString("titel");
  const beschrijving = interaction.options.getString("beschrijving");
  const thumbnail = interaction.options.getString("thumbnail");
  const afbeelding = interaction.options.getString("afbeelding");
  const footer = interaction.options.getString("footer");
  const auteur = interaction.options.getString("auteur");
  const tijdstip = interaction.options.getString("tijdstip");

  const embed = new EmbedBuilder()
    .setTitle(titel)
    .setDescription(beschrijving)
    .setColor("#0078D4");

  if (thumbnail) embed.setThumbnail(thumbnail);
  if (afbeelding) embed.setImage(afbeelding);
  if (footer) embed.setFooter({ text: footer });
  if (auteur) embed.setAuthor({ name: auteur });
  if (tijdstip && tijdstip.toLowerCase() === "ja") embed.setTimestamp();

  await interaction.reply({
    content: "Embed aangemaakt!",
    ephemeral: false
  });

  await interaction.channel.send({
    embeds: [embed]
  });
}
