const { Client, GatewayIntentBits, SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder, EmbedBuilder, Events } = require('discord.js');

// Citesc tokenul din variabila de mediu
const TOKEN = process.env.DISCORD_TOKEN;

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });

client.once('ready', () => {
    console.log(`✅ Botul este online ca ${client.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
    if (interaction.isChatInputCommand()) {
        if (interaction.commandName === 'raport') {
            const modal = new ModalBuilder()
                .setCustomId('raportModal')
                .setTitle('Raport Medic');

            const numarRaport = new TextInputBuilder()
                .setCustomId('numarRaport')
                .setLabel('Numărul raportului')
                .setStyle(TextInputStyle.Short)
                .setRequired(true);

            const linkPoza = new TextInputBuilder()
                .setCustomId('linkPoza')
                .setLabel('Link-ul pozei (direct)')
                .setStyle(TextInputStyle.Short)
                .setRequired(true);

            const firstActionRow = new ActionRowBuilder().addComponents(numarRaport);
            const secondActionRow = new ActionRowBuilder().addComponents(linkPoza);

            modal.addComponents(firstActionRow, secondActionRow);

            await interaction.showModal(modal);
        }
    } else if (interaction.isModalSubmit()) {
        if (interaction.customId === 'raportModal') {
            const numarRaport = interaction.fields.getTextInputValue('numarRaport');
            const linkPoza = interaction.fields.getTextInputValue('linkPoza');

            const embed = new EmbedBuilder()
                .setTitle("📋 Raport Medic")
                .setDescription(`**Număr raport:** ${numarRaport}`)
                .setColor(0xFF0000)
                .setImage(linkPoza)
                .setFooter({ text: `Trimis la ${new Date().toLocaleString()}` });

            await interaction.reply({ embeds: [embed] });
        }
    }
});

client.login(TOKEN).catch(console.error);
