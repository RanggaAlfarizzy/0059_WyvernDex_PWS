const { Op } = require('sequelize');
const { Monster, GameSeries, HuntLoadout } = require('../models');

const askChatbot = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Pesan tidak boleh kosong.' });
    }

    const q = message.toLowerCase();

    // Pakai regex \b supaya "rathalos" tidak terbaca sebagai "halo"
    if (/\b(halo|hai|bantu|help)\b/.test(q)) {
      return res.status(200).json({
        reply:
          'Halo Hunter! Aku asisten WyvernDex. Kamu bisa tanya soal kelemahan monster (contoh: "kelemahan Rathalos"), daftar monster, seri game, atau tips berburu.',
      });
    }

    if (q.includes('daftar monster') || q.includes('semua monster') || q.includes('list monster')) {
      const monsters = await Monster.findAll({ attributes: ['name', 'species_type', 'element_weakness'] });
      const list = monsters
        .map((m) => `• ${m.name} (${m.species_type}) — lemah: ${m.element_weakness}`)
        .join('\n');
      return res.status(200).json({ reply: `Berikut daftar monster yang ada di WyvernDex:\n${list}` });
    }

    if (q.includes('seri') || q.includes('series') || q.includes('game')) {
      const series = await GameSeries.findAll({ order: [['release_year', 'ASC']] });
      const list = series.map((s) => `• ${s.title} (${s.release_year})`).join('\n');
      return res.status(200).json({ reply: `Seri Monster Hunter yang tercatat:\n${list}` });
    }

    const allMonsters = await Monster.findAll({
      include: [{ model: GameSeries, as: 'series', attributes: ['title'] }],
    });

    const foundMonster = allMonsters.find((m) => q.includes(m.name.toLowerCase()));
    if (foundMonster) {
      const loadout = await HuntLoadout.findOne({ where: { monster_id: foundMonster.id } });
      let reply = `Monster: ${foundMonster.name} (${foundMonster.species_type})\n`;
      reply += `• Seri: ${foundMonster.series ? foundMonster.series.title : '-'}\n`;
      reply += `• Habitat: ${foundMonster.habitat}\n`;
      reply += `• Kelemahan Elemen: ${foundMonster.element_weakness}\n`;
      reply += `• Kelemahan Ailment: ${foundMonster.ailment_weakness}\n`;
      reply += `• Danger Level: ${foundMonster.danger_level}/10`;
      if (loadout) {
        reply += `\n\nRekomendasi Loadout (${loadout.loadout_name}): senjata ${loadout.recommended_weapon}, item: ${loadout.item_pouch_list}, buff: ${loadout.canteen_food_buff}.`;
      }
      return res.status(200).json({ reply });
    }

    const searchHits = await Monster.findAll({
      where: {
        [Op.or]: [
          { element_weakness: { [Op.iLike]: `%${message.trim()}%` } },
          { habitat: { [Op.iLike]: `%${message.trim()}%` } },
          { species_type: { [Op.iLike]: `%${message.trim()}%` } },
        ],
      },
    });

    if (searchHits.length > 0) {
      const names = searchHits.map((m) => `${m.name} (${m.habitat})`).join(', ');
      return res.status(200).json({ reply: `Aku menemukan monster yang cocok: ${names}.` });
    }

    return res.status(200).json({
      reply: 'Maaf, belum ketemu info untuk itu. Coba tanya: "kelemahan Rathalos", "daftar monster", atau "seri game".',
    });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal memproses pesan chatbot.', error: error.message });
  }
};

module.exports = { askChatbot };