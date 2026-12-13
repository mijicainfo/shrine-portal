import type { DeityInsight } from './deityInsights';

/**
 * English translations of deityInsights.ts, keyed by the same shrine id.
 * Mirrors the Japanese file's fallback behavior: any shrine id missing here
 * gets an auto-generated minimal card on /en/deities/ instead of being omitted.
 */
export const deityInsightsEn: Record<string, DeityInsight> = {
  'ise-jingu': {
    category: 'Mythological deity (Imperial ancestress, sun goddess)',
    description:
      'Regarded as the supreme deity of Japanese mythology, Amaterasu Omikami is the goddess of the sun. She is known for her covenant with her brother Susanoo and for the "Heavenly Rock Cave" myth in which she hid herself away, and has long been revered as one of the most exalted deities as ancestress of the imperial family.',
  },
  'izumo-taisha': {
    category: 'Mythological deity (Nation-builder, god of good relationships)',
    description:
      'Okuninushi is said to have carried out the building of the nation. In Japanese mythology he is best known for helping the injured "White Hare of Inaba", and for the "Transfer of the Land" myth in which he ceded the country he had built to Amaterasu Omikami. He is also venerated as a deity who governs the unseen world and the bonds between people.',
  },
  'meiji-jingu': {
    category: 'Imperial ancestor deity',
    description:
      'Emperor Meiji was the 122nd emperor, who guided Japan through the turbulent transition from the Edo era into the modern age. His consort, Empress Shoken, was known for her dedication to education and social welfare; the two are enshrined together.',
  },
  'fushimi-inari': {
    category: 'Mythological deity (god of the harvest)',
    description:
      'Affectionately known as "Oinari-san," this deity\'s name incorporates "uka," an old word for grain and food. Originally venerated as a god of agriculture, the deity later came to be widely worshipped as a patron of business prosperity as well.',
  },
  'dazaifu-tenmangu': {
    category: 'Deified historical figure (god of scholarship)',
    description:
      'Enshrines Sugawara no Michizane, a Heian-era scholar and statesman. After his death, the imperial court granted him the divine title "Tenman Daijizai Tenjin," and thanks to his reputation as a brilliant scholar he came to be venerated nationwide as "Tenjin-sama," god of learning.',
    chant: {
      title: 'Divine title',
      text: 'Tenman Daijizai Tenjin',
      note: 'The divine title bestowed on Michizane, who is widely revered as "Tenjin-sama."',
    },
  },
  itsukushima: {
    category: 'Mythological deity (sea goddess)',
    description:
      'One of the "Three Munakata Goddesses," said to have been born from the covenant between Amaterasu Omikami and Susanoo. Long revered as a protector of safe sea travel, she has drawn deep devotion from seafarers throughout history.',
  },
  'hokkaido-jingu': {
    category: 'Mythological deity (god of land development)',
    description:
      'Onamuchi no Kami is regarded as another name for Okuninushi. Together with Sukunahikona no Kami, he is said to have advanced the building of the nation and spread knowledge of agriculture and medicine among the people. He was enshrined to watch over the development of Hokkaido.',
  },
  'shiogama-jinja': {
    category: 'Mythological deities (sea gods, gods of war)',
    description:
      'Shiotsuchi no Oji no Kami is said to have taught people the art of salt-making. The co-enshrined deities Takemikazuchi no Kami and Futsunushi no Kami are the martial gods dispatched to Izumo in the "Transfer of the Land" myth, and are also said to have played a role in pacifying the Tohoku region.',
  },
  kotohiragu: {
    category: 'Mythological deity (sea god)',
    description:
      'Omononushi no Kami is said to represent the "nigi-mitama" — the gentle, blessing-bestowing aspect — of Okuninushi. As a god of the sea, he has long drawn deep devotion from those engaged in fishing and shipping.',
  },
  'usa-jingu': {
    category: 'Deified historical figure (god of martial fortune)',
    description:
      'Hachiman Okami is regarded as the divine spirit of the 15th emperor, Ojin. Revered as a god of martial success, he was especially venerated in the age of the samurai, and during the era of syncretic Shinto-Buddhist worship was also known as "Hachiman Daibosatsu."',
    chant: {
      title: 'Words of prayer',
      text: 'Namu Hachiman Daibosatsu',
      note: '"Hachiman Daibosatsu" is a name by which Hachiman Okami was honored in the Buddhist tradition. In the "Fan Target" episode of The Tale of the Heike, Nasu no Yoichi prays "Namu Hachiman Daibosatsu" before loosing his arrow.',
    },
  },
  samuhara: {
    category: 'Mythological deities (the three deities of creation)',
    description:
      'Amenominakanushi, Takamimusubi and Kamimusubi are the three deities said in the Kojiki to have appeared first, at the beginning of heaven and earth. Samuhara Shrine enshrines them together as "Samuhara Okami". "Samuhara" is a special character resembling kanji, long handed down as a talisman against misfortune; soldiers leaving for war also carried it as a charm.',
  },
};
