require("dotenv").config();

const { 
  Client, 
  GatewayIntentBits, 
  SlashCommandBuilder, 
  Routes, 
  REST 
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

// Slash command
const commands = [
  new SlashCommandBuilder()
    .setName("register")
    .setDescription("Register your social account")
    .addStringOption(option =>
      option.setName("platform")
        .setDescription("Platform")
        .setRequired(true)
        .addChoices(
          { name: "TikTok", value: "tiktok" },
          { name: "YouTube", value: "youtube" },
          { name: "Instagram", value: "instagram" }
        ))
    .addStringOption(option =>
      option.setName("username")
        .setDescription("Username")
        .setRequired(true)
    )
].map(cmd => cmd.toJSON());

// Register command
const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
  try {
    console.log("Registering...");
    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );
    console.log("Done!");
  } catch (err) {
    console.error(err);
  }
})();

// Ready
client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// Command handler
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "register") {
    const platform = interaction.options.getString("platform");
    const username = interaction.options.getString("username");

    const code = "CLIP-" + Math.floor(100000 + Math.random() * 900000);

    await interaction.reply({
      content: `✅ Registered!\n\nPlatform: ${platform}\nUsername: ${username}\n\n🔑 Code: ${code}\n\nPut this in your bio.`,
      ephemeral: true
    });
  }
});

client.login(TOKEN);