/* Scribble dog, by nathnolt and Claude.
   In this order: songs, settings, instruments and built-in tunes, song loading, the clock and the rules, drawing helpers,
   life and step sounds, the bar on screen, the dog and everything he meets, the camera, the title screen, song sources, menus and input */
{
  const SOLO = true;
  /* public-domain (CC0) songs that come with the game */
  const SONGS = [
    {
      id: 'breath',
      t: 'Breath',
      a: 'HoliznaCC0',
      n: 16,
      p: 'funk-collection/funk_collection_/Funk ( Collection )/03 HoliznaCC0 - Breath.mp3',
    },
    { id: 'universe', t: 'Through the universe', a: 'vitalezzz', n: 55, p: 'through-the-universe/throughtheuniverse_3.mp3' },
    {
      id: 'solitude',
      t: 'Nighttime Solitude',
      a: 'celestialghost8',
      n: 75,
      p: 'nighttime-solitude/Nighttime Solitude [CC0].mp3',
    },
    { id: 'prowler', t: 'Night Prowler', a: 'section31', n: 78, p: 'night-prowler/S31-Night Prowler.ogg' },
    {
      id: 'danced',
      t: 'We Used To Dance',
      a: 'HoliznaCC0',
      n: 23,
      p: 'retro-wave-collection/retro_wave_2/Retro Wave 2/08 HoliznaCC0 - We used To Dance.mp3',
    },
    { id: 'puppet', t: 'Puppet Warehouse', a: 'section31', n: 78, p: 'puppet-warehouse/S31-Puppet Warehouse.ogg' },
    { id: 'cyber', t: 'Cybersecutor', a: 'ShggothSlave', n: 14, p: 'cybersecutor/cybersecutor_0.mp3' },
    {
      id: 'drama',
      t: 'Drama',
      a: 'HoliznaCC0',
      n: 23,
      p: 'retro-wave-collection/retro_wave_1/Retro Wave 1/01 HoliznaCC0 - Drama.mp3',
    },
    {
      id: 'legends',
      t: 'Legends',
      a: 'HoliznaCC0',
      n: 17,
      p: 'gamer-beats-collection/gamer_beats/Gamer Beats/03 HoliznaCC0 - Legends.mp3',
    },
    {
      id: 'retro',
      t: 'Retro Soundtrack',
      a: 'HoliznaCC0',
      n: 23,
      p: 'retro-wave-collection/retro_wave_1/Retro Wave 1/02 HoliznaCC0 - Retro Soundtrack.mp3',
    },
    {
      id: 'runner',
      t: 'Cyber Runner',
      a: 'ansimuz',
      n: 47,
      p: 'cyber-runner-music/cyber_runer_files/Cyber_runer_files/cyber_runner.mp3',
    },
    { id: 'skytrance', t: 'Sky Trance', a: 'MintoDog', n: 41, p: 'sky-trance/sky_trance_bpm140_0.ogg' },
    { id: 'eighties', t: '80s Synth Wave', a: 'Alex McCulloch', n: 56, p: '80s-synth-wave/synth_wave_1980s_0.mp3' },
    {
      id: 'lobsters',
      t: 'Escape from the Planet of the Lobsters',
      a: 'Ragnar Random',
      n: 53,
      p: 'rock-music-pack/22_-_escape_from_the_planet_of_the_lobsters.ogg',
    },
    {
      id: 'meowsic',
      t: 'Dance Contest to the Meowsic',
      a: 'Komiku',
      n: 71,
      p: "poupis-incredible-adventures-full-album/Komiku - Poupi's incredible adventures ! - 18 Dance contest to the meowsic_0.mp3",
    },
    {
      id: 'happy',
      t: 'Happy Dance',
      a: 'HoliznaCC0',
      n: 18,
      p: 'happy-pop-electronic-collection/happy_electronic/Happy Electronic/06 HoliznaCC0 - Happy Dance.mp3',
    },
    { id: 'discobits', t: 'Disco Bits', a: 'iamoneabe', n: 15, p: 'disco-bits/discobits_0.mp3' },
    {
      id: 'boogie',
      t: 'Funky Disco Beats',
      a: 'Fupi',
      n: 16,
      p: 'funky-disco-beats-to-boogiewoogie-to/funkydiscobeatstoboogieslashwoogieto_0.ogg',
    },
    { id: 'collisions', t: 'Space Collisions', a: 'tricksntraps', n: 66, p: 't-t-free-cyberpunk-pack/Space Collisions_0.ogg' },
    { id: 'robotic', t: 'Robotic City', a: 'section31', n: 78, p: 'robotic-city-v2/S31-Robotic City V2.ogg' },
    {
      id: 'misty',
      t: 'Misty Grave Mountain',
      a: 'jomusic',
      n: 21,
      p: 'minimalworldsii-game-boy-style-album/john_oestmann_-_minimal_worlds_ii_-_ogg/John Oestmann - minimal_worlds_ii/01-misty_grave_mountain.ogg',
    },
    {
      id: 'daydreams',
      t: 'Day Dreams',
      a: 'HoliznaCC0',
      n: 23,
      p: 'retro-wave-collection/retro_wave_1/Retro Wave 1/05 HoliznaCC0 - Day Dreams.mp3',
    },
    {
      id: 'hardmode',
      t: 'Hard Mode',
      a: 'HoliznaCC0',
      n: 17,
      p: 'gamer-beats-collection/gamer_beats/Gamer Beats/04 HoliznaCC0 - Hard Mode.mp3',
    },
  ];
  const MODS = [
      { f: 'headspin.xm', t: 'Headspin', a: 'congusbongus', n: 50, p: 'headspin/headspin.xm_/headspin.xm' },
      {
        f: 'the_fridge_is_hungry.xm',
        t: 'The Fridge is Hungry',
        a: 'congusbongus',
        n: 55,
        p: 'the-fridge-is-hungry/the_fridge_is_hungry.xm_/the fridge is hungry.xm',
      },
      { f: 'my_street.xm', t: 'My Street', a: 'congusbongus', n: 59, p: 'my-street/my_street.xm_/my street.xm' },
      {
        f: 'blue_intermission.xm',
        t: 'Blue Intermission',
        a: 'congusbongus',
        n: 46,
        p: 'blue-intermission/blue_intermission.xm_/blue intermission.xm',
      },
      {
        f: 'midnight_drive.xm',
        t: 'Midnight Drive',
        a: 'congusbongus',
        n: 59,
        p: 'midnight-drive/midnight_drive_0/midnight drive.xm',
      },
      { f: 'Evil_boss.xm', t: 'Evil Boss', a: 'Kosmo The Cat', n: 63, p: 'evil-boss-music/Evil boss/Evil boss.xm' },
      {
        f: 'Wander_in_a_dungeon.xm',
        t: 'Wander in a Dungeon',
        a: 'Kosmo The Cat',
        n: 67,
        p: 'wander-in-a-dungeon/Wander in a dungeon/Wander in a dungeon.xm',
      },
      { f: 'raspberry_jam.xm', t: 'Raspberry Jam', a: 'congusbongus', n: 59, p: 'raspberry-jam/raspberry_jam/raspberry jam.xm' },
      {
        f: 'which_brand_of_mustard_shall_i_buy.xm',
        t: 'Which Brand of Mustard Shall I Buy',
        a: 'congusbongus',
        n: 61,
        p: 'which-brand-of-mustard-shall-i-buy/which_brand_of_mustard_shall_i_buy/which brand of mustard shall i buy.xm',
      },
      {
        f: 'PCM_AKKORD3.mptm',
        t: 'PCM Akkord',
        a: 'Spring Spring',
        n: 47,
        p: 'corrosive-caverns-ii-original-soundtrack/cocaiiostoga/CoCaIIOSTOGA/music/stage/PCM-AKKORD3.mptm',
      },
      {
        f: 'WonderfulWastepileII_meow.mptm',
        t: 'Wonderful Wastepile',
        a: 'Spring Spring',
        n: 47,
        p: 'corrosive-caverns-ii-original-soundtrack/cocaiiostoga/CoCaIIOSTOGA/music/stage/WonderfulWastepileII_meow.mptm',
      },
      {
        f: 'ChildMaurice.mptm',
        t: 'Child Maurice',
        a: 'Spring Spring',
        n: 47,
        p: 'corrosive-caverns-ii-original-soundtrack/cocaiiostoga/CoCaIIOSTOGA/music/stage/ChildMaurice.mptm',
      },
      {
        f: 'CaveHubTrash2Game.mptm',
        t: 'Cave Hub',
        a: 'Spring Spring',
        n: 47,
        p: 'corrosive-caverns-ii-original-soundtrack/cocaiiostoga/CoCaIIOSTOGA/music/stage/CaveHubTrash2Game.mptm',
      },
      {
        f: 'SketchB_1.mptm',
        t: 'Sketch B',
        a: 'Spring Spring',
        n: 47,
        p: 'corrosive-caverns-ii-original-soundtrack/cocaiiostoga/CoCaIIOSTOGA/music/stage/SketchB-1.mptm',
      },
      {
        f: 'puppylandCLEAN.it',
        t: 'Puppyland',
        a: 'Spring Spring and VinsCool',
        n: 69,
        p: 'haydenwoffle-it-soundtrack/OST/puppylandCLEAN.it',
      },
      {
        f: 'doggoCLEAN.it',
        t: 'Doggo',
        a: 'Spring Spring and VinsCool',
        n: 69,
        p: 'haydenwoffle-it-soundtrack/OST/doggoCLEAN.it',
      },
      {
        f: 'haydenCLEAN.it',
        t: "Hayden's Theme",
        a: 'Spring Spring and VinsCool',
        n: 69,
        p: 'haydenwoffle-it-soundtrack/OST/haydenCLEAN.it',
      },
      {
        f: 'The_Great_Hazelnut_Disaster.it',
        t: 'The Great Hazelnut Disaster',
        a: 'Spring Spring',
        n: 55,
        p: 'the-great-hazelnut-disaster/the_great_hazelnut_disaster/The Great Hazelnut Disaster.it',
      },
      { f: 'Brute_VII_2.it', t: 'Brute VII', a: 'Spring Spring', n: 46, p: 'brute-vii/brute_vii/Brute VII 2.it' },
      {
        f: '8bitMelody.xm',
        t: 'Dark 8bit Song',
        a: 'sauer2',
        n: 80,
        p: 'dark-8bit-song/dark_8_bit_melody_sources/8bitMelody.xm',
      },
      { f: 'alienblues.xm', t: 'Alien Blues', a: 'sauer2', n: 80, p: 'alien-blues-8-bit-melody/alienblues/alienblues.xm' },
      {
        f: 'Menu_Song.xm',
        t: 'Menu Song',
        a: 'Kosmo The Cat',
        n: 68,
        p: 'calm-and-simple-title-music/Menu Song XM/Menu Song.xm',
      },
      {
        f: 'napping_on_a_cloud.xm',
        t: 'Napping on a Cloud',
        a: 'congusbongus',
        n: 52,
        p: 'napping-on-a-cloud/napping_on_a_cloud.xm_/napping on a cloud.xm',
      },
    ],
    MIDIS = [
      {
        f: 'airship.mid',
        t: 'Airship',
        a: 'Aureolus_Omicron',
        n: 28,
        p: '15-melodic-rpg-chiptunes/15_melodic_rpg_chiptunes_mid/rpgchip11_airship.mid',
      },
      { f: 'gods_of_trance.mid', t: 'Gods of Trance', a: 'northivanastan', n: 35, p: 'gods-of-trance/gods_of_trance.mid' },
      { f: 'vaporwave.mid', t: 'Vaporwave', a: 'Dizzy Crow', n: 72, p: 'trance-trap-electronic-237/Vaporwave.mid' },
      {
        f: 'the_journey_continues.mid',
        t: 'The Journey Continues',
        a: 'northivanastan',
        n: 55,
        p: 'the-journey-continues/the_journey_continues_0.mid',
      },
      {
        f: 'andromeda.mid',
        t: 'Andromeda',
        a: 'ZeMystic',
        n: 33,
        p: 'double-impact-midi-pack/dbimmidi-oga-mid/midis/E1M6, E4M6 - ZeMystic - Andromeda.mid',
      },
      {
        f: 'ambiguity.mid',
        t: 'Ambiguity',
        a: 'Korp',
        n: 33,
        p: 'double-impact-midi-pack/dbimmidi-oga-mid/midis/E1M7, E4M7 - Korp - Ambiguity.mid',
      },
      {
        f: 'town.mid',
        t: 'Town',
        a: 'Aureolus_Omicron',
        n: 28,
        p: '15-melodic-rpg-chiptunes/15_melodic_rpg_chiptunes_mid/rpgchip03_town.mid',
      },
      { f: 'theme_song.mid', t: 'Theme Song', a: 'nene', n: 72, p: 'theme-song-8-bit/Theme Song 8_bit.mid' },
      { f: 'history.mid', t: 'History', a: 'megupets', n: 77, p: 'history-midi-song/History.mid' },
      { f: 'chrissy.mid', t: 'Chrissy', a: 'megupets', n: 77, p: 'chrissy-midi-song/Chrissy.mid' },
      {
        f: 'the_invisible_gardener.mid',
        t: 'The Invisible Gardener',
        a: 'northivanastan',
        n: 55,
        p: 'the-invisible-gardener/the_invisible_gardener_0.mid',
      },
      {
        f: 'fountain_of_the_fairies.mid',
        t: 'Fountain of the Fairies',
        a: 'Aureolus_Omicron',
        n: 28,
        p: '15-melodic-rpg-chiptunes/15_melodic_rpg_chiptunes_mid/rpgchip10_fountain_of_the_fairies.mid',
      },
      {
        f: 'battle_2.mid',
        t: 'Battle 2',
        a: 'Aureolus_Omicron',
        n: 28,
        p: '15-melodic-rpg-chiptunes/15_melodic_rpg_chiptunes_mid/rpgchip14_battle_2.mid',
      },
      {
        f: 'rainy_streets.mid',
        t: 'Rainy Streets',
        a: 'Aureolus_Omicron',
        n: 28,
        p: '15-melodic-rpg-chiptunes/15_melodic_rpg_chiptunes_mid/rpgchip09_rainy_streets.mid',
      },
      { f: 'rhythmove.mid', t: 'Rhythmove', a: 'northivanastan', n: 7, p: 'rhythmove/rhythmove.mid' },
      {
        f: 'the_berggren_malde_complex.mid',
        t: 'The Berggren-Malde Complex',
        a: 'northivanastan and DCG Retrowave',
        n: 55,
        p: 'the-berggren-malde-complex/the_berggren-malde_complex.mid',
      },
      { f: 'pirates.mid', t: 'Pirates', a: 'Dizzy Crow', n: 71, p: 'pirates-orchestra-208/Pirates.mid' },
      { f: 'chase.mid', t: 'Chase!', a: 'Wolfgang_', n: 68, p: 'chase/ChaseMidi.mid' },
      { f: 'valentin.mid', t: 'Valentin', a: 'Dizzy Crow', n: 71, p: 'piano-drums-positive-melancholy-212/Valentin.mid' },
      {
        f: 'casual_afternoon.mid',
        t: 'Casual Afternoon',
        a: 'roppychop',
        n: 80,
        p: 'original-midi-album/roppy-music-midi/Casual Afternoon.mid',
      },
      { f: 'neutron_stars.mid', t: 'Neutron Stars', a: 'northivanastan', n: 6, p: 'neutron-stars/neutron_stars.mid' },
    ],
    LIB = [
      [
        23,
        'retro-wave-collection/retro_wave_2/Retro Wave 2/09 HoliznaCC0 - Machines With Feelings.ogg',
        'Machines With Feelings',
        'HoliznaCC0',
        100,
        'Synthwave and night',
      ],
      [54, 'slampe-synthwave-house/slampe_0.ogg', 'Slampe', 'Fupi', 114, 'Synthwave and night'],
      [20, 'midnight-moon/midmoon_0.mp3', 'Midnight Moon', 'iamoneabe', 88, 'Synthwave and night'],
      [
        66,
        'the-best-of-rga-gt-music-pack/RGA-GT Music The Best Pack/RGA-GT Music The Best MP3/RGA-GT - Club Life.mp3',
        'Club Life',
        'RGA-GT',
        120,
        'Synthwave and night',
      ],
      [14, 'cyberpunk-beauty/cyberpunk.mp3', 'Cyberpunk Beauty', 'Tarush Singhal', 123, 'Synthwave and night'],
      [54, 'stargazer/techno_stargazev2.1loop_0.ogg', 'Stargazer', 'Centurion_of_war', 120, 'Synthwave and night'],
      [33, 'dreamlike-state/drm.mp3', 'Dreamlike State', 'Tarush Singhal', 144, 'Synthwave and night'],
      [
        23,
        'retro-wave-collection/retro_wave_2/Retro Wave 2/08 HoliznaCC0 - We used To Dance.ogg',
        'We used To Dance',
        'HoliznaCC0',
        112,
        'Synthwave and night',
      ],
      [
        21,
        'neon-sign-circuit-remake/neon_sign_circuit_remake_bpm145_0.ogg',
        'Neon Sign Circuit',
        'MintoDog',
        145,
        'Synthwave and night',
      ],
      [29, 'all-night-road/allnightroad_0.mp3', 'All Night Road', 'iamoneabe', 104, 'Synthwave and night'],
      [3, 'cyberp/cyberp.mp3', 'CyberP', 'G_P', 125.5, 'Synthwave and night'],
      [
        22,
        'relaxing-instrumentals-collection/relaxing_instrumentals/Relaxing Instrumentals/02 HoliznaCC0 - Night Driving.ogg',
        'Night Driving',
        'HoliznaCC0',
        95,
        'Synthwave and night',
      ],
      [
        23,
        'retro-wave-collection/retro_wave_1/Retro Wave 1/01 HoliznaCC0 - Drama.ogg',
        'Drama',
        'HoliznaCC0',
        115,
        'Synthwave and night',
      ],
      [
        66,
        'the-best-of-rga-gt-music-pack/RGA-GT Music The Best Pack/RGA-GT Music The Best MP3/RGA-GT - Space Thunder.mp3',
        'Space Thunder',
        'RGA-GT',
        114.8,
        'Synthwave and night',
      ],
      [70, 'nightdriv3r/fLIP_0.mp3', 'Nightdriv3r', 'R0B B3RY', 125, 'Synthwave and night'],
      [38, 'midnight-explosion/midnightexplosion_0.mp3', 'Midnight Explosion', 'iamoneabe', 120, 'Synthwave and night'],
      [52, 'on-a-thursday-night-0/on_a_thursday_night_3.mp3', 'On a Thursday night', 'Pro Sensory', 125, 'Synthwave and night'],
      [52, 'on-a-tuesday-night/on_a_tuesday_night_0.mp3', 'On a Tuesday Night', 'Pro Sensory', 125, 'Synthwave and night'],
      [50, 'free-surrealdream-music-pack/02_dreaming_of_leaves_2.ogg', 'Dreaming of Leaves', 'tricksntraps', 95, 'Chill'],
      [41, 'snow-globe/space_overworld_snow_globe_alt_instruments_0.mp3', 'Snow Globe', 'Bobjt', 83.5, 'Chill'],
      [5, 'knight-8/knight_with_drums_0.mp3', 'Knight (drums)', 'Pro Sensory', 120, 'Chill'],
      [5, 'gravy/gravy_jazz_slash_synth_2.mp3', 'Gravy', 'Pro Sensory', 120, 'Chill'],
      [63, 'dreamiano/Dreamiano_0.ogg', 'Dreamiano', 'Fupi', 140, 'Chill'],
      [5, 'knight-8/knight_with_drums_electric_guitar_0.mp3', 'Knight (electric guitar)', 'Pro Sensory', 90, 'Chill'],
      [66, 'space-by-alex-mcculloch/Space++_By_Alex_McCulloch_0.mp3', 'Space++', 'Pro Sensory', 80.1, 'Chill'],
      [69, 'flutenist-dance-2/Flutenist Dance 2_1.ogg', 'Flutenist Dance 2', 'Spring Spring', 90, 'Chill'],
      [2, 'c-tonal-electronic/c_tonal_electronic_v2.mp3', 'C Tonal Electronic', 'Pro Sensory', 120, 'Chill'],
      [68, 'dream/Dream(Electronic)_0.mp3', 'Dream', 'Pro Sensory', 136, 'Chill'],
      [47, 'chill-jazz/jazz_synth_mastered_compressed_0.mp3', 'Chill Jazz', 'Pro Sensory', 120, 'Chill'],
      [7, 'project-marion-03/dreams_of_peace_2_0.ogg', 'Dreams of Peace', 'Centurion_of_war', 84, 'Chill'],
      [57, 'alison-night/alison_night_0.ogg', 'Alison Night', 'Fupi', 80.1, 'Chill'],
      [
        68,
        "dreaming-of-you/Komiku - It's time for adventure vol 2 - 08 Dreaming of you_0.mp3",
        'Dreaming of you',
        'Komiku',
        96,
        'Chill',
      ],
      [50, 'free-surrealdream-music-pack/06_strange_reality_warp.ogg', 'Strange Reality Warp', 'tricksntraps', 114, 'Chill'],
      [64, 'growing-village/Earl Beat - Growing Village.mp3', 'Growing Village', 'earlbeat', 100, 'Chill'],
      [
        18,
        'happy-pop-electronic-collection/happy_electronic/Happy Electronic/11 HoliznaCC0 - Love Love Love.ogg',
        'Love Love Love',
        'HoliznaCC0',
        115,
        'Chill',
      ],
      [
        13,
        'chill-beats-collection/chill_beats/Chill Beats/08 HoliznaCC0 - Dream Pop.ogg',
        'Dream Pop',
        'HoliznaCC0',
        140,
        'Chill',
      ],
      [
        71,
        "poupis-incredible-adventures-full-album/Komiku - Poupi's incredible adventures ! - 64 First Dance_0.mp3",
        'First Dance',
        'Komiku',
        95,
        'Chill',
      ],
      [
        71,
        "poupis-incredible-adventures-full-album/Komiku - Poupi's incredible adventures ! - 33 Space MTV_0.mp3",
        'Space MTV',
        'Komiku',
        90,
        'Chill',
      ],
      [24, 'space-arp/space_arp_0.ogg', 'Space Arp', 'Centurion_of_war', 139, 'Dance and electronic'],
      [
        77,
        'uptempo-atmospheric-electronic-tune/0e907a4de2c0.mp3',
        'Uptempo Atmosphere',
        'obscure music',
        140,
        'Dance and electronic',
      ],
      [72, 'acid-detective/l_0.mp3', 'Acid Detective', 'obscure music', 135, 'Dance and electronic'],
      [20, 'midnight-whispers/midnight_whispers.mp3', 'Midnight Whispers', 'outer123', 156, 'Dance and electronic'],
      [81, 'space-music-out-there/OutThere_0.ogg', 'Out There', 'yd', 120, 'Dance and electronic'],
      [42, 'technological-menace/technological_menace.mp3', 'Technological Menace', 'Umplix', 110, 'Dance and electronic'],
      [78, 'pulse/63 Pulse.ogg', 'Pulse', 'SpiderDave', 130, 'Dance and electronic'],
      [46, 'arabic-eastern-electronic-synth/arabsynthwave_1.mp3', 'Arab Synthwave', 'agent178', 100, 'Dance and electronic'],
      [77, 'crazy-space/crazy-space_0.ogg', 'Crazy Space', 'rubberduck', 130, 'Dance and electronic'],
      [
        16,
        'funk-collection/funk_collection_/Funk ( Collection )/01 HoliznaCC0 - Eat.mp3.ogg',
        'Eat',
        'HoliznaCC0',
        120,
        'Dance and electronic',
      ],
      [
        15,
        'dumb-sample-music/bs_sample_music/Depths of funky BS.ogg',
        'Depths of Funky BS',
        'Some Weirdo',
        125,
        'Dance and electronic',
      ],
      [14, 'cosmic-dust/cosmic_dust_0.mp3', 'Cosmic Dust', 'outer123', 90, 'Dance and electronic'],
      [42, 'subspace/subspace_0.mp3', 'Subspace', 'vitalezzz', 90, 'Dance and electronic'],
      [
        18,
        'happy-pop-electronic-collection/happy_electronic/Happy Electronic/03 HoliznaCC0 - Earth.ogg',
        'Earth',
        'HoliznaCC0',
        155,
        'Dance and electronic',
      ],
      [81, 'stop-dreaming-about-it/pf.ogg', 'Stop dreaming about it', 'Écrivain', 144, 'Chiptune and games'],
      [
        54,
        'space-captain-yanya-original-soundtrack/01._spring_spring_-_title_theme_0.ogg',
        'Title Theme',
        'Spring Spring',
        107.3,
        'Chiptune and games',
      ],
      [
        20,
        'minimalworlds-game-boy-style-album/minimal_worlds-johnoestmann-ogg/01-house_of_the_shoguns_son.ogg',
        "House of the Shogun's Son",
        'jomusic',
        150,
        'Chiptune and games',
      ],
      [
        37,
        'menders-hearbeat/urban_brometheus_-_menders_heartbeat_0.mp3',
        'Menders Heartbeat',
        'IndieDevs',
        130,
        'Chiptune and games',
      ],
      [37, 'jolt-eagle-soundtracks-2012-2022/98_beat_trial_2.ogg', 'Beat Trial 2', 'Jolt Eagle', 96, 'Chiptune and games'],
      [57, 'beats-n-games/NaturalMystik (online-audio-converter.com).mp3', 'Natural Mystik', 'da9elb', 156, 'Chiptune and games'],
      [
        11,
        'anewdayintheworkshop-electronic-idm-album/12-proto_dustbeam.ogg',
        'Proto Dustbeam',
        'jomusic',
        99,
        'Chiptune and games',
      ],
      [
        7,
        'post-apocalyptic-morning-afternoon-and-night/post-apocalyptic_morning_bpm80.mp3',
        'Post-Apocalyptic Morning',
        'MintoDog',
        160,
        'Chiptune and games',
      ],
      [81, 'simple-action-beat/SimpleBeat_0.mp3', 'Simple Action Beat', 'LushoGames', 120, 'Chiptune and games'],
      [
        74,
        'how-on-earth/How on Earth do you get a crisp treble out of a 4-op FM synth_0.ogg',
        'How on Earth',
        'Spring Spring',
        114,
        'Chiptune and games',
      ],
      [67, '18th-pulse-flurry/18th Pulse Flurry_0.ogg', 'Eighth Pulse Flurry', 'Spring Spring', 117, 'Chiptune and games'],
      [6, 'neon-flames/neon_flames_fluidr3_0.ogg', 'Neon Flames', 'northivanastan', 120, 'Chiptune and games'],
      [19, 'knight-templar-0/knight_templar_0.mp3', 'Knight Templar', 'iamoneabe', 120, 'Chiptune and games'],
      [
        42,
        'synth-heromusic-pack/ogg_synth_hero_music_pack/ogg_Synth Hero[Music Pack]/2_Patrol Hero_BPM150.ogg',
        'Patrol Hero',
        'MintoDog',
        150,
        'Chiptune and games',
      ],
      [
        42,
        'synth-heromusic-pack/ogg_synth_hero_music_pack/ogg_Synth Hero[Music Pack]/1_Begin Hero_BPM150.ogg',
        'Begin Hero',
        'MintoDog',
        150,
        'Chiptune and games',
      ],
      [70, 'out-in-space-0/Out in Space_0.ogg', 'Out in Space', 'Agecaf', 160, 'Chiptune and games'],
      [
        72,
        "you-cant-beat-the-machine/Komiku - Tale on the Late - 15 You can't beat the machine_0.mp3",
        "You Can't Beat the Machine",
        'Komiku',
        120,
        'Chiptune and games',
      ],
      [
        56,
        'vintage-collection-vgm-sfx-tracks-stuff-vol-ii/smarty_party_0.mp3',
        'Smarty Party',
        'iamoneabe',
        120,
        'Chiptune and games',
      ],
      [
        10,
        '5-trackssynth-hero-remake/ogg_synth_hero_remake/ogg_Synth Hero Remake/Rise Hero [Remake]/Loop_Rise Hero [Remake]_BPM180.ogg',
        'Rise Hero',
        'MintoDog',
        90,
        'Chiptune and games',
      ],
      [
        10,
        '12-music-loops/12_indie_game_music_loops_0/397 [Misc Extras] bgm_space_upbeat_F.ogg',
        'Space Upbeat',
        'SubspaceAudio',
        84.5,
        'Chiptune and games',
      ],
      [
        28,
        '6-tracksshooting-synth-hero/ogg_shooting_synth_hero/ogg_Shooting Synth Hero/Title_Hero is awakening.ogg',
        'Hero Is Awakening',
        'MintoDog',
        155,
        'Chiptune and games',
      ],
      [
        11,
        'anewdayintheworkshop-electronic-idm-album/04-subtoxic_sands_0.ogg',
        'Subtoxic Sands',
        'jomusic',
        118,
        'Chiptune and games',
      ],
      [72, 'starter-8-bit-dub/8.bit_.dub__0.mp3', '8 Bit Dub', 'TAD', 120, 'Chiptune and games'],
      [24, 'space-arp/space_arp_violin_treated2_0.ogg', 'Space Arp (violin)', 'Centurion_of_war', 149.9, 'Odd and spooky'],
      [
        73,
        'dance-of-the-little-swansyou-need-bashers-this-time/Dance of The Little Swans,You Need Bashers This Time_0.ogg',
        'Dance of the Little Swans',
        'Spring Spring',
        124,
        'Odd and spooky',
      ],
      [
        7,
        'post-apocalyptic-morning-afternoon-and-night/post-apocalyptic_night_bpm80.mp3',
        'Post-Apocalyptic Night',
        'MintoDog',
        160,
        'Odd and spooky',
      ],
      [81, 'the-field-of-dreams/the_field_of_dreams.mp3', 'The Field Of Dreams', 'pauliuw', 143.9, 'Odd and spooky'],
      [18, 'haunted-graveyard/haunted_graveyard_0.mp3', 'Haunted Graveyard', 'tamesu', 150, 'Odd and spooky'],
      [
        7,
        'post-apocalyptic-morning-afternoon-and-night/post-apocalyptic_afternoon_bpm85.mp3',
        'Post-Apocalyptic Afternoon',
        'MintoDog',
        85,
        'Odd and spooky',
      ],
      [67, 'beat-em-up-jazz-club/beatemup jazz club_0.ogg', 'Beat Em Up Jazz Club', 'Spring Spring', 100, 'Odd and spooky'],
      [58, 'in-the-middle-of-nowhere/unknown_space_bassed_0.mp3', 'Unknown Space', 'Centurion_of_war', 150, 'Odd and spooky'],
      [8, 'songs-0/beatnik.mp3', 'Beatnik', 'awdawdawdwda', 84, 'Odd and spooky'],
      [
        17,
        'gamer-beats-collection/gamer_beats/Gamer Beats/03 HoliznaCC0 - Legends.ogg',
        'Legends',
        'HoliznaCC0',
        130,
        'Odd and spooky',
      ],
    ],
    CLASSICS = [
      [212083, 'Unreal II', 'Purple Motion'],
      [57925, 'Space Debris', 'Captain'],
      [35280, 'Dead Lock', 'Elwood'],
      [66187, 'Hybrid Song 2:20', 'Quazar'],
      [40475, 'Elysium', 'Jester'],
      [191789, 'Aryx', 'Karsten Koch'],
      [55696, 'Point of Departure', 'Necros'],
      [42560, 'Guitar Slinger', 'Jogeir Liljedahl'],
      [167157, 'Yuki Satellites', 'Radix'],
      [149252, 'Unreeeal Superhero 3', 'Rez and Kenet'],
      [41760, 'Sick on Monday', 'Elwood'],
      [59344, 'Stardust Memories', 'Jester'],
      [70716, 'Celestial Fantasia', 'Beek'],
      [101789, 'Musiklinjen', 'Firefox and Tip'],
      [62274, 'Sweet Dreams', 'Karl'],
      [186901, 'eek!', 'surasshu'],
      [99684, 'Hymn to Aurora', 'Horace Wimp'],
      [54250, 'Satellite One', 'Purple Motion'],
      [34596, 'Butterfly Flew Away', ''],
      [60693, 'Starshine', 'Purple Motion'],
      [32547, 'Winds of Fjords', ''],
      [66334, 'Acidjazzed Evening', 'Tempest'],
      [169549, "Rollin' Down the Street", ''],
      [33501, 'Path to Nowhere', ''],
    ];
  /* ---------- basics ---------- */
  const $ = (i) => document.getElementById(i),
    cv = $('cv'),
    C0 = cv.getContext('2d');
  let C = C0;
  const PI = Math.PI,
    sin = Math.sin,
    cos = Math.cos,
    abs = Math.abs,
    min = Math.min,
    max = Math.max,
    clamp = (x, a = 0, b = 1) => max(a, min(b, x)),
    mix = (a, b, u) => a + (b - a) * u;
  const ease = (u) => 1 - (1 - clamp(u)) ** 3;
  const L = 0,
    D = 1,
    U = 2,
    R = 3,
    ANY = 4,
    JUMP = 5,
    DIR = { L, D, U, R };
  const RED = '#ff3d5e',
    BLUE = '#2f8bff',
    INK = '#2a1a22',
    col = (d) => (d === L || d === R ? RED : d < 4 ? BLUE : '#fff');
  const load = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem('faa.' + k)) ?? d;
    } catch {
      return d;
    }
  };
  const save = (k, v) => {
    try {
      localStorage.setItem('faa.' + k, JSON.stringify(v));
    } catch {}
  };
  const OPT0 = {
      jump: true,
      tight: 0,
      help: false,
      noex: false,
      spd: 0,
      gap: 0,
      dbl: 1,
      cam: 1,
      drift: 1,
      song: 1,
      opn: 0,
      vol: 100,
      foot: 0,
      dogfx: 1,
      rate: 100,
      fail: 1,
      zoom: 0,
      dmix: 0,
      dset: 63,
      vid: 0,
      pads: 0,
      calm: +matchMedia('(prefers-reduced-motion:reduce)').matches,
      off: 0,
      diff: 0,
      ver: 3,
    },
    opt = {
      ...OPT0,
      ...((o) => {
        if (!(o.ver >= 2) && !o.fail) delete o.fail;
        if (o.ver !== 3) {
          o.spd = [0, 90, 120, 150, 190][o.spd] || 0;
          o.zoom = [0, 100, 80, 65, 50][o.zoom] || 0;
        }
        return { ...o, ver: 3 };
      })(load('opt', {})),
    }; // ver 2: playing to the end became the standard, also for who still had the old one
  // // the standard settings, and those of the player
  const best = load('best2', {}),
    taught = load('taught', {});
  let bind = load('bind', {});
  if (!opt.v4) {
    opt.dbl = 1;
    opt.v4 = 1;
  } // doubles are single things now, so they are on
  let mode = 'menu',
    cur = 0,
    run = null,
    lock = 0,
    paused = false;
  if (!taught.dog4) {
    delete taught.rib1;
    delete taught.rib2;
    taught.dog4 = 1;
    save('taught', taught);
  } // Scribble dog has new moves to learn
  const dfN = (r) =>
    r.own?.mix ? 'practice: ' + r.own.name.toLowerCase() + ', ' + DIFN[+r.own.id.slice(-1)].toLowerCase() : DN[r.df];
  const DN = ['Easy', 'Normal', 'Hard', 'Expert', 'My own'],
    TEMPO = [0.9, 1, 1.1, 1.22, 1, 1];
  const flash = [-9, -9, -9, -9],
    now = () => performance.now() / 1000;
  /* ---------- instruments: everything is synthesised ---------- */
  let ac,
    out,
    nbuf,
    B = null; // B: the sound bus of the current run
  function audio() {
    eng.start().catch(() => {});
    if (!ac) {
      ac = new (window.AudioContext || webkitAudioContext)({ latencyHint: 'interactive' });
      wire();
    }
    if (ac.state !== 'running' && !paused) ac.resume().catch(() => {});
  }
  let finG;
  const volG = () => ((opt.vol ?? 100) / 100) ** 1.8;
  function wire() {
    out = ac.createGain();
    out.gain.value = 0.8;
    const k = ac.createDynamicsCompressor();
    k.threshold.value = -11;
    k.ratio.value = 4;
    k.attack.value = 0.004;
    k.release.value = 0.16;
    const fin = (finG = ac.createGain());
    fin.gain.value = 0.82 * volG();
    out.connect(k);
    k.connect(fin);
    fin.connect(ac.destination);
    const n = ac.sampleRate;
    nbuf = ac.createBuffer(1, n, n);
    const d = nbuf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    bus(1);
  }
  function bus(v, f = 0.03) {
    if (typeof ear !== 'undefined') ear = null; // a fresh bus per run, so leaving a game cuts its music cleanly. f: how slowly the old music goes away
    if (B) {
      const o = B;
      o.all.gain.cancelScheduledValues(ac.currentTime);
      o.all.gain.setTargetAtTime(0, ac.currentTime, f);
      for (const s of [o.src, ...o.srcs])
        try {
          s?.stop(ac.currentTime + f * 6);
        } catch {}
      setTimeout(() => o.all.disconnect(), f * 6000 + 200);
    }
    const g = (x, to) => {
        const n = ac.createGain();
        n.gain.value = x;
        n.connect(to);
        return n;
      },
      all = g(v, out);
    if (f > 0.1) {
      all.gain.setValueAtTime(0, ac.currentTime);
      all.gain.setTargetAtTime(v, ac.currentTime, f * 0.7);
    }
    B = { all, d: g(0.9, all), srcs: [] };
  }
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  function env(t, d, v, to = out) {
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    g.connect(to);
    return g;
  }
  function osc(ty, f, t, e, to, det = 0) {
    const o = ac.createOscillator();
    o.type = ty;
    o.frequency.setValueAtTime(f, t);
    o.detune.value = det;
    o.connect(to);
    o.start(t);
    o.stop(e);
    return o;
  }
  function filt(ty, f, q, to) {
    const n = ac.createBiquadFilter();
    n.type = ty;
    n.frequency.value = f;
    n.Q.value = q;
    n.connect(to);
    return n;
  }
  function tone(f, t, d, v = 0.2, ty = 'triangle', f2, to = out) {
    t = max(t, ac.currentTime);
    const o = osc(ty, f, t, t + d + 0.03, env(t, d, v, to));
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  }
  function hiss(t, d, v, f, ty = 'highpass', to = out, q = 1) {
    t = max(t, ac.currentTime);
    const s = ac.createBufferSource();
    s.buffer = nbuf;
    s.loop = true;
    s.connect(filt(ty, f, q, env(t, d, v, to)));
    s.start(t, Math.random() * 0.5);
    s.stop(t + d + 0.03);
  }
  /* cue and feedback sounds, louder than the band */
  const blip = (m, t, v = 0.22, d = 0.16) => {
    tone(hz(m), t, d, v * 0.8, 'square');
    tone(hz(m + 12), t, d * 0.7, v * 0.4, 'sine');
  };
  const crack = (t) => {
    hiss(t, 0.05, 0.5, 2400);
    tone(900, t, 0.09, 0.35, 'square', 240);
    tone(220, t, 0.12, 0.4, 'triangle', 90);
  };
  const thud = (t) => {
    tone(130, t, 0.2, 0.45, 'sine', 50);
    hiss(t, 0.08, 0.15, 500, 'lowpass');
  };
  const whiff = (t) => hiss(t, 0.12, 0.1, 900, 'bandpass'),
    oops = (t) => {
      tone(230, t, 0.12, 0.18, 'sawtooth', 160);
      tone(170, t + 0.1, 0.2, 0.18, 'sawtooth', 90);
    };
  const shine = (t) => [84, 88, 91].forEach((m, i) => tone(hz(m), t + i * 0.035, 0.14, 0.07, 'sine'));
  const clapS = (t) => {
    hiss(t, 0.03, 0.2, 1200, 'bandpass');
    hiss(t + 0.018, 0.1, 0.3, 1300, 'bandpass');
  };
  const kickS = (t, v = 0.6) => tone(150, t, 0.17, v, 'sine', 42);

  const rimS = (t, v = 1) => {
    tone(1750, t, 0.03, 0.16 * v, 'triangle', 1500, B.d);
    hiss(t, 0.02, 0.1 * v, 2500, 'bandpass', B.d);
  };

  /* ---------- songs: written from a style, a key, two chord loops and a motif ---------- */
  const SC = {
      maj: [0, 2, 4, 5, 7, 9, 11],
      min: [0, 2, 3, 5, 7, 8, 10],
      dor: [0, 2, 3, 5, 7, 9, 10],
      mix: [0, 2, 4, 5, 7, 9, 10],
    },
    PENT = { maj: [0, 2, 4, 7, 9], mix: [0, 2, 4, 7, 9], min: [0, 3, 5, 7, 10], dor: [0, 3, 5, 7, 10] };
  function rng(s) {
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (R, a) => a[Math.floor(R() * a.length)];
  const CELL = {
      str: ['x---x---x-x-x---', 'x-x-x---x---x-x-', 'x---x-x-x---x---', 'x-x-x-x-x---x---'],
      syn: ['x--x--x-x--x--x-', 'x--x--x---x-x---', '..x-x--x--x-x---', 'x-xx-x--x--x----'],
      lat: ['x--x--x---x-x---', '..x-x--x-x--x-x-', 'x-x--x-x..x-x---', 'x--x-x--x--x-x--'],
      run: ['x-x-x-x-x-x-x-x-', 'x-xxx-x-x-x-x---', 'x---x-xxx-x-x-x-', 'x-x-xxx-x---x-x-'],
    },
    ENDC = ['x---x---x-------', 'x-x-x---x-------', 'x--x--x---------'];
  /* drums: x hit, g ghost, o open hat. bass: 0 root, 3 third, 5 fifth, 7 seventh, 8 octave, - hold */
  const STY = {
    reggae: {
      k: '........x.......',
      k2: '........x..x....',
      s: '........x.......',
      sn: 'rim',
      h: 'x.xxx.xxx.xxx.xx',
      bass: '0..0..3.5..3....',
      bk: 'sub',
      comp: '....x.x.....x.x.',
      ck: 'organ',
      lead: 'clar',
      cell: 'syn',
      sw: 0.22,
      pad: 0,
    },
    lofi: {
      k: 'x......x..x.....',
      k2: 'x..x...x..x.....',
      s: '....x.......x..g',
      h: 'x.x.x.x.x.x.x.x.',
      bass: '0-----..0.5-..3.',
      bk: 'sub',
      comp: 'x-----..x---..x.',
      ck: 'ep',
      lead: 'bell',
      cell: 'syn',
      sw: 0.28,
      sev: 1,
      pad: 'pad',
    },
    barn: {
      k: 'x.......x.......',
      k2: 'x.......x...x...',
      s: '....x..g....x.g.',
      h: '..x...x...x...x.',
      bass: '0...5...0...5.7.',
      bk: 'gtr',
      comp: '..x...x...x...x.',
      ck: 'clav',
      lead: 'gtr',
      cell: 'run',
      pad: 0,
    },
    march: {
      k: 'x...x...x...x...',
      s: 'g.ggx.ggg.ggx.xx',
      h: '....x.......x...',
      bass: '0...5...0...5...',
      bk: 'gtr',
      comp: '..x...x...x...x.',
      ck: 'piano',
      lead: 'flute',
      cell: 'str',
      pad: 0,
    },
    box: {
      k: 'x.......x.......',
      s: '....x.......x...',
      sn: 'rim',
      h: '................',
      p: [['shk', 'x...x...x...x...']],
      bass: '0-------5-------',
      bk: 'sub',
      comp: 'x---x---x---x---',
      ck: 'piano',
      lead: 'bell',
      cell: 'str',
      pad: 'pad',
    },
    tech: {
      k: 'x...x...x...x...',
      s: '....x.......x...',
      sn: 'clap',
      h: '..o...o...o...o.',
      p: [['shk', 'xxxxxxxxxxxxxxxx']],
      bass: '..00..0...00..08',
      bk: 'acid',
      comp: 'x..x..x.........',
      ck: 'sq',
      lead: 'saw',
      cell: 'run',
      pad: 'pad',
      arp: 'saw',
    },
    samba: {
      k: 'x..xx..xx..xx..x',
      s: 'x.x..x.x.x..x.x.',
      sn: 'rim',
      h: 'x.xxx.xxx.xxx.xx',
      p: [
        ['cgh', '..x..x....x..x..'],
        ['cgl', '......xx......xx'],
      ],
      bass: '0..58..50..58..5',
      bk: 'sub',
      comp: 'x.x..x.x.x..x.x.',
      ck: 'piano',
      lead: 'marim',
      cell: 'lat',
      pad: 'str2',
    },
    funk: {
      k: 'x..x......x..x..',
      k2: 'x..x..x...x..x..',
      s: '....x..g.g..x..g',
      h: 'x.xxx.x.x.xxx.o.',
      bass: '0..0..8.0.7.5.7.',
      bk: 'slap',
      comp: '..x...xx..x...x.',
      ck: 'clav',
      lead: 'brass',
      cell: 'syn',
      sw: 0.14,
      sev: 1,
      pad: 'str2',
    },
    disco: {
      k: 'x...x...x...x...',
      s: '....x.......x...',
      sn: 'clap',
      h: 'x.o.x.o.x.o.x.o.',
      bass: '0.8.0.8.0.8.5.8.',
      bk: 'saw',
      comp: 'x..x..x...x..x..',
      ck: 'ep',
      lead: 'flute',
      cell: 'syn',
      sev: 1,
      pad: 'str2',
      arp: 'saw',
    },
    house: {
      k: 'x...x...x...x...',
      s: '....x.......x...',
      sn: 'clap',
      h: '..o...o...o...o.',
      p: [['shk', 'x.xxx.xxx.xxx.xx']],
      bass: '..0..0.0..0..0.8',
      bk: 'acid',
      comp: 'x..x..x..x..x.x.',
      ck: 'piano',
      lead: 'saw',
      cell: 'syn',
      sev: 1,
      pad: 'pad',
      arp: 'saw',
    },
    brk: {
      k: 'x.....x...x.....',
      k2: 'x..x......xx....',
      s: '....x..g.g..x..g',
      h: 'x.x.x.x.x.x.x.o.',
      p: [['shk', 'xxxxxxxxxxxxxxxx']],
      bass: '0-----0---3-5---',
      bk: 'reese',
      comp: 'x-----x-------x-',
      ck: 'ep',
      lead: 'bell',
      cell: 'syn',
      sw: 0.1,
      sev: 1,
      pad: 'pad',
    },
    ska: {
      k: 'x.......x.......',
      k2: 'x.....x.x.......',
      s: '....x.......x...',
      h: 'x.x.x.x.x.x.x.x.',
      bass: '0.0.3.3.5.5.3.5.',
      bk: 'gtr',
      comp: '..x...x...x...x.',
      ck: 'organ',
      lead: 'brass',
      cell: 'str',
      pad: 0,
    },
    bossa: {
      k: 'x..x....x..x....',
      s: 'x..x..x...x..x..',
      sn: 'rim',
      h: 'x.x.x.x.x.x.x.x.',
      p: [['shk', 'x.xxx.xxx.xxx.xx']],
      bass: '0-----5.5-----8.',
      bk: 'sub',
      comp: 'x..x..x...x..x..',
      ck: 'ep',
      lead: 'flute',
      cell: 'lat',
      sev: 1,
      pad: 'str2',
    },
    chip: {
      k: 'x...x...x...x...',
      k2: 'x...x..xx...x...',
      s: '....x.......x.g.',
      h: 'x.x.x.x.x.x.xxx.',
      bass: '0.0.8.0.0.0.8.5.',
      bk: 'chip',
      comp: '..x...x...x...x.',
      ck: 'sq',
      lead: 'chip',
      cell: 'run',
      pad: 0,
      arp: 'chip',
    },
    rock: {
      k: 'x.x...x.x.x...x.',
      k2: 'x.....x.x.x.....',
      s: '....x.......x...',
      h: 'x.x.x.x.x.x.x.x.',
      bass: '0.0.0.0.0.0.0.5.',
      bk: 'gtr',
      comp: 'x-----x-x---x-x-',
      ck: 'gtr',
      lead: 'gtr',
      cell: 'str',
      pad: 'pad',
    },
    swing: {
      k: 'x...x...x...x...',
      s: '....x.......x..g',
      sn: 'clap',
      h: 'x.xxx.xxx.xxx.xx',
      bass: 'walk',
      bk: 'sub',
      comp: '..x...x...x..x..',
      ck: 'piano',
      lead: 'clar',
      cell: 'syn',
      sw: 0.3,
      sev: 1,
      pad: 0,
    },
    latin: {
      k: 'x..x...xx..x...x',
      s: 'x..x..x...x.x...',
      sn: 'rim',
      h: 'x.x.x.x.x.x.x.x.',
      p: [
        ['cgh', '..x..x....x..x..'],
        ['cgl', '......xx......xx'],
        ['cow', 'x...x...x...x...'],
      ],
      bass: '0..5--..0..5--8.',
      bk: 'sub',
      comp: 'x.xx.xx.x.xx.xx.',
      ck: 'piano',
      lead: 'brass',
      cell: 'lat',
      pad: 'str2',
    },
    synth: {
      k: 'x...x...x...x...',
      s: '....x.......x...',
      sn: 'gate',
      h: '..x...x...x...x.',
      bass: '0.0.8.0.0.0.8.0.',
      bk: 'saw',
      comp: 'x-------x-------',
      ck: 'pad',
      lead: 'saw',
      cell: 'str',
      pad: 'pad',
      arp: 'saw',
    },
  };
  const cells = (s) => {
    const a = [];
    for (let i = 0; i < s.length; i++)
      if (s[i] !== '.' && s[i] !== '-') {
        let j = i + 1;
        while (j < s.length && s[j] === '-') j++;
        a.push({ s: i, len: j - i, c: s[i] });
      }
    return a;
  };
  const cache = {},
    LOUD = {
      swing: 0.422,
      bossa: 0.492,
      latin: 0.396,
      brk: 0.421,
      ska: 0.493,
      lofi: 0.615,
      reggae: 0.678,
      funk: 0.449,
      disco: 0.417,
      chip: 0.374,
      barn: 0.572,
      march: 0.438,
      box: 0.528,
      synth: 0.439,
      samba: 0.423,
      house: 0.39,
      rock: 0.375,
      tech: 0.434,
    };
  function compile(id, L) {
    // L:[name,style,root,scale,bpm,A,B]
    if (cache[id]) return cache[id];
    const y = STY[L[1]],
      root = L[2],
      sc = SC[L[3]],
      R = rng([...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)),
      N = 32;
    const dm = (d, o = 0) => root + o + 12 * Math.floor(d / 7) + sc[((d % 7) + 7) % 7],
      ev = Array.from({ length: N * 16 + 17 }, () => []),
      pr = Array.from({ length: 64 }, () => []);
    const loopA = [...L[5], ...L[5]],
      loopB = [...L[6], ...L[6]];
    loopA[7] = 4;
    const sec = (b) => (b < 8 ? 'A' : b < 16 ? 'B' : b < 20 ? 'K' : b < 24 ? 'A2' : 'F'),
      chord = (b) => (b < 8 ? loopA[b] : b < 16 ? loopB[b - 8] : b < 20 ? L[6][b - 16] : b < 24 ? L[5][b - 20] : loopA[b - 24]);
    const voice = (d, n) =>
      Array.from({ length: n }, (_, i) => {
        let m = dm(d + i * 2);
        while (m < 57) m += 12;
        while (m >= 69) m -= 12;
        return m;
      }).sort((a, b) => a - b);
    const theme = (loop, hi) => {
      const c = [pick(R, CELL[y.cell]), pick(R, CELL[y.cell])],
        e = pick(R, ENDC),
        walk = c.map((q) => cells(q).map(() => pick(R, [-2, -1, -1, 1, 1, 1, 2]))),
        bars = [];
      let p = hi ? 11 : 7;
      for (let b = 0; b < 8; b++) {
        const q = b % 4,
          ce = q === 3 ? e : c[q === 1 ? 1 : 0],
          wk = q === 3 ? [-1, -1, -1] : walk[q === 1 ? 1 : 0],
          ch = loop[b];
        const snap = (x) => {
          let z = x,
            s = 9;
          for (let i = x - 3; i <= x + 3; i++) {
            const m = (((i - ch) % 7) + 7) % 7;
            if ((m === 0 || m === 2 || m === 4) && abs(i - x) < s) {
              s = abs(i - x);
              z = i;
            }
          }
          return z;
        };
        p = snap(p);
        const bar = cells(ce).map((n, i) => {
          if (i) p += wk[i % wk.length];
          if (p > (hi ? 16 : 13)) p -= 3;
          if (p < (hi ? 7 : 4)) p += 3;
          if (n.s % 4 === 0 || n.len > 2) p = snap(p);
          let d = p;
          if (b === 7 && n.len > 4) d = p = Math.round(p / 7) * 7;
          return { s: n.s, len: n.len, d };
        });
        bars.push(bar);
      }
      return bars;
    };
    const tA = theme(loopA, false),
      tB = theme(loopB, true);
    let lift = 0;
    const add = (st, ...a) => {
      if (st >= 0 && st < ev.length) ev[st].push(a);
    };
    const groove = (put, b, ch, q) => {
      // one bar of band. q: what plays
      const o = b * 16,
        cy = voice(ch, y.sev ? 4 : 3).map((m) => m + lift);
      if (q.dr) {
        [...((b % 2 && y.k2) || y.k)].forEach((c, i) => c === 'x' && put(o + i, 'kick', 1));
        [...y.s].forEach((c, i) => c !== '.' && put(o + i, c === 'g' ? 'snare' : y.sn || 'snare', c === 'g' ? 0.22 : 1));
        if (q.p) (y.p || []).forEach(([n, s]) => [...s].forEach((c, i) => c === 'x' && put(o + i, n, i % 4 ? 0.7 : 1)));
      }
      if (q.h) [...y.h].forEach((c, i) => c !== '.' && put(o + i, c === 'o' ? 'ohat' : 'hat', i % 4 === 0 ? 1 : 0.7));
      if (q.b) {
        if (y.bass === 'walk') {
          const nx = chord(min(N - 1, b + 1));
          [ch, ch + 2, ch + 4].forEach((d, i) => put(o + i * 4, 'bass', dm(d, -12) + lift, 3.4, y.bk));
          put(o + 12, 'bass', dm(nx + (nx > ch ? -1 : 1), -12) + lift, 3.4, y.bk);
        } else
          cells(y.bass).forEach((n) => {
            const d = { 0: 0, 3: 2, 5: 4, 7: 6, 8: 7 }[n.c];
            let m = dm(ch + d, -12) + lift;
            if (m > root + 7) m -= 12;
            put(o + n.s, 'bass', m, max(1.6, n.len * 0.92), y.bk);
          });
      }
      if (q.c)
        cells(y.comp).forEach((n, i, a) => {
          const len = y.comp.includes('-') ? n.len : min(3, (a[i + 1]?.s ?? 16) - n.s);
          if (L[1] === 'latin' && y.ck === 'piano') put(o + n.s, 'chord', i % 2 ? [cy[0]] : cy.slice(1), 1, 'piano', 1.15);
          else put(o + n.s, 'chord', cy, len, y.ck, q.c);
        });
      if (q.pad && y.pad) put(o, 'chord', cy, 15.5, y.pad, q.pad);
      if (q.arp && y.arp) {
        const st = y.arp === 'chip' ? 1 : 2;
        for (let i = 0; i < 16; i += st) {
          const k = (i / st) % (cy.length * 2 - 2),
            j = k < cy.length ? k : cy.length * 2 - 2 - k;
          put(o + i, 'arp', cy[j] + 12, y.arp, i % 4 ? 0.75 : 1);
        }
      }
    };
    for (let b = 0; b < N; b++) {
      const s = sec(b),
        ch = chord(b),
        K = s === 'K';
      if (b === 24) lift = 2;
      groove(add, b, ch, {
        dr: !K,
        p: s !== 'A' || b > 3,
        h: 1,
        b: !K || b > 17,
        c: K ? 0 : s === 'A' && b < 4 ? 0.8 : 1,
        pad: K ? 1.6 : s === 'B' || s === 'F' ? 1 : 0.0,
        arp: K || s === 'B' || s === 'F',
      });
      if (K) {
        [0, 8].forEach((i) => add(b * 16 + i, 'kick', 0.7));
        add(b * 16 + 4, 'rim', 1);
        add(b * 16 + 12, 'rim', 1);
      }
      const T = s === 'B' ? tB[b - 8] : s === 'K' ? null : tA[b < 8 ? b : b < 24 ? b - 20 : b - 24];
      if (T && !id.startsWith('dash'))
        T.forEach((n) => {
          const m = dm(n.d, 12) + lift,
            soft = s === 'A' && b < 4 ? 0.75 : 1;
          add(b * 16 + n.s, 'lead', m, n.len, y.lead, soft);
          if (s === 'F') add(b * 16 + n.s, 'lead', dm(n.d - 2, 12) + lift, n.len, y.lead, 0.5);
          if (s === 'F' && n.s === 0) add(b * 16, 'lead', m + 12, 2, 'bell', 0.35);
        });
      if (b % 4 === 3 && b !== 31) {
        if (b === 19) {
          for (let i = 0; i < 16; i++) add(b * 16 + i, 'snare', 0.15 + i * 0.05);
          add(b * 16, 'rise', 16);
        } else if (b % 8 === 7) [12, 13, 14, 15].forEach((i, k) => add(b * 16 + i, 'tom', [260, 220, 170, 130][k], 0.8));
        else [13, 14, 15].forEach((i, k) => add(b * 16 + i, 'snare', 0.35 + k * 0.2));
      }
      if (b % 8 === 0 || b === 20) add(b * 16, 'crash', 1);
    }
    /* ----- the big sound: layers on top of the tune. They are only there to be heard, the steps come from the lists above ----- */
    const xt = Array.from({ length: N * 16 + 17 }, () => []),
      xa = (st, ...a) => xt[st].push(a),
      S = L[1],
      EL = 'tech house disco synth brk chip'.includes(S),
      HORN = 'funk ska latin samba swing reggae'.includes(S),
      CALM = 'bossa lofi box'.includes(S);
    for (let b = 0; b < N; b++) {
      const s = sec(b),
        o = b * 16,
        up = b >= 24 ? 2 : 0,
        cy = voice(chord(b), 3).map((m) => m + up),
        top = cy[2] + 12,
        F = s === 'F',
        hot = F || s === 'B',
        late = b % 4 === 3;
      if ((b && b % 8 === 0 && b !== 16) || b === 20) xa(o, 'boom', CALM ? 0.4 : 0.85);
      if ((b === 7 || b === 23) && !CALM) xa(o, 'rise', 16);
      if (hot && S !== 'chip') xa(o, 'chord', [cy[1] + 12, top], 15.5, 'str2', CALM ? 0.6 : 0.85);
      if (!CALM && (F || s === 'A2')) {
        for (const i of [4, 12]) xa(o + i, 'clap', 0.6);
        for (let i = 2; i < 16; i += 4) if (y.h[i] !== 'o') xa(o + i, 'ohat', F ? 0.7 : 0.45);
      }
      if (F && !CALM) for (let i = 0; i < 16; i += 2) xa(o + i, 'ride', i % 4 ? 0.6 : 1);
      if (EL && S !== 'chip' && hot)
        [...(late ? 'x..x..x.x.x.x.x.' : 'x..x..x...x.x...')].forEach(
          (c, i) =>
            c === 'x' &&
            xa(
              o + i,
              'chord',
              cy.map((m) => m + 12),
              2,
              'sq',
              F ? 0.95 : 0.7,
            ),
        );
      if (EL && (s === 'A2' || (s === 'A' && b > 3)))
        for (let i = 0; i < 16; i += S === 'chip' ? 1 : 2)
          xa(
            o + i,
            'arp',
            cy[[0, 1, 2, 1][(i >> (S === 'chip' ? 0 : 1)) % 4]] + 12,
            S === 'chip' ? 'chip' : 'saw',
            i % 4 ? 0.5 : 0.75,
          );
      if (HORN && hot)
        [...(late ? 'x..x..x.x.......' : 'x..x............')].forEach(
          (c, i) => c === 'x' && cy.forEach((m) => xa(o + i, 'lead', m, i === 8 ? 3 : 1.6, 'brass', F ? 0.55 : 0.42)),
        );
      if (S === 'rock' && hot) xa(o, 'chord', [cy[0] + 12], 15.5, 'gtr', 0.7);
      if (S === 'swing' || S === 'barn' || S === 'march')
        if (F)
          for (const i of [0, 8])
            xa(
              o + i,
              'chord',
              cy.map((m) => m - 12),
              6,
              'organ',
              0.5,
            );
      if (s === 'K') {
        xa(
          o,
          'chord',
          cy.map((m) => m - 12),
          15.5,
          'pad',
          0.9,
        );
        tA[b - 16].forEach((n, i) => n.s % 4 === 0 && xa(o + n.s, 'lead', dm(n.d, 12), 4, S === 'chip' ? 'chip' : 'bell', 0.5));
      }
      if (CALM && hot) for (const i of [6, 14]) xa(o + i, 'lead', top + (i > 8 ? 0 : -0), 2, 'bell', 0.22);
    }
    xa(N * 16, 'boom', CALM ? 0.4 : 0.9);
    const e = N * 16;
    add(e, 'crash', 1);
    add(e, 'kick', 1);
    add(
      e,
      'chord',
      voice(0, 3).map((m) => m + lift),
      10,
      y.pad || y.ck,
      2,
    );
    add(
      e,
      'chord',
      voice(0, 3).map((m) => m + lift),
      6,
      y.ck,
      1.3,
    );
    add(e, 'bass', dm(0, -12) + lift, 8, y.bk);
    lift = 0;
    for (let b = 0; b < 4; b++) groove((s, ...a) => pr[s].push(a), b, L[5][b], { dr: 1, h: 1, b: 1, c: 0.5 });
    const tune = [tA, tB].flat(2).map((n) => dm(n.d, 12));
    return (cache[id] = {
      id,
      xt,
      bk: {
        set: CALM || S === 'samba' || S === 'reggae' ? 'soft' : EL || S === 'rock' ? 'big' : 'live',
        duck: { tech: 0.62, house: 0.62, disco: 0.5, synth: 0.55, brk: 0.34, chip: 0.3, rock: 0.2 }[S] ?? 0.12,
        sweep: { tech: 4, house: 4, synth: 4, disco: 3 }[S] || 0,
        room: { box: 2.2, lofi: 1.9, synth: 2.1, bossa: 1.7 }[S] || 1.35,
        v: LOUD[S] || 0.5,
      },
      ev,
      pr,
      sw: y.sw || 0,
      root,
      pent: PENT[L[3]],
      tune,
      bars: N,
    });
  }
  /* weights for the tempo and phase candidates, fitted on 56 songs with known beats */
  /* ---------- your own song: find its beats ----------
   1. Onset strength: log spectrum in 40 bands, positive change against a frequency-smoothed past (SuperFlux idea).
   2. Tempo candidates from autocorrelation at 1, 2, 4 and 8 beats.
   3. Each candidate is fitted as one steady grid over the whole song, tempo and phase together.
   4. If the song drifts, dynamic programming (Ellis 2007) follows it beat by beat instead. */
  /* ---------- the band: plays the built-in tunes and the title songs ----------
   Nothing of this happens while you play. A tune is made ahead of time in a background thread, piece by piece, and the game only plays the recording.
   Every different note is made once and used again wherever it comes back, so there is room for big sounds on a small phone.
   This function runs in a worker, so it may not use anything from outside itself */
  function BAND(sr) {
    const PI = Math.PI,
      TAU = 2 * PI,
      abs = Math.abs,
      min = Math.min,
      max = Math.max,
      exp = Math.exp,
      clamp = (x, a, b) => (x < a ? a : x > b ? b : x),
      F32 = Float32Array,
      hz = (m) => 440 * 2 ** ((m - 69) / 12);
    let sd = 1;
    const rnd = () => {
      sd = (sd + 0x6d2b79f5) | 0;
      let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // one wave in many versions: high notes use one with fewer overtones, so that nothing whistles
    const TS = 2048,
      SIN = new F32(TS + 1);
    for (let i = 0; i <= TS; i++) SIN[i] = Math.sin((TAU * i) / TS);
    const waves = (amp) => {
      const T = [];
      for (let k = 0; k < 11; k++) {
        const H = max(1, 1024 >> k),
          t = new F32(TS + 1);
        for (let h = 1; h <= H; h++) {
          const a = amp(h);
          if (!a) continue;
          const soft = a * (H > 8 ? 1 - (0.5 * h) / H : 1);
          for (let i = 0; i < TS; i++) t[i] += soft * SIN[(i * h) & (TS - 1)];
        }
        t[TS] = t[0];
        T.push(t);
      }
      return T;
    };
    const WV = {};
    const wave = (k) =>
      (WV[k] ||=
        k === 'sin'
          ? null
          : waves(
              {
                saw: (h) => 0.6 / h,
                sqr: (h) => (h & 1 ? 0.8 / h : 0),
                tri: (h) => (h & 1 ? (0.8 * (h & 2 ? -1 : 1)) / h / h : 0),
                pul: (h) => (0.75 * Math.sin(PI * h * 0.25)) / h,
                org: (h) => [0, 0.5, 0.42, 0.3, 0.2, 0, 0.12, 0, 0.14][h] || 0,
              }[k],
            ));
    const table = (k, f) => (k === 'sin' ? SIN : wave(k)[clamp(Math.ceil(Math.log2((f * 2.3 * 1024) / sr)), 0, 10)]);
    /* adds one oscillator to o. e(t) is its loudness, p(t) an optional bend: both are looked up every 32 samples */
    function osc(o, k, f, e, { ph = rnd(), p = null, a = 1, from = 0 } = {}) {
      const T = table(k, f),
        n = o.length;
      let x = ph * TS,
        st = (f * TS) / sr,
        g = e(0) * a;
      for (let i = from; i < n;) {
        const z = min(n, i + 32),
          t = (z - from) / sr,
          g2 = e(t) * a,
          d = (g2 - g) / (z - i);
        if (p) st = (f * p(t) * TS) / sr;
        for (; i < z; i++) {
          const j = x | 0;
          o[i] += (T[j] + (T[j + 1] - T[j]) * (x - j)) * g;
          g += d;
          x += st;
          if (x >= TS) x -= TS;
        }
        g = g2;
      }
    }
    /* a clean two-pole filter that can move. c(t): how high it is open */
    function filt(o, ty, c, q = 0.7) {
      let a = 0,
        b = 0;
      const n = o.length;
      for (let i = 0; i < n;) {
        const z = min(n, i + 32),
          g = Math.tan(PI * min(0.45, (typeof c === 'number' ? c : c(i / sr)) / sr)),
          k = 1 / q,
          a1 = 1 / (1 + g * (g + k)),
          a2 = g * a1,
          a3 = g * a2;
        for (; i < z; i++) {
          const v = o[i] - b,
            x = a1 * a + a2 * v,
            y = b + a2 * a + a3 * v;
          a = 2 * x - a;
          b = 2 * y - b;
          o[i] = ty === 'lp' ? y : ty === 'hp' ? o[i] - k * x - y : x * k;
        }
      }
      return o;
    }
    const noise = (o, e) => {
        for (let i = 0, n = o.length; i < n; i++) o[i] += (rnd() * 2 - 1) * e(i / sr);
        return o;
      },
      drive = (o, g, v = 1) => {
        const w = v / Math.tanh(max(0.4, g) * 0.8);
        for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * g) * w;
        return o;
      },
      gain = (o, e) => {
        for (let i = 0, n = o.length; i < n; i++) o[i] *= e(i / sr);
        return o;
      },
      N = (s) => new F32(Math.ceil(s * sr));
    const pluck =
        (d, at = 0.002) =>
        (t) =>
          (t < at ? t / at : 1) * exp((-max(0, t - at) * 4.6) / d),
      held =
        (d, a = 0.01, r = 0.09, s = 0.75) =>
        (t) =>
          (t < a ? t / a : s + (1 - s) * exp(-(t - a) * 5)) * (t > d ? exp((-(t - d) * 4.6) / r) : 1);
    const vib = (d, amt = 0.007, sp = 5.6) =>
      d < 0.24 ? null : (t) => 1 + amt * clamp((t - 0.14) * 5, 0, 1) * Math.sin(TAU * sp * t);
    const out = (l, r, x = {}) => ({ l, r: r || l, ...x });
    /* many saws next to each other, a bit out of tune, from left to right */
    function wide(f, len, e, { n = 5, det = 13, w = 1, p = null, k = 'saw' } = {}) {
      const l = N(len),
        r = N(len);
      for (let i = 0; i < n; i++) {
        const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0,
          m = N(len),
          fr = f * 2 ** ((u * abs(u) ** 0.4 * det) / 1200),
          g = (i === n >> 1 ? 1 : 0.72) / Math.sqrt(n);
        osc(m, k, fr, () => g, { p });
        const a = ((u * w + 1) * PI) / 4,
          gl = Math.cos(a) * 1.3,
          gr = Math.sin(a) * 1.3;
        for (let j = 0; j < m.length; j++) {
          l[j] += m[j] * gl;
          r[j] += m[j] * gr;
        }
      }
      gain(l, e);
      gain(r, e);
      return [l, r];
    }
    const both = ([l, r], f) => {
      f(l);
      f(r);
      return [l, r];
    };
    // a struck string: every overtone dies out at its own pace
    function string(f, len, d, bright, at = 0.0015) {
      const o = N(len);
      for (let h = 1; h <= 9; h++) {
        const fh = f * h * Math.sqrt(1 + 0.0004 * h * h);
        if (fh > sr * 0.42) break;
        osc(o, 'sin', fh, pluck(d / (1 + 0.32 * (h - 1)), at), { a: bright ** (h - 1) / (1 + 0.22 * h), ph: 0 });
      }
      return o;
    }

    /* ----- drums. Y is the character of the set: big, soft or live ----- */
    const metal = (d, hp, v, n = 0.55) => {
      const o = N(d * 1.25);
      for (const f of [2053, 3063, 3694, 4577, 5402, 8003]) osc(o, 'sqr', f, pluck(d, 0.0008), { a: 0.13 });
      noise(o, (t) => n * pluck(d, 0.0008)(t));
      filt(o, 'hp', hp, 0.8);
      filt(o, 'hp', hp * 0.8, 0.7);
      return gain(o, () => v);
    };
    const D = {
      kick(Y) {
        const big = Y === 'big',
          soft = Y === 'soft',
          o = N(big ? 0.42 : soft ? 0.3 : 0.3),
          f0 = big ? 47 : soft ? 50 : 54,
          sw = big ? 230 : soft ? 90 : 190;
        let ph = 0;
        for (let i = 0; i < o.length; i++) {
          const t = i / sr;
          ph += (f0 + sw * exp(-t / 0.011) + (big ? 85 : 45) * exp(-t / 0.045)) / sr;
          o[i] = Math.sin(TAU * ph) * (t < 0.0012 ? t / 0.0012 : 1) * exp(-max(0, t - (big ? 0.09 : 0.03)) * (big ? 13 : 17));
        }
        noise(o, (t) => (soft ? 0.08 : 0.34) * exp(-t / 0.0022));
        if (!soft) drive(o, big ? 2.1 : 1.7, 0.86);
        filt(o, 'lp', soft ? 3200 : 9000);
        return out(o, 0, { g: soft ? 0.72 : big ? 0.76 : 0.88 });
      },
      snare(Y) {
        const soft = Y === 'soft',
          o = N(0.34),
          b = N(0.34);
        noise(o, (t) => (soft ? 0.5 : 0.85) * (exp(-t / (soft ? 0.035 : 0.055)) + 0.12 * exp(-t / 0.13)));
        filt(o, 'hp', soft ? 1500 : 1050, 0.8);
        filt(o, 'lp', 9800);
        osc(b, 'sin', soft ? 205 : 188, pluck(0.15, 0.0008), { a: 0.75, ph: 0, p: (t) => 1 + 0.55 * exp(-t / 0.011) });
        osc(b, 'tri', 333, pluck(0.09, 0.0008), { a: 0.34, ph: 0 });
        for (let i = 0; i < o.length; i++) o[i] = o[i] * 0.62 + b[i];
        if (!soft) drive(o, 1.7, 0.8);
        return out(o, 0, { g: soft ? 0.42 : 0.62, rv: 0.16 });
      },
      gate() {
        const o = N(0.5);
        noise(o, (t) => 0.9 * (t < 0.17 ? 0.85 + 0.15 * exp(-t / 0.02) : exp(-(t - 0.17) / 0.03)));
        filt(o, 'hp', 650);
        filt(o, 'lp', 7200);
        const b = N(0.5);
        osc(b, 'sin', 172, pluck(0.24, 0.0008), { a: 0.9, ph: 0, p: (t) => 1 + 0.6 * exp(-t / 0.014) });
        for (let i = 0; i < o.length; i++) o[i] = o[i] * 0.6 + b[i];
        drive(o, 1.9, 0.8);
        return out(o, 0, { g: 0.66, rv: 0.34 });
      },
      clap() {
        const m = () => {
          const o = N(0.4);
          noise(o, (t) => {
            let v = 0;
            for (const q of [0, 0.0095, 0.021]) if (t >= q) v += exp(-(t - q) / 0.0045);
            return 0.8 * (v + (t > 0.029 ? 0.75 * exp(-(t - 0.029) / 0.062) : 0));
          });
          filt(o, 'bp', 1350, 0.75);
          filt(o, 'hp', 620);
          return drive(o, 2.4, 0.75);
        };
        return out(m(), m(), { g: 0.6, rv: 0.2 });
      },
      hat(Y) {
        return out(metal(Y === 'soft' ? 0.045 : 0.05, 7600, 1), 0, { g: 0.3, pan: 0.28 });
      },
      ohat() {
        return out(metal(0.26, 7000, 1), metal(0.26, 7100, 1), { g: 0.27 });
      },
      ride() {
        return out(metal(0.5, 5200, 1, 0.2), metal(0.5, 5300, 1, 0.2), { g: 0.13 });
      },
      shk() {
        const o = N(0.09);
        noise(o, (t) => (t < 0.014 ? t / 0.014 : exp(-(t - 0.014) / 0.02)));
        filt(o, 'bp', 6300, 0.9);
        return out(o, 0, { g: 0.3, pan: -0.42 });
      },
      rim() {
        const o = N(0.09);
        osc(o, 'tri', 1720, pluck(0.05, 0.0004), { a: 0.8, ph: 0 });
        osc(o, 'sin', 820, pluck(0.035, 0.0004), { a: 0.5, ph: 0 });
        noise(o, (t) => 0.35 * exp(-t / 0.004));
        filt(o, 'hp', 500);
        return out(o, 0, { g: 0.42, pan: 0.12, rv: 0.16 });
      },
      cow() {
        const o = N(0.3);
        osc(o, 'sqr', 562, pluck(0.2, 0.0008), { a: 0.4 });
        osc(o, 'sqr', 845, pluck(0.16, 0.0008), { a: 0.35 });
        filt(o, 'bp', 1300, 0.8);
        return out(o, 0, { g: 0.24, pan: 0.35, rv: 0.08 });
      },
      cgh() {
        const o = N(0.26);
        osc(o, 'sin', 335, pluck(0.17, 0.001), { ph: 0, p: (t) => 1 + 0.12 * exp(-t / 0.02) });
        noise(o, (t) => 0.22 * exp(-t / 0.004));
        return out(o, 0, { g: 0.42, pan: 0.36, rv: 0.12 });
      },
      cgl() {
        const o = N(0.36);
        osc(o, 'sin', 214, pluck(0.26, 0.001), { ph: 0, p: (t) => 1 + 0.14 * exp(-t / 0.025) });
        noise(o, (t) => 0.18 * exp(-t / 0.005));
        return out(o, 0, { g: 0.48, pan: 0.2, rv: 0.12 });
      },
      tom(Y, f) {
        const o = N(0.5);
        osc(o, 'sin', f * 0.62, pluck(0.42, 0.001), { ph: 0, p: (t) => 1 + 0.75 * exp(-t / 0.05) });
        noise(o, (t) => 0.25 * exp(-t / 0.007));
        drive(o, 1.6, 0.9);
        return out(o, 0, { g: 0.6, pan: clamp((f - 190) / 110, -0.7, 0.7), rv: 0.16 });
      },
      crash() {
        const m = () => {
          const o = N(2.3);
          for (const f of [2411, 3203, 4120, 5333, 6777, 8841])
            osc(o, 'sqr', f * (1 + 0.03 * rnd()), (t) => 0.05 * exp(-t / 0.5));
          noise(o, (t) => 0.62 * exp(-t / 0.42) + 0.3 * exp(-t / 0.05));
          return filt(o, 'hp', 3600);
        };
        return out(m(), m(), { g: 0.27, rv: 0.1 });
      },
      boom() {
        const o = N(1.5);
        let ph = 0;
        for (let i = 0; i < o.length; i++) {
          const t = i / sr;
          ph += (33 + 95 * exp(-t / 0.13)) / sr;
          o[i] = Math.sin(TAU * ph) * exp(-t / 0.42);
        }
        drive(o, 1.6, 0.9);
        return out(o, 0, { g: 0.36 });
      },
    };
    /* a sweep that climbs into the next part */
    function rise(d) {
      const m = (s) => {
        const o = N(d + 0.03);
        noise(o, (t) => 0.8 * (t / d) ** 2.2 * (t > d ? 0 : 1));
        filt(o, 'bp', (t) => 380 * (9500 / 380) ** (t / d), 1.1);
        osc(o, 'saw', s, (t) => (t > d ? 0 : 0.13 * (t / d) ** 2), { p: (t) => 2 ** (2 * min(1, t / d)) });
        return filt(o, 'hp', 300);
      };
      return out(m(110), m(110.9), { g: 0.34, rv: 0.25 });
    }

    /* ----- things with a pitch. d: how long, in seconds ----- */
    const BASS = {
      sub(f, d) {
        const o = N(d + 0.12);
        osc(o, 'sin', f, held(d, 0.005, 0.09, 0.85), { ph: 0 });
        osc(o, 'tri', f * 2, pluck(0.22, 0.003), { a: 0.3, ph: 0 });
        osc(o, 'sin', f * 3, pluck(0.1, 0.002), { a: 0.12, ph: 0 });
        return drive(o, 1.35, 0.72);
      },
      acid(f, d) {
        const o = N(d + 0.08);
        osc(o, 'saw', f, held(d, 0.002, 0.05, 0.8), { a: 1 });
        filt(o, 'lp', (t) => 210 + 2500 * exp(-t / 0.085), 4.2);
        drive(o, 2.3, 0.62);
        osc(o, 'sin', f, held(d, 0.003, 0.06, 0.85), { a: 0.46, ph: 0 });
        return o;
      },
      saw(f, d) {
        const o = N(d + 0.1);
        osc(o, 'saw', f * 1.003, held(d, 0.003, 0.07, 0.8), { a: 0.6 });
        osc(o, 'saw', f * 0.997, held(d, 0.003, 0.07, 0.8), { a: 0.6 });
        filt(o, 'lp', (t) => 420 + 2100 * exp(-t / 0.11), 1.3);
        drive(o, 1.6, 0.62);
        osc(o, 'sin', f, held(d, 0.003, 0.07, 0.85), { a: 0.45, ph: 0 });
        return o;
      },
      gtr(f, d) {
        const o = string(f, d + 0.12, 1.5, 0.72);
        gain(o, (t) => (t > d ? exp(-(t - d) / 0.018) : 1));
        noise(o, (t) => 0.05 * exp(-t / 0.006));
        osc(o, 'saw', f, held(d, 0.002, 0.05, 0.5), { a: 0.22 });
        filt(o, 'lp', (t) => 900 + 1700 * exp(-t / 0.09), 0.9);
        return drive(o, 1.8, 0.75);
      },
      slap(f, d) {
        const o = string(f, d + 0.1, 1.1, 0.86);
        osc(o, 'sqr', f, held(d, 0.001, 0.04, 0.5), { a: 0.3 });
        gain(o, (t) => (t > d ? exp(-(t - d) / 0.012) : 1));
        filt(o, 'lp', (t) => 650 + 4600 * exp(-t / 0.05), 2.2);
        drive(o, 2, 0.7);
        osc(o, 'sin', f, held(d, 0.002, 0.05, 0.8), { a: 0.32, ph: 0 });
        return o;
      },
      reese(f, d) {
        const o = N(d + 0.14);
        for (const q of [-19, -6, 7, 20]) osc(o, 'saw', f * 2 ** (q / 1200), held(d, 0.008, 0.11, 0.95), { a: 0.42 });
        filt(o, 'lp', (t) => 430 + 260 * Math.sin(TAU * 0.55 * t) + 900 * exp(-t / 0.09), 1.8);
        drive(o, 2, 0.62);
        osc(o, 'sin', f, held(d, 0.006, 0.1, 0.95), { a: 0.42, ph: 0 });
        return o;
      },
      chip(f, d) {
        const o = N(d + 0.05);
        osc(o, 'tri', f, held(d, 0.001, 0.02, 1), { a: 1.1 });
        osc(o, 'pul', f, held(d, 0.001, 0.02, 0.8), { a: 0.18 });
        return drive(o, 1.2, 0.75);
      },
    };
    /* every one gives [left, right, how much echo, how much delay] */
    const CHO = {
      ep(f, d) {
        const L = max(0.7, d + 0.5),
          mk = (pan) => {
            const o = N(L),
              e = pluck(max(1.3, d * 2), 0.002);
            let a = 0,
              b = 0,
              c = 0;
            for (let i = 0; i < o.length; i++) {
              const t = i / sr,
                rl = t > d ? exp(-(t - d) * 5) : 1;
              a += f / sr;
              b += (f * 1.0007) / sr;
              c += (f * 14) / sr;
              if (!(i & 15)) o.q = e(t) * rl * (1 + 0.22 * pan * Math.sin(TAU * 4.7 * t));
              o[i] =
                o.q *
                (Math.sin(TAU * a + (1.35 * exp(-t / 0.32) + 0.12) * Math.sin(TAU * b)) +
                  0.16 * exp(-t / 0.06) * Math.sin(TAU * c));
            }
            return o;
          };
        return [mk(1), mk(-1), 0.24, 0.1, 0.3];
      },
      piano(f, d) {
        const L = max(0.5, d + 0.35),
          mk = (q) => {
            const o = string(f * q, L, 2.4 * (261 / f) ** 0.4, 0.66);
            noise(o, (t) => 0.05 * exp(-t / 0.004));
            return gain(
              filt(o, 'lp', (t) => 1700 + 5200 * exp(-t / 0.2), 0.6),
              (t) => (t > d ? exp(-(t - d) * 9) : 1),
            );
          };
        return [mk(1.0006), mk(0.9994), 0.2, 0.03, 0.4];
      },
      clav(f, d) {
        const o = string(f, 0.32, 0.42, 0.9, 0.0005);
        osc(o, 'pul', f, pluck(0.12, 0.001), { a: 0.4 });
        filt(o, 'bp', (t) => 900 + 2600 * exp(-t / 0.05), 1.1);
        drive(o, 1.6, 0.7);
        return [o, o, 0.08, 0.08, 0.44];
      },
      organ(f, d) {
        const L = d + 0.1,
          mk = (s) => {
            const o = N(L);
            osc(o, 'org', f, held(d, 0.004, 0.04, 1), { p: (t) => 1 + 0.0035 * Math.sin(TAU * 6.4 * t + s) });
            noise(o, (t) => 0.12 * exp(-t / 0.003));
            return o;
          };
        return [mk(0), mk(PI), 0.2, 0.04, 0.24];
      },
      gtr(f, d) {
        const mk = (q) => {
          const o = N(d + 0.08);
          for (const k of [0.5, 0.7492, 1]) osc(o, 'saw', f * k * q, held(d, 0.003, 0.05, 0.9), { a: 0.5 });
          filt(o, 'hp', 110);
          drive(o, 5.2, 0.55);
          filt(o, 'lp', 3900, 0.8);
          return filt(o, 'lp', 5200, 0.6);
        };
        return [mk(1.0025), mk(0.9975), 0.1, 0, 0.32];
      },
      sq(f, d) {
        const [l, r] = both(wide(f, min(d, 0.17) + 0.14, pluck(0.24, 0.002), { n: 5, det: 16 }), (o) =>
          filt(o, 'lp', (t) => 900 + 5200 * exp(-t / 0.07), 1.2),
        );
        return [l, r, 0.24, 0.16, 0.27];
      },
      pad(f, d) {
        const [l, r] = both(wide(f, d + 0.5, held(d, min(0.22, d * 0.4), 0.45, 0.95), { n: 5, det: 15 }), (o) =>
          filt(o, 'lp', (t) => 1100 + 900 * Math.sin(PI * min(1, t / max(0.1, d))), 0.7),
        );
        return [l, r, 0.42, 0, 0.17];
      },
      str2(f, d) {
        const [l, r] = both(
          wide(f, d + 0.35, held(d, min(0.09, d * 0.4), 0.3, 0.95), {
            n: 5,
            det: 11,
            p: (t) => 1 + 0.0022 * Math.sin(TAU * 5.1 * t),
          }),
          (o) => {
            filt(o, 'lp', 3300, 0.6);
            filt(o, 'hp', 240);
          },
        );
        return [l, r, 0.42, 0, 0.17];
      },
    };
    const LEAD = {
      saw(f, d) {
        const p = vib(d),
          [l, r] = both(wide(f, d + 0.22, held(d * 0.94, 0.006, 0.13, 0.85), { n: 7, det: 17, p }), (o) =>
            filt(o, 'lp', (t) => 2600 + 5200 * exp(-t / 0.16), 0.9),
          ),
          lo = N(d + 0.22);
        osc(lo, 'sqr', f / 2, held(d * 0.94, 0.006, 0.1, 0.8), { a: 0.2, p });
        for (let i = 0; i < lo.length; i++) {
          l[i] += lo[i];
          r[i] += lo[i];
        }
        return [l, r, 0.26, 0.22, 0.42];
      },
      brass(f, d) {
        const p = (t) => (1 - 0.05 * exp(-t / 0.018)) * (vib(d, 0.006, 5.2)?.(t) ?? 1),
          [l, r] = both(wide(f, d + 0.13, held(d * 0.9, 0.016, 0.075, 0.8), { n: 4, det: 9, p }), (o) => {
            filt(o, 'lp', (t) => 700 + 4300 * (t < 0.045 ? t / 0.045 : 0.45 + 0.55 * exp(-(t - 0.045) / 0.13)), 1);
            drive(o, 1.5, 0.8);
          });
        return [l, r, 0.24, 0.08, 0.52];
      },
      flute(f, d) {
        const o = N(d + 0.14),
          p = vib(d, 0.008, 5.1),
          e = held(d * 0.95, 0.035, 0.1, 0.92);
        osc(o, 'sin', f, e, { p, ph: 0 });
        osc(o, 'sin', f * 2, e, { a: 0.2, p, ph: 0 });
        osc(o, 'sin', f * 3, e, { a: 0.07, p, ph: 0 });
        const n = N(d + 0.14);
        noise(n, (t) => 0.22 * exp(-t / 0.03) + 0.035 * e(t));
        filt(n, 'bp', min(9000, f * 2), 1.4);
        for (let i = 0; i < o.length; i++) o[i] += n[i];
        return [o, o, 0.36, 0.18, 0.42];
      },
      bell(f, d) {
        const L = max(1.1, d + 0.6),
          o = N(L);
        for (const [k, a, t] of [
          [1, 1, 1.5],
          [2.003, 0.45, 1],
          [3.01, 0.26, 0.6],
          [5.42, 0.2, 0.28],
          [8.9, 0.1, 0.12],
        ])
          if (f * k < sr * 0.42) osc(o, 'sin', f * k, pluck(t, 0.0015), { a, ph: 0 });
        const r = o.slice();
        gain(o, (t) => 1 + 0.18 * Math.sin(TAU * 3.3 * t));
        gain(r, (t) => 1 - 0.18 * Math.sin(TAU * 3.3 * t));
        return [o, r, 0.36, 0.24, 0.3];
      },
      marim(f) {
        const o = N(0.65);
        osc(o, 'sin', f, pluck(0.6, 0.001), { ph: 0 });
        osc(o, 'sin', f * 3.93, pluck(0.14, 0.0008), { a: 0.42, ph: 0 });
        osc(o, 'sin', f * 9.2, pluck(0.04, 0.0006), { a: 0.2, ph: 0 });
        noise(o, (t) => 0.12 * exp(-t / 0.003));
        return [o, o, 0.26, 0.14, 0.52];
      },
      clar(f, d) {
        const o = N(d + 0.1),
          p = vib(d, 0.005, 5);
        osc(o, 'sqr', f, held(d * 0.92, 0.018, 0.07, 0.88), { a: 0.75, p });
        osc(o, 'saw', f, held(d * 0.92, 0.03, 0.07, 0.88), { a: 0.1, p });
        filt(o, 'lp', (t) => f * (2.4 + 2.4 * min(1, t / 0.05)), 0.8);
        return [o, o, 0.26, 0.12, 0.42];
      },
      gtr(f, d) {
        const p = vib(d, 0.009, 5.4),
          mk = (q) => {
            const o = N(d + 0.16);
            osc(o, 'saw', f * q, held(d * 0.97, 0.003, 0.1, 0.95), { a: 0.9, p });
            osc(o, 'sqr', f * q * 1.002, held(d * 0.97, 0.003, 0.1, 0.95), { a: 0.4, p });
            filt(o, 'hp', 180);
            drive(o, 4.6, 0.55);
            filt(o, 'lp', 4300, 1.1);
            return o;
          };
        return [mk(1.0018), mk(0.9982), 0.2, 0.26, 0.4];
      },
      chip(f, d) {
        const o = N(d * 0.85 + 0.05),
          p = vib(d, 0.008, 6.5);
        osc(o, 'pul', f, held(d * 0.82, 0.001, 0.025, 0.8), { a: 1, p });
        osc(o, 'sqr', f * 2, pluck(0.05, 0.001), { a: 0.3 });
        const r = N(d * 0.85 + 0.05);
        osc(r, 'pul', f * 1.004, held(d * 0.82, 0.001, 0.025, 0.8), { a: 1, p });
        return [o, r, 0.08, 0.2, 0.62];
      },
    };
    function arp(f, k) {
      if (k === 'chip') {
        const o = N(0.11);
        osc(o, 'pul', f, pluck(0.09, 0.0008));
        return [o, o, 0.05, 0.14, 0.24];
      }
      const [l, r] = both(wide(f, 0.34, pluck(0.24, 0.0015), { n: 3, det: 12 }), (o) =>
        filt(o, 'lp', (t) => 650 + 4600 * exp(-t / 0.055), 2),
      );
      return [l, r, 0.24, 0.3, 0.26];
    }
    /* the voice of the dog: a buzz through two mouth shapes */
    function sing(f, d, v, to, c) {
      const Z = { i: [430, 2300], u: [520, 1150], o: [620, 980], a: [880, 1450], m: [330, 820], w: [480, 1000] }[v],
        n = N(d + 0.2),
        w = v === 'w',
        s = d,
        p = (t) => {
          const vb = 1 + 0.018 * clamp(t / min(0.35, d), 0, 1) * Math.sin(TAU * 5.8 * t);
          return (
            vb *
            (w
              ? t < d * 0.32
                ? (to / f) ** (t / (d * 0.32))
                : t < d * 0.7
                  ? to / f
                  : (to / f) * 2 ** ((-4 / 12) * clamp((t - d * 0.7) / (d * 0.3), 0, 1))
              : 0.93 + 0.07 * min(1, t / 0.05))
          );
        },
        e = held(d, 0.02, 0.08, 0.8);
      osc(n, 'saw', f, () => 1, { p });
      const a = n.slice(),
        b = n.slice(),
        lo = N(d + 0.2);
      osc(lo, 'tri', f, () => 0.55, { p });
      filt(a, 'bp', w ? (t) => 850 * (520 / 850) ** clamp(t / (d * 0.4), 0, 1) : Z[0], 3.2);
      filt(b, 'bp', w ? (t) => 1500 * (950 / 1500) ** clamp(t / (d * 0.4), 0, 1) : Z[1], 7);
      for (let i = 0; i < n.length; i++) n[i] = (a[i] + b[i] * 0.9 + lo[i]) * e(i / sr);
      if (c === 0 || c === 1) {
        const h = N(0.12);
        noise(h, (t) => (c ? 0.5 : 0.3) * exp(-t / (c ? 0.007 : 0.02)));
        filt(h, c ? 'lp' : 'hp', c ? 500 : 5200);
        for (let i = 0; i < h.length && i < n.length; i++) n[i] += h[i];
      }
      return [n, n, 0.3, 0.14, v === 'm' ? 0.85 : 1.2];
    }

    /* ----- mixing ----- */
    const DB = { kick: 1, bass: 0.62 };
    /* q: ev (the notes on every sixteenth), xt (extra layers), spb, sw (swing), set (drums), duck (how much the kick pushes the rest down), sweep (bars that open up), v (loudness), loop */
    async function render(q, part, stop, nap) {
      sd = 7;
      const u = q.spb / 4,
        S = q.ev.length,
        loop = !!q.loop,
        W = loop ? q.steps * 2 : 0,
        total = loop ? W * u : S * u + (q.tail ?? 2.2),
        TOT = Math.ceil(total * sr),
        TL = Math.ceil(5.2 * sr),
        CH = Math.ceil(16 * u * sr),
        LAT = 64;
      const A = () => new F32(CH + TL),
        dl = A(),
        dr = A(),
        ml = A(),
        mr = A(),
        bs = A(),
        rl = A(),
        rr = A(),
        el = A(),
        duck = new F32(CH + TL).fill(1),
        note = new Map();
      const mix = (o, at, v, pan, L, R, sl, srr, dly) => {
        const p = ((pan + 1) * PI) / 4,
          gl = v * Math.cos(p) * 1.4142,
          gr = v * Math.sin(p) * 1.4142,
          a = o.l,
          b = o.r,
          n = min(a.length, L.length - at);
        for (let i = 0, j = at; i < n; i++, j++) {
          L[j] += a[i] * gl;
          R[j] += b[i] * gr;
        }
        if (sl)
          for (let i = 0, j = at; i < n; i++, j++) {
            rl[j] += a[i] * gl * sl;
            rr[j] += b[i] * gr * sl;
          }
        if (dly) for (let i = 0, j = at; i < n; i++, j++) el[j] += (a[i] + b[i]) * 0.5 * v * dly;
      };
      const get = (k, f) => {
          let o = note.get(k);
          if (!o) {
            o = f();
            note.set(k, o);
          }
          return o;
        },
        Y = q.set || 'live',
        R3 = (x) => Math.round(x * 1000) / 1000;
      function play(a, at) {
        const f = a[0];
        if (f === 'bass') {
          const d = R3(a[2] * u),
            o = get(f + a[1] + a[3] + d, () => ({ l: BASS[a[3]](hz(a[1]), d) })),
            x = o.l,
            n = min(x.length, bs.length - at),
            v = 0.43 * (a[4] ?? 1);
          for (let i = 0; i < n; i++) bs[at + i] += x[i] * v;
          return;
        }
        if (f === 'chord' || f === 'lead' || f === 'arp' || f === 'sing') {
          const ms = f === 'chord' ? (a[3] === 'gtr' ? [a[1][0]] : a[1]) : [a[1]],
            K = f === 'arp' ? a[2] : a[3],
            v = (f === 'arp' ? a[3] : f === 'sing' ? 1 : a[4]) ?? 1,
            d = R3(f === 'arp' ? 0.1 : f === 'sing' ? a[2] : a[2] * u);
          ms.forEach((m, i) => {
            const o = get(f + m + K + d, () => {
              const [l, r, rv, dd, g] =
                f === 'sing'
                  ? sing(hz(m), d, K[0], hz(K[1] || m), K[2])
                  : f === 'arp'
                    ? arp(hz(m), K)
                    : (f === 'chord' ? CHO : LEAD)[K](hz(m), d);
              return { l, r, rv, dd, g };
            });
            mix(
              o,
              at,
              v * o.g * (f === 'chord' ? 0.62 : f === 'sing' ? 0.5 : 0.6),
              f === 'chord' && ms.length > 1 ? (i / (ms.length - 1) - 0.5) * 0.5 : f === 'arp' ? ((m % 3) - 1) * 0.5 : 0,
              ml,
              mr,
              o.rv,
              o.dd,
            );
          });
          return;
        }
        if (f === 'rise') {
          mix(
            get('rise' + a[1], () => rise(a[1] * u)),
            at,
            1,
            0,
            dl,
            dr,
            0.2,
            0,
          );
          return;
        }
        const o = get(f + (f === 'tom' ? a[1] : ''), () => D[f](Y, a[1])),
          v = (f === 'tom' ? a[2] : a[1]) ?? 1;
        mix(o, at, v * o.g, o.pan || 0, dl, dr, o.rv, 0);
        if (f === 'kick' && q.duck) {
          const h = Math.round(0.02 * sr),
            e = min(duck.length, at + Math.round(min(0.34, q.spb * 0.85) * sr)),
            dp = q.duck * min(1, v);
          for (let i = at; i < e; i++) {
            const t = (i - at) / (e - at),
              g = 1 - dp * (1 - t) ** 1.6 * min(1, (i - at) / (h * 0.15) + 0.2);
            if (g < duck[i]) duck[i] = g;
          }
        }
      }
      // the room, the echo, and the last touch: these remember where they were from one piece to the next
      const RL = [1423, 1777, 2137, 2531, 2927, 3313, 3767, 4177].map((n) => ({
          b: new F32(Math.round((n * sr) / 44100)),
          i: 0,
          z: 0,
        })),
        PRE = new F32(Math.round(0.018 * sr) * 2);
      let pi = 0;
      const EN = Math.round(q.spb * 0.75 * sr),
        E1 = new F32(EN),
        E2 = new F32(EN);
      let ei = 0,
        z1 = 0,
        z2 = 0,
        hp1 = 0,
        hp2 = 0,
        ar1 = 0,
        ar2 = 0,
        f1 = [0, 0],
        f2 = [0, 0],
        lg = 1;
      const RT = [...RL.map((l) => 10 ** ((-3 * l.b.length) / sr / (q.room || 1.5)))];
      const AC = 1 - exp((-TAU * 4200) / sr),
        HL = new F32(LAT),
        HR = new F32(LAT);
      let done = 0,
        s = 0;
      const outs = [];
      for (let c = 0; done < TOT; c++) {
        const c0 = c * CH; // this piece starts at sample c0
        for (;;) {
          const at = s * u + (s % 2 ? q.sw * u : 0),
            i = Math.round(at * sr) - c0;
          if (i >= CH || (loop ? s >= W : s >= S)) break;
          const l = q.ev[loop ? s % q.steps : s],
            x = q.xt?.[loop ? s % q.steps : s];
          if (l) for (const a of l) play(a, max(0, i));
          if (x) for (const a of x) play(a, max(0, i));
          s++;
        }
        const n = min(CH, TOT - done),
          L = new F32(n),
          R = new F32(n),
          V = q.v || 1,
          sw = q.sweep || 0,
          B = 32;
        for (let i = 0; i < n;) {
          const z = min(n, i + B);
          let g = 0,
            on = 0;
          if (sw) {
            const t = (c0 + i) / sr / (16 * u * sw);
            if (t < 1) {
              on = 1;
              g = Math.tan(PI * min(0.45, (500 * 30 ** t) / sr));
            }
          }
          const a1 = 1 / (1 + g * (g + 1.25)),
            a2 = g * a1,
            a3 = g * a2;
          for (; i < z; i++) {
            let x = ml[i],
              y = mr[i];
            // echo that jumps from side to side
            const o1 = E1[ei],
              o2 = E2[ei];
            z1 += (o1 - z1) * 0.42;
            z2 += (o2 - z2) * 0.42;
            E1[ei] = el[i] + z2 * 0.44;
            E2[ei] = z1 * 0.72;
            if (++ei >= EN) ei = 0;
            x += z1 * 0.62;
            y += z2 * 0.62;
            rl[i] += z1 * 0.12;
            rr[i] += z2 * 0.12;
            // room: eight walls that throw the sound at each other
            const p1 = PRE[pi],
              p2 = PRE[pi + 1];
            PRE[pi] = rl[i];
            PRE[pi + 1] = rr[i];
            pi += 2;
            if (pi >= PRE.length) pi = 0;
            let sum = 0,
              w1 = 0,
              w2 = 0;
            const D8 = RL;
            for (let k = 0; k < 8; k++) {
              const q8 = D8[k];
              q8.o = q8.b[q8.i];
              sum += q8.o;
              if (k & 1) w2 += k & 2 ? -q8.o : q8.o;
              else w1 += k & 2 ? -q8.o : q8.o;
            }
            sum *= 0.25;
            for (let k = 0; k < 8; k++) {
              const q8 = D8[k],
                v = (q8.o - sum) * RT[k] + (k & 1 ? p2 : p1) * 0.5;
              q8.z += (v - q8.z) * 0.62;
              q8.b[q8.i] = q8.z + 1e-20;
              if (++q8.i >= q8.b.length) q8.i = 0;
            }
            x += w1 * 0.52;
            y += w2 * 0.52;
            if (on) {
              let v = x - f1[1],
                a = a1 * f1[0] + a2 * v,
                b = f1[1] + a2 * f1[0] + a3 * v;
              f1[0] = 2 * a - f1[0];
              f1[1] = 2 * b - f1[1];
              x = b;
              v = y - f2[1];
              a = a1 * f2[0] + a2 * v;
              b = f2[1] + a2 * f2[0] + a3 * v;
              f2[0] = 2 * a - f2[0];
              f2[1] = 2 * b - f2[1];
              y = b;
            }
            const dk = duck[i],
              bb = bs[i] * (1 - (1 - dk) * 0.85);
            x = (x * dk + bb + dl[i] * 1.12) * V;
            y = (y * dk + bb + dr[i] * 1.12) * V;
            /* a bit more air on top */ ar1 += (x - ar1) * AC;
            ar2 += (y - ar2) * AC;
            x += (x - ar1) * 0.75;
            y += (y - ar2) * 0.75;
            hp1 += (x - hp1) * 0.0022;
            hp2 += (y - hp2) * 0.0022;
            x -= hp1;
            y -= hp2;
            L[i] = x > 1.2 || x < -1.2 ? Math.sign(x) * (1.2 + Math.tanh(abs(x) - 1.2)) : x;
            R[i] = y > 1.2 || y < -1.2 ? Math.sign(y) * (1.2 + Math.tanh(abs(y) - 1.2)) : y;
          }
        }
        // never too loud: look 64 samples ahead and turn down in time
        const oL = new F32(n),
          oR = new F32(n),
          src = (X, H, i) => (i < LAT ? H[i] : X[i - LAT]);
        for (let i = 0; i < n;) {
          const z = min(n, i + B);
          let pk = 0.0001;
          for (let j = i; j < min(n, z + B); j++) {
            const a = abs(L[j]),
              b = abs(R[j]);
            if (a > pk) pk = a;
            if (b > pk) pk = b;
          }
          for (let j = i; j < z; j++) {
            const a = abs(src(L, HL, j)),
              b = abs(src(R, HR, j));
            if (a > pk) pk = a;
            if (b > pk) pk = b;
          }
          const w = min(1, 0.93 / pk),
            g = w < lg ? w : min(w, lg + (1 - lg) * 0.012 + 0.0004),
            st = (g - lg) / (z - i);
          let k = lg;
          for (; i < z; i++) {
            k += st;
            oL[i] = clamp(src(L, HL, i) * k, -0.97, 0.97);
            oR[i] = clamp(src(R, HR, i) * k, -0.97, 0.97);
          }
          lg = g;
        }
        if (n >= LAT) {
          HL.set(L.subarray(n - LAT));
          HR.set(R.subarray(n - LAT));
        }
        if (loop) outs.push([oL, oR]);
        else part(oL, oR, done / sr, done + n >= TOT);
        done += n;
        for (const x of [dl, dr, ml, mr, bs, rl, rr, el]) {
          x.copyWithin(0, CH);
          x.fill(0, TL);
        }
        duck.copyWithin(0, CH);
        duck.fill(1, TL);
        if (nap) await nap();
        if (stop && stop()) return;
      }
      if (loop) {
        const h = Math.round((W / 2) * u * sr),
          l = new F32(h),
          r = new F32(h);
        let o = 0;
        for (const [a, b] of outs) {
          for (let i = 0; i < a.length; i++) {
            const j = o + i - h;
            if (j >= 0 && j < h) {
              l[j] = a[i];
              r[j] = b[i];
            }
          }
          o += a.length;
        }
        const m = Math.min(256, h);
        part(l, r, 0, true);
      }
    }
    return { render };
  }
  /* ---------- built-in tunes as recordings: the band plays them in a background thread, and here they are put on the clock ----------
   A tune comes in pieces of one bar. The first one takes a fraction of a second, the rest arrives while you already play */
  const band = (() => {
    let W = null,
      B1 = null,
      n = 0;
    const want = new Map(),
      kept = new Map(); // kept: the last two tunes, so that Play goes on with what was heard in the menu
    const glue = () => {
      let b = null,
        sr = 0,
        chain = Promise.resolve();
      const off = new Set(),
        ch = new MessageChannel();
      let go = null;
      ch.port1.onmessage = () => go && go();
      const nap = () =>
        new Promise((r) => {
          go = r;
          ch.port2.postMessage(0);
        });
      onmessage = (e) => {
        const q = e.data;
        if (q.off) {
          off.add(q.off);
          return;
        }
        chain = chain
          .then(async () => {
            if (off.has(q.id)) return;
            if (sr !== q.sr) {
              sr = q.sr;
              b = BAND(sr);
            }
            await b.render(
              q,
              (l, r, at, end) => postMessage({ id: q.id, l, r, at, end }, [l.buffer, r.buffer]),
              () => off.has(q.id),
              nap,
            );
          })
          .catch((x) => postMessage({ id: q.id, bad: String(x) }));
      };
    };
    const got = (q) => {
      const k = want.get(q.id);
      if (!k) return;
      if (q.bad) {
        want.delete(q.id);
        k.bad = 1;
        k.ok();
        return;
      }
      const a = ac.createBuffer(2, q.l.length, k.sr);
      a.copyToChannel(q.l, 0);
      a.copyToChannel(q.r, 1);
      k.parts.push({ a, at: q.at });
      if (q.end) {
        k.done = 1;
        want.delete(q.id);
        k.all();
      }
      k.ok();
    };
    const here = async (q, k) => {
      B1 = B1?.sr === q.sr ? B1 : { sr: q.sr, b: BAND(q.sr) };
      await B1.b.render(
        q,
        (l, r, at, end) => got({ id: q.id, l, r, at, end }),
        () => k.off,
        () => new Promise((r) => setTimeout(r)),
      );
    }; // no worker in this browser: make it on the page, in small bites
    const boot = () => {
      if (W !== null) return;
      try {
        W = new Worker(
          URL.createObjectURL(new Blob([BAND.toString() + '\n(' + glue.toString() + ')()'], { type: 'text/javascript' })),
        );
        W.onmessage = (e) => got(e.data);
        W.onerror = (e) => {
          e.preventDefault?.();
          W = false;
          for (const [, k] of want) {
            k.parts = [];
            here(k.q, k);
          }
        };
      } catch {
        W = false;
      }
    };
    const drop = (k) => {
      k.off = 1;
      if (k.done) return;
      want.delete(k.id);
      if (W) W.postMessage({ off: k.id });
    };
    /* asks for a tune at a speed. The same one again costs nothing */
    const name = (m, spb, loop) => [m.id, spb.toFixed(6), loop ? 1 : 0].join('|'),
      f = (m, spb, loop) => {
        const key = name(m, spb, loop);
        let k = kept.get(key);
        if (k && !k.bad) {
          kept.delete(key);
          kept.set(key, k);
          return k;
        }
        boot();
        k = { id: ++n, parts: [], sr: ac.sampleRate, spb };
        k.first = new Promise((r) => (k.ok = r));
        k.full = new Promise((r) => (k.all = r));
        for (const [o, x] of kept)
          if (!x.done || kept.size > 1) {
            kept.delete(o);
            drop(x);
          }
        kept.set(key, k);
        want.set(k.id, k);
        k.q = {
          id: k.id,
          sr: k.sr,
          spb,
          sw: m.sw,
          ...m.bk,
          ...(loop ? { ev: m.pr, steps: 64, loop: 1, sweep: 0 } : { ev: m.ev, xt: m.xt, loop: 0 }),
        };
        if (W) W.postMessage(k.q);
        else here(k.q, k);
        return k;
      };
    f.has = (m, spb) => !!kept.get(name(m, spb))?.done;
    return f;
  })();
  /* called all the time while a run is on: whatever is ready and due soon goes to the loudspeaker */
  function bandPlay(r, edge) {
    const sr = ac.sampleRate,
      go = (a, t, lp) => {
        const n = ac.currentTime,
          s = ac.createBufferSource();
        if (!lp && t + a.duration < n + 0.01) return null;
        s.buffer = a;
        s.loop = !!lp;
        s.connect(r.bg);
        s.start(max(t, n), max(0, n - t) % a.duration);
        B.srcs.push(s);
        s.onended = () => {
          const i = B?.srcs.indexOf(s);
          if (i >= 0) B.srcs.splice(i, 1);
        };
        return s;
      };
    if (!r.bg) {
      r.bg = ac.createGain();
      r.bg.gain.value = 0.85;
      r.bg.connect(B.all);
    }
    // the four bars that go round while a move is explained
    if (r.les && !r.lp) {
      r.lp = band(r.mus, r.spb, 1);
    }
    if (r.lp?.done && !r.lps && r.les) r.lps = go(r.lp.parts[0].a, Math.round(r.t0 * sr) / sr, 1);
    if (r.lps && !r.les && r.main < NEVER && !r.lpe) {
      r.lpe = 1;
      const t = max(ac.currentTime, r.t0 + (r.main - 4) * r.spb);
      r.lps.stop(t + 0.02);
    }
    if (r.les && r.lps && !r.song && r.kind !== 'prac') r.bk ||= band(r.mus, r.spb); // the tune itself is made meanwhile
    if (r.song || r.main >= NEVER) return;
    const k = (r.bk ||= band(r.mus, r.spb));
    if (!k.parts.length) return;
    // in the menu a tune starts when it is there, so you always hear it from where it should begin
    if (!r.bi && r.kind === 'prev' && !r.title && !r.shown) {
      r.shown = 1;
      const late = ac.currentTime + 0.03 - (r.t0 + r.from0 * r.spb);
      if (late > 0.05 && late < 6) r.t0 += late;
    }
    const L = (r.mus.ev.length * r.spb) / 4,
      base = Math.round((r.t0 + r.main * r.spb) * sr) / sr;
    r.bi ||= 0;
    for (;;) {
      const n = r.title ? Math.floor(r.bi / 1e4) : 0,
        i = r.bi % 1e4,
        p = k.parts[i];
      if (!p) {
        if (k.done && r.title && base + (n + 1) * L < edge + 1) {
          r.bi = (n + 1) * 1e4;
          continue;
        }
        break;
      }
      const t = Math.round((base + n * L + p.at) * sr) / sr;
      if (t > edge + 0.6) break;
      go(p.a, t);
      r.bi++;
    }
  }
  /* ---------- loading songs: the page only downloads and decodes, the worker does the rest ---------- */
  /* the players and instruments are 2 MB. The first screen does not need them, so they come in after the first press, or when a song asks for them */
  const LATER = (document.currentScript?.dataset.later || '').split(' ').filter(Boolean);
  const eng = (() => {
    let W = null,
      local = null,
      n = 0,
      up = null;
    const files = () =>
      LATER.length
        ? Promise.all(
            LATER.map(
              (u) =>
                new Promise((ok, no) => {
                  const s = document.createElement('script');
                  s.src = u;
                  s.onload = ok;
                  s.onerror = () => {
                    s.remove();
                    no(4);
                  };
                  document.head.append(s);
                }),
            ),
          )
        : new Promise((ok) =>
            document.readyState === 'loading' ? addEventListener('DOMContentLoaded', ok, { once: true }) : ok(),
          );
    const start = () =>
      (up ||= files()
        .then(() => {
          boot();
          if (eng.lib) setTimeout(eng.lib, 60);
        })
        .catch((e) => {
          up = null;
          throw e;
        }));
    const wait = {},
      res = {};
    const text = () => {
      for (const i of ['mptw', 'gmb']) res[i] = typeof BIN === 'undefined' ? $(i).textContent : BIN[i];
      return res;
    };
    const glue = () => {
      let E,
        cur = 0;
      onmessage = async (e) => {
        const q = e.data;
        if (q.t === 'init') {
          E = ENGINE(q.res);
          return postMessage({ t: 'up' });
        }
        if (q.t === 'stop') {
          cur = 0;
          return;
        }
        try {
          let o;
          if (q.t === 'load') {
            cur = q.id;
            o = await E.load(
              q,
              (p) => postMessage({ t: 'prog', id: q.id, p }),
              () => cur !== q.id,
              (l, r, at) => postMessage({ t: 'part', id: q.id, l, r, at }, [l.buffer, r.buffer]),
            );
          } else o = E.retap(q.key, q.taps);
          postMessage({ t: 'ok', id: q.id, o }, o?.l ? [o.l.buffer, o.r.buffer] : []);
        } catch (x) {
          postMessage({ t: 'bad', id: q.id, x: typeof x === 'number' ? x : String(x) });
        }
      };
    };
    const down = () => {
      W?.terminate();
      W = null;
      local ||= ENGINE(text());
      for (const i in wait) {
        wait[i].redo?.();
      }
    }; // no worker here: do it on the page after all
    const boot = () => {
      try {
        const u = URL.createObjectURL(
          new Blob([`${libopenmpt.toString()}\n${ENGINE.toString()}\n(${glue.toString()})()`], { type: 'text/javascript' }),
        );
        W = new Worker(u);
        W.onerror = (e) => {
          e.preventDefault?.();
          down();
        };
        W.onmessage = (e) => {
          const q = e.data,
            w = wait[q.id];
          if (q.t === 'up') {
            eng.up = 1;
            return;
          }
          if (!w) return;
          if (q.t === 'prog') return w.prog?.(q.p);
          if (q.t === 'part') return w.part?.(q.l, q.r, q.at);
          delete wait[q.id];
          q.t === 'ok' ? w.ok(q.o) : w.no(q.x);
        };
        W.postMessage({ t: 'init', res: text() });
      } catch {
        W = null;
        local = ENGINE(text());
      }
    };
    const ask = (q, move = [], prog, part) =>
      start().then(
        () =>
          new Promise((ok, no) => {
            const id = ++n;
            if (!W) {
              let live = () => eng.now !== id;
              eng.now = id;
              return Promise.resolve(
                q.t === 'load' ? local.load(q, prog || (() => {}), live, part) : local.retap(q.key, q.taps),
              ).then(ok, no);
            }
            wait[id] = {
              ok,
              no,
              prog,
              part,
              redo: () => {
                delete wait[id];
                no('redo');
              },
            };
            W.postMessage({ ...q, id }, move);
          }),
      );
    return {
      up: 0,
      now: 0,
      start,
      load: (q, move, prog, part) => ask({ t: 'load', ...q }, move, prog, part),
      retap: (key, taps) => ask({ t: 'retap', key, taps }),
      stop() {
        this.now = 0;
        W?.postMessage({ t: 'stop' });
      },
    };
  })();
  /* ---------- clock ---------- */
  let coff = null,
    frozen = 0;
  function clock() {
    // audio clock, smoothed: currentTime moves in lumps
    const p = now();
    if (!ac || ac.state !== 'running') {
      coff = null;
      return frozen;
    }
    const raw = ac.currentTime - p;
    if (coff === null || abs(raw - coff) > 0.06) coff = raw;
    else coff += (raw - coff) * 0.03;
    return (frozen = p + coff);
  }
  let latS;
  const lat = () => {
    const v = clamp(ac.outputLatency || ac.baseLatency || 0, 0, 0.3);
    if (latS === undefined || abs(v - latS) > 0.05) latS = v;
    return (latS += (v - latS) * 0.004);
  }; // what the browser reports wobbles a little: follow it slowly

  /* ---------- a run of one level ----------
   kind: 'demo' (silent, plays itself), 'prev' (plays itself to the song), 'play', 'prac' (lessons only) */
  /* how far off a press may be, in seconds: for Perfect, for Great, and for Good. Later than that is a miss.
   The same for every song and every difficulty, only the setting changes it. These are StepMania's numbers, for its levels 4, 5, 6 and 1 */
  const WINN = ['Normal', 'Strict', 'Very strict', 'Relaxed'],
    WIN = [
      [0.045, 0.09, 0.135],
      [0.038, 0.076, 0.113],
      [0.03, 0.06, 0.09],
      [0.067, 0.135, 0.2],
    ],
    win = () => WIN[opt.tight] || WIN[0],
    jw = (n) => (n.pair ? 0.26 : 0.17),
    NEVER = 1e9;
  const CHARTS = new Map();
  let LAB = null; // the song lab listens in here
  function newRun(g, lv, df, kind, song, car1) {
    const cs = car1 === undefined ? null : CAREER[car1];
    if (cs) {
      lv = cs.lv;
      df = cs.df;
    }
    const L0 = g.lv[lv] || g.lv[0],
      own = cs
        ? { ...cs.rec, d: opt.dbl ? cs.rec.d : 0 }
        : df === 5
          ? drillR(drillOf())
          : df === 4
            ? ownOf(ownKey(song, lv))
            : null,
      rate = song ? song.rate || 1 : rateNow(),
      bpm = song ? song.bpm : Math.round(L0[4] * (cs ? cs.tempo : TEMPO[df])) * rate;
    const r = {
      g,
      lv,
      df,
      kind,
      demo: kind === 'demo' || kind === 'prev' || kind === 'stat',
      seed: lv * 97 + df * 13 + g.id.length * 7 + 5,
      spb: 60 / bpm,
      notes: [],
      cues: [],
      ci: 0,
      main: NEVER,
      end: NEVER,
      s: {},
      p: 0,
      o: 0,
      gt: 0,
      m: 0,
      errs: [],
      tm: [],
      st: [],
      streak: 0,
      bestS: 0,
      score: 0,
      pop: [],
      step: 0,
      t0: now(),
      song,
      car: car1,
      cs,
      own,
      oid: own && !cs ? JSON.stringify(own) : '',
      dk: opt.dmix + '.' + opt.dset,
      ft: own ? own.f || 0 : opt.foot ? opt.foot - 1 : [0, 0, 1, 2][df] || 0,
      rate,
      mus: song
        ? {
            ...compile(g.id + lv, L0),
            root: 48 + (song.key.root + (song.key.root > 8 ? -12 : 0)),
            pent: PENT[song.key.minor ? 'min' : 'maj'],
            sw: 0,
          }
        : compile(g.id + lv, L0),
      sky: [L0[7], L0[8]],
      R: rng(lv * 97 + df * 13 + g.id.length * 7 + 5),
      help: opt.help,
      cap: '',
      sub: '',
      foot: 0,
      last: -1,
      life: 0.5,
      lh: [],
      fx2: [],
      rings: [],
      total: 0,
    };
    r.n = (b, dir, x = {}) => {
      const n = { b, dir, ...x };
      r.notes.push(n);
      return n;
    };
    r.cue = (b, f) => r.cues.push([b, f]);
    r.snd = (f) => {
      if (!r.demo) f(ac.currentTime);
    };
    const pt = r.mus.pent;
    r.pc = (i, o = 0) => r.mus.root + 12 + 12 * (o + Math.floor(i / 5)) + pt[((i % 5) + 5) % 5]; // cue notes in the song's key
    r.dir = (ud) => {
      // next panel for alternating feet: never crosses over, never repeats a panel
      r.foot ^= 1;
      const o = (r.foot ? [R] : [L]).concat(r.R() < (r.lud ?? ud) ? [U, D] : []).filter((d) => d !== r.last);
      r.last = o.length ? o[Math.floor(r.R() * o.length)] : r.foot ? R : L;
      return r.last;
    };
    g.init && g.init(r);
    if (r.demo) {
      const ck = LAB
          ? 0
          : [
              g.id,
              song ? song.sid + '.' + song.bpm : lv,
              df,
              opt.gap,
              opt.dbl,
              +opt.jump,
              car1,
              r.ft,
              r.dk,
              opt.spd,
              r.oid,
              rate,
            ].join('|'),
        m = ck && CHARTS.get(ck); // the menu asks for the same steps a few times: for the numbers, and for the walk
      if (m) {
        Object.assign(r, m.r);
        r.notes = m.notes.map((n) => ({ ...n }));
        r.s.px = m.px;
        r.s.apx = m.apx;
        r.cues = [];
      } else {
        stage(r, 4);
        if (ck && !g.free) {
          CHARTS.set(ck, {
            r: { main: r.main, end: r.end, total: r.total, help: r.help },
            notes: r.notes.map((n) => ({ ...n })),
            px: r.s.px,
            apx: r.s.apx,
          });
          if (CHARTS.size > 12) CHARTS.delete(CHARTS.keys().next().value);
        }
      }
      r.t0 = now() - 3 * r.spb;
    } else if (g.free) {
      r.teach = kind === 'prac' || (!opt.noex && !taught.dash0);
      stage(r, 8);
    } else {
      const no = (i) => (g.skip && g.skip(i, lv)) || (df === 0 && i === 2 && kind !== 'prac'),
        all = cs
          ? opt.noex
            ? []
            : carLessons(g, cs)
          : kind !== 'prac'
            ? []
            : g.les
                .slice(0, (df === 3 && !SOLO ? 3 : lv) + 1)
                .flatMap((l, i) =>
                  no(i) ? [] : l,
                ); /* only the career and the practice explain moves, quick play starts at once */
      if (all.length) {
        r.les = all;
        r.li = 0;
        r.ph = 0;
        r.try = 0;
        lesson(r, 4);
      } else stage(r, 6);
    }
    return r;
  }
  function tidy(r) {
    r.notes.sort((a, b) => a.b - b.b);
    r.cues = r.cues.slice(r.ci).sort((a, b) => a[0] - b[0]);
    r.ci = 0;
  }
  /* practice: each cue once with arrows, then once without */
  function lesson(r, P) {
    const g = r.g,
      l = r.les[r.li],
      h = g.lead || 0,
      a = r.notes.length;
    r.help = r.ph === 0 || opt.help;
    r.cap = l[0];
    r.lud = l[2];
    r.sub = r.ph ? 'Now without the arrows' : 'With arrows';
    [...l[1]].forEach((t, i) => g.put(r, t, P + h + i * 4, true));
    r.q = { P, b: g.slot || 8, ns: r.notes.slice(a) };
    tidy(r);
  }
  const learned = (r) => {
    if (r.cs) return carLearned(r);
    for (let i = 0; i <= min(3, r.df === 3 && !SOLO ? 3 : r.lv); i++)
      if ((!r.g.skip || !r.g.skip(i, r.lv)) && !(r.df === 0 && i === 2)) taught[r.g.id + i] = 1;
    save('taught', taught);
  };
  function lessonTick(r, b) {
    const q = r.q;
    if (b < q.P + (r.g.lead || 0) + q.b - 1 + (r.g.slot ? 0.6 : 0)) return;
    const ok = q.ns.length && q.ns.every((n) => n.hit > 0),
      nx = q.P + (r.g.lead || 0) + q.b;
    r.try++;
    if (ok) {
      r.pop.push({ b, t: r.ph ? 'Got it!' : 'Nice!', q: 2 });
      r.snd(shine);
      r.ph++;
      r.try = 0;
    } else if (r.try >= 2 && r.ph === 1) {
      r.ph = 0;
    }
    if (r.ph > 1 || r.try >= 5) {
      r.li++;
      r.ph = 0;
      r.try = 0;
    }
    if (r.li >= r.les.length) {
      r.les = null;
      r.help = opt.help;
      if (r.kind === 'prac') {
        r.end = b;
        r.cap = 'That is all of them';
        r.main = NEVER;
        return;
      }
      learned(r);
      stage(r, nx + 4);
      r.cap = 'Here we go. No arrows now: watch and listen';
      r.sub = '';
      return;
    }
    lesson(r, nx);
  }
  /* Expert takes the busiest cues a game has, counted by the steps they ask for */
  function busiest(g, r) {
    if (g.xs) return g.xs;
    const T = g.tl || 4,
      c = [...new Set(g.sets.map((s) => s[2] + s[1]).join(''))]
        .map((t) => {
          const n = r.notes.length,
            q = r.cues.length;
          for (let i = 0; i < 4; i++) g.put(r, t, 9e5 + i * T);
          const v = r.notes.slice(n).filter((x) => !x.no).length;
          r.notes.length = n;
          r.cues.length = q;
          return [t, v];
        })
        .sort((a, b) => b[1] - a[1]);
    const top = c.filter((x, i) => i < 2 || (i < 6 && x[1] >= c[0][1] * 0.75));
    return (g.xs = top
      .map((x) => x[0])
      .reverse()
      .join(''));
  }
  const setOf = (g, r) => {
    const q = g.sets[r.lv] || g.sets[r.df ? 2 + (r.lv % 2) : 1];
    return r.df < 3 ? q[r.df] : q[3] || busiest(g, r);
  };
  function stage(r, base) {
    const g = r.g;
    if (r.df === 3 && !g.free && !g.chart) busiest(g, r);
    r.R = rng(r.seed);
    r.foot = 0;
    r.last = -1; // the same steps every time, whether the moves were explained first or not
    r.lud = undefined;
    r.main = base;
    r.help = opt.help;
    if (r.song) {
      r.end = base + r.song.bt.length - 1;
    } else r.end = base + 128;
    if (g.chart) g.chart(r, base);
    else if (r.song) songChart(r, base);
    else {
      const n = 128 / (g.tl || 4),
        set = setOf(g, r);
      arrange(r, set, n).forEach((t, i) => t !== '_' && g.put(r, t, base + i * (g.tl || 4)));
    }
    r.notes.forEach((n) => {
      if (n.b >= base) n.live = 1;
    });
    r.total = r.notes.filter((n) => n.live).length;
    tidy(r);
  }
  /* your own song: cues go on the bars, busy ones where the song is busy, none where it is silent */
  function songChart(r, base) {
    const g = r.g,
      s = r.song,
      T = g.tl || 4,
      X = r.df === 3,
      df = min(2, r.df + (s.bpm < 98 ? 1 : 0)),
      set = [...new Set(g.sets[3][df] + g.sets[2][df] + g.sets[0][df])]
        .map((t) => [t, g.dens(t)])
        .sort((a, b) => a[1] - b[1])
        .map((a) => a[0]),
      bl = [];
    if (X) {
      set.length = 0;
      set.push(...g.xs);
    }
    for (let i = s.bar + (s.bar < 2 ? 4 : 0); i + T + 1 < s.bt.length; i += T) {
      let o = 0;
      for (let k = 0; k < T; k++) o += s.on[i + k] + 0.6 * s.half[i + k];
      bl.push({ i, l: s.loud(s.bt[i]), o });
    }
    const med = (k) => [...bl].map((b) => b[k]).sort((a, b) => a - b),
      ls = med('l'),
      os = med('o'),
      q = ls[ls.length >> 1] || 1,
      rk = (v) => os.indexOf(v) / os.length;
    let p = '';
    bl.forEach((b, k) => {
      if (b.l < q * 0.2) return;
      const e = clamp(rk(b.o) * 0.8 + (b.l > ls[Math.floor(ls.length * 0.7)] ? 0.2 : 0)),
        lo = X ? min(set.length - 1, Math.floor(e * set.length * 0.6)) : Math.floor(e * (set.length - 1) * 0.55),
        hi = Math.ceil(e * (set.length - 1)) + 1;
      if (r.df === 0 && k % 8 === 7) return;
      let t = b.l < q * 0.45 ? set[0] : k % 4 === 2 && p ? p : set[min(set.length - 1, lo + Math.floor(r.R() * (hi - lo)))];
      if (k % 4 === 0) p = t;
      g.put(r, t, base + b.i);
    });
  }
  function arrange(r, set, n) {
    // phrases repeat like verses, the newest cue closes each section
    const a = [],
      top = set[set.length - 1],
      P = () => pick(r.R, set);
    while (a.length < n) {
      const x = P(),
        y = P(),
        z = P(),
        k = a.length >= n / 2 && a.length < n * 0.62;
      a.push(...(k ? [set[0], set[0], x, set[0]] : [x, y, x, z]), x, y, top, r.df < 1 ? '_' : P());
    }
    a.length = n;
    a[n - 1] = top;
    return a;
  }
  /* beats and seconds: linear, or following the beats found in your own song */
  const tOf = (r, b) => {
    const m = r.main;
    if (!r.song || b <= m) return b * r.spb;
    const t = r.song.bt,
      i = min(t.length - 2, Math.floor(b - m));
    return m * r.spb + t[i] + (t[i + 1] - t[i]) * (b - m - i) - t[0];
  };
  const bOf = (r, s) => {
    const m = r.main;
    if (!r.song || s <= m * r.spb) return s / r.spb;
    const t = r.song.bt,
      x = s - m * r.spb + t[0];
    let i = r.bi || 0;
    while (i > 0 && t[i] > x) i--;
    while (i < t.length - 2 && t[i + 1] <= x) i++;
    r.bi = i;
    return m + i + (x - t[i]) / (t[i + 1] - t[i]);
  };
  const beat = (r) => (r.dead ? r.deadB : bOf(r, r.kind === 'demo' ? now() - r.t0 : clock() - lat() - r.t0));
  function judge(r, n, b, dir) {
    const ms = (b - n.b) * r.spb,
      w = win(),
      q = n.bad || abs(ms) > w[1] ? 0.5 : abs(ms) > w[0] ? 1 : 2; // 2 is Perfect, 1 is Great, a half is Good
    n.hit = q;
    n.hb = b;
    n.hd = dir;
    if (n.live && !r.demo) {
      r[q === 2 ? 'p' : q === 1 ? 'gt' : 'o']++;
      r.errs.push(ms);
    }
    noteDown(r, n, ms * 1000, q);
    r.streak++;
    r.bestS = max(r.bestS, r.streak);
    if (n.live) r.score += Math.round((q === 2 ? 100 : q === 1 ? 75 : 40) * (1 + min(r.streak, 20) / 20));
    r.pop.push({ b, t: q === 2 ? 'Perfect' : q === 1 ? 'Great' : ms < 0 ? 'Good, early' : 'Good, late', q });
    r.g.hit(r, n, b, dir);
    r.last2 = now();
    r.two = !!n.pair || n.dir === JUMP;
    if (n.live) {
      heal(r, q === 2 ? 0.022 : q === 1 ? 0.015 : 0.007);
      warm(r, q);
    }
    juice(r, n, b, q);
    chime(r, q);
  }
  function miss(r, n) {
    n.hit = -1;
    noteDown(r, n, 0, 0);
    if (n.live) {
      r.m++;
      hurt(r);
    }
    r.streak = 0;
    r.pop.push({ b: n.b, t: 'Miss', q: 0 });
    r.g.miss(r, n);
  }
  const slip = (r, n, b) => {
    n.hit = -1;
    noteDown(r, n, 0, 0);
    if (n.live) {
      r.m++;
      hurt(r);
    }
    r.streak = 0;
    r.pop.push({ b, t: 'Not that one!', q: 0 });
    r.g.miss(r, n);
  };
  function step(r, dir) {
    if (r.dead) return;
    const b = beat(r) - offOf(r) / 1000 / r.spb;
    if (r.g.input) return r.g.input(r, dir, b);
    const W = win()[2] / r.spb,
      t = now();
    let c = null;
    if (t - (r.last2 || 0) < (r.two ? 0.16 : 0.05)) return; // the other foot of a double, or a panel that bounces
    for (const n of r.notes)
      if (
        !n.hit &&
        abs(n.b - b) <= W &&
        (n.no || (n.pair ? n.pair.includes(dir) : n.dir > 3 || n.dir === dir)) &&
        (!c || abs(n.b - b) < abs(c.b - b))
      )
        c = n;
    if (c && c.no) {
      slip(r, c, b);
      return;
    }
    if (!c) {
      if (!r.les) r.st.push({ t: tOf(r, b) - tOf(r, r.main), d: dir });
      r.g.stray(r, dir, b, 0.3);
      return;
    } // a loose press never costs anything and never blocks the next one
    if (c.dir === JUMP && opt.jump) {
      if (c.first && c.first[0] !== dir && b - c.first[1] < jw(c) / r.spb) judge(r, c, (b + c.first[1]) / 2, dir);
      else {
        c.first = [dir, b];
        if (c.pair) r.snd((t) => tone(620, t, 0.05, 0.1, 'square'));
      }
      return;
    }
    judge(r, c, b, dir);
  }
  function tick(r) {
    if (r.dead) {
      if (now() - r.dead > 3.4) finish(r);
      return r.deadB;
    }
    const b = beat(r);
    if (r.demo) {
      for (const n of r.notes)
        if (!n.hit && !n.no && n.b <= b) {
          const d = n.dir === ANY ? [R, L, U, D][Math.floor(n.b * 1.7) % 4] : n.pair ? n.pair[0] : n.dir === JUMP ? L : n.dir;
          judge(r, n, n.b, d);
        }
    } else {
      const W = win()[2] / r.spb,
        j = b - offOf(r) / 1000 / r.spb;
      for (const n of r.notes)
        if (n.no) {
          if (!n.hit && j - n.b > W) {
            n.hit = 2;
            if (n.live) {
              r.p++;
              r.streak++;
              r.bestS = max(r.bestS, r.streak);
              heal(r, 0.02);
            }
            r.g.spare && r.g.spare(r, n);
          }
        } else if (!n.hit && j - n.b > W + (n.dir === JUMP && n.first ? jw(n) / r.spb : 0)) miss(r, n);
    }
    if (r.les) lessonTick(r, b);
    r.g.tick && r.g.tick(r, b);
    r.pop = r.pop.filter((p) => b - p.b < 1.6);
    if (b > r.end + (r.demo ? 1 : 2.5)) {
      if (r.demo) {
        if (r.kind === 'prev') preview();
        else run = carry(newRun(r.g, r.lv, r.df, 'demo'));
      } else if (r.kind === 'prac' && !r.g.free) levels();
      else if ((r.broke || (opt.fail === 1 && r.life <= 0)) && !r.dead) collapse(r);
      else finish(r);
    }
    return b;
  }
  setInterval(() => {
    // audio scheduler: music and cues are placed on the audio clock ahead of time
    const r = run;
    if (!r || r.dead || r.kind === 'demo' || !ac || ac.state !== 'running' || (mode !== 'play' && mode !== 'levels')) return;
    const edge = ac.currentTime + 0.15;
    for (;;) {
      const q = r.step / 4,
        sw = r.step % 2 ? (r.mus.sw * r.spb) / 4 : 0,
        t = r.t0 + tOf(r, q) + sw;
      if (t > edge) break;
      const k = r.step - r.main * 4;
      if (t > ac.currentTime - 0.1) {
        if (k < 0 && k >= -16) {
          if (r.step % 4 === 0) {
            rimS(t, 1.6);
            if (!r.demo) tone(k === -4 ? 1300 : 880, t, 0.08, 0.16, 'square');
          }
        }
      }
      r.step++;
    }
    bandPlay(r, edge);
    if (r.song && !r.src && r.main < NEVER) {
      r.src = 1;
      const s = ac.createBufferSource(),
        g = ac.createGain();
      g.gain.value = 0.85;
      const slow = !r.song.buf && r.song.src0,
        k = slow ? r.song.rate : 1;
      s.buffer = r.song.buf || r.song.src0.buf;
      s.playbackRate.value = k;
      s.connect(g);
      g.connect(B.all);
      const at = r.t0 + r.main * r.spb - r.song.bt[0];
      s.start(max(at, ac.currentTime), max(0, ac.currentTime - at) * k);
      B.src = s;
    }
    while (r.ci < r.cues.length && r.t0 + tOf(r, r.cues[r.ci][0]) < edge) {
      const c = r.cues[r.ci++];
      if (!r.demo) c[1](r.t0 + tOf(r, c[0]));
    }
  }, 25);
  setInterval(() => pads(), 4);

  /* ---------- numbers about a chart: what the feet have to do ---------- */
  const statC = {};
  function stats(g, lv, df, song, car1) {
    if (g.free) return null;
    const k = [
      g.id,
      song ? song.sid : lv,
      df,
      opt.gap,
      opt.dbl,
      +opt.jump,
      song?.bpm,
      car1,
      opt.foot,
      opt.dmix,
      opt.dset,
      song ? song.rate : opt.rate,
      df === 4 ? ownId(ownOf(ownKey(song, lv))) : df === 5 ? drillR(drillOf())?.id : 0,
    ].join('|');
    if (statC[k]) return statC[k];
    const r = newRun(g, lv, df, 'stat', song, car1),
      T = [],
      real = song?.hits;
    let ok = 0,
      n = 0,
      j = 0;
    const secs = song ? song.bt[song.bt.length - 1] - song.bt[0] : (r.end - r.main) * r.spb,
      z = tOf(r, r.main);
    for (const q of r.notes) {
      if (!q.live || q.no) continue;
      const t = tOf(r, q.b) - z;
      for (let i = (q.pair || q.dir === JUMP) && opt.jump ? 2 : 1; i--;) T.push(t);
      if (real) {
        const u = t + song.bt[0];
        while (j < real.length && real[j][0] < u - 0.03) j++;
        n++;
        if (j < real.length && real[j][0] <= u + 0.03) ok++;
      }
    }
    let nd = 0,
      nq = [0, 0, 0, 0];
    const kinds = PR.map(() => 0);
    for (const q of r.notes)
      if (q.live && !q.no) {
        if (q.pair) {
          nd++;
          kinds[PR.indexOf(q.pair)]++;
        }
        const u = (((q.b - r.main) % 1) + 1) % 1;
        nq[u < 0.02 || u > 0.98 ? 0 : abs(u - 0.5) < 0.02 ? 1 : 2]++;
      }
    const foot = opt.jump
      ? footing(r.notes.filter((q) => q.live && !q.no).map((q) => ({ t: tOf(r, q.b), dir: q.dir, pair: q.pair })))
      : null;
    let peak = 0,
      pt = 0;
    for (let i = 0, s = 0; i < T.length; i++) {
      while (T[i] - T[s] >= 0.999) s++;
      if (i - s + 1 > peak) {
        peak = i - s + 1;
        pt = T[s];
      }
    }
    const one = [...new Set(r.notes.filter((q) => q.live && !q.no).map((q) => q.b))]
        .map((b) => tOf(r, b) - z)
        .sort((a, b) => a - b),
      lvl = levelOf(one, secs, nd, foot ? foot.n.cross : 0);
    return (statC[k] = {
      lvl,
      nd,
      kinds,
      nq,
      foot,
      steps: r.notes.filter((q) => q.live && !q.no).length,
      presses: T.length,
      secs,
      peak,
      pt,
      avg: T.length / max(1, secs),
      T,
      real: n ? ok / n : null,
    });
  }
  /* presses inside a one-second window that slides through the song: nothing at the bottom, busy on top */
  function statGraph(s, ymax, label = 1) {
    const W = 400,
      Hh = 110,
      N = 240,
      p = [],
      m = [];
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * s.secs;
      let c = 0,
        a = 0;
      for (const x of s.T) {
        const d = abs(x - t);
        if (x >= t - 0.5 && x < t + 0.5) c++;
        if (d < 2.5) a += (1 - d / 2.5) / 2.5;
      }
      p.push([(i / N) * W, Hh - (c / ymax) * (Hh - 6)]);
      m.push([(i / N) * W, Hh - (min(ymax, a) / ymax) * (Hh - 6)]);
    }
    const poly = (q, k) =>
      `<polygon class="${k}" points="0,${Hh} ${q.map((v) => v[0].toFixed(1) + ',' + v[1].toFixed(1)).join(' ')} ${W},${Hh}"/>`;
    const mm = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'),
      st = ymax > 8 ? 4 : ymax > 4 ? 2 : 1,
      gl = [];
    for (let v = st; v <= ymax; v += st) gl.push(v);
    return `<figure class="dens"><div><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="Presses per second through the song, up to ${s.peak}">${gl.map((v) => `<line x1="0" x2="${W}" y1="${Hh - (v / ymax) * (Hh - 6)}" y2="${Hh - (v / ymax) * (Hh - 6)}"/>`).join('')}${poly(p, 'pk')}${poly(m, 'av')}</svg>${gl.map((v) => `<i style="bottom:${(((v / ymax) * (Hh - 6)) / Hh) * 100}%">${v}</i>`).join('')}<i style="bottom:0">0</i></div><figcaption><span>0:00</span><span>Presses per second</span><span>${mm(s.secs)}</span></figcaption></figure>`;
  }
  /* ---------- drawing kit ---------- */
  let X0 = 0,
    X1 = 1280,
    Y0 = 0,
    Y1 = 720;
  const el = (x, y, a, b, f, r = 0) => {
    C.beginPath();
    C.ellipse(x, y, abs(a), abs(b), r, 0, 7);
    C.fillStyle = f;
    C.fill();
  };
  const rr = (x, y, w, h, r, f) => {
    C.beginPath();
    C.roundRect(x, y, w, h, r);
    C.fillStyle = f;
    C.fill();
  };
  const ply = (p, f) => {
    C.beginPath();
    p.forEach(([x, y], i) => (i ? C.lineTo(x, y) : C.moveTo(x, y)));
    C.closePath();
    C.fillStyle = f;
    C.fill();
  };
  const cur3 = (p, w, f) => {
    C.beginPath();
    C.moveTo(...p[0]);
    p.length === 3 ? C.quadraticCurveTo(...p[1], ...p[2]) : C.lineTo(...p[1]);
    C.lineWidth = w;
    C.lineCap = 'round';
    C.strokeStyle = f;
    C.stroke();
  };
  const at = (x, y, f, rot = 0, sx = 1, sy = 1) => {
    C.save();
    C.translate(x, y);
    C.rotate(rot);
    C.scale(sx, sy);
    f();
    C.restore();
  };
  const txt = (
    s,
    x,
    y,
    z,
    f,
    al = 'center',
    ff = SOLO ? '"Gochi Hand","Comic Sans MS",cursive' : '"Dela Gothic One",Outfit,sans-serif',
    wt = 400,
  ) => {
    C.font = wt + ' ' + z + 'px ' + ff;
    C.textAlign = al;
    C.textBaseline = 'middle';
    C.fillStyle = f;
    C.fillText(s, x, y);
  };
  const sky = (a, b, y = 560) => {
    const g = C.createLinearGradient(0, Y0, 0, y);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    C.fillStyle = g;
    C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  };
  const eye = (x, y, r = 6, f = INK) => {
    el(x, y, r, r * 1.25, f);
    el(x + r * 0.3, y - r * 0.4, r * 0.35, r * 0.35, '#fff');
  };
  const rep = (off, w, f) => {
    const s = Math.floor((X0 + off) / w) - 1,
      e = Math.ceil((X1 + off) / w) + 1;
    for (let i = s; i <= e; i++) f(i * w - off, (((i * 7919) % 13) + 13) % 13, i);
  };
  const ARW = [PI, PI / 2, -PI / 2, 0];
  function arrow(x, y, s, d, f, edge) {
    at(
      x,
      y,
      () => {
        C.beginPath();
        [
          [1, 0],
          [0.05, -0.95],
          [0.05, -0.42],
          [-0.9, -0.42],
          [-0.9, 0.42],
          [0.05, 0.42],
          [0.05, 0.95],
        ].forEach(([a, b], i) => (i ? C.lineTo(a * s, b * s) : C.moveTo(a * s, b * s)));
        C.closePath();
        C.lineJoin = 'round';
        if (edge) {
          C.lineWidth = s * 0.35;
          C.strokeStyle = edge;
          C.stroke();
        }
        C.fillStyle = f;
        C.fill();
      },
      ARW[d],
    );
  }
  const foot = (x, y, s, f) =>
    [
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 0],
    ].forEach(([i, j], d) => arrow(x + i * s * 0.52, y + j * s * 0.52, s * 0.34, d, f)); // the four arrows as a sign
  function glyph(x, y, n, s = 26) {
    if (n.no) {
      el(x, y, s * 0.8, s * 0.8, '#6b5a63');
      cur3(
        [
          [x - 10, y - 10],
          [x + 10, y + 10],
        ],
        6,
        '#fff',
      );
      cur3(
        [
          [x + 10, y - 10],
          [x - 10, y + 10],
        ],
        6,
        '#fff',
      );
      return;
    }
    if (n.pair) {
      arrow(x - s * 0.72, y, s * 0.62, n.pair[0], col(n.pair[0]), '#fff');
      arrow(x + s * 0.72, y, s * 0.62, n.pair[1], col(n.pair[1]), '#fff');
      return;
    }
    if (n.dir < 4) {
      arrow(x, y, s * 0.8, n.dir, col(n.dir), '#fff');
      return;
    }
    if (n.dir === JUMP && opt.jump) {
      rr(x - s * 1.25, y - s, s * 2.5, s * 2, s * 0.6, '#ffd23f');
      foot(x - s * 0.52, y, s * 0.8, INK, -1);
      foot(x + s * 0.52, y, s * 0.8, INK);
      return;
    }
    el(x, y, s, s, '#fff');
    foot(x, y, s * 0.8, INK);
  }
  function padMat(x, y, s, lit) {
    // the shared four-arrow pad
    rr(x - s * 1.62, y - s * 1.62, s * 3.24, s * 3.24, s * 0.22, '#ff8a1f');
    rr(x - s * 1.54, y - s * 1.54, s * 3.08, s * 3.08, s * 0.18, '#171114');
    [
      [L, -1, 0],
      [D, 0, 1],
      [U, 0, -1],
      [R, 1, 0],
    ].forEach(([d, i, j]) => {
      const v = lit(d);
      rr(x + i * s - s * 0.46, y + j * s - s * 0.46, s * 0.92, s * 0.92, s * 0.12, v > 0 ? col(d) : '#3a2d33');
      arrow(x + i * s, y + j * s, s * 0.3, d, v > 0 ? '#fff' : col(d));
    });
  }
  /* ---------- life, failing and the punchy bits ---------- */
  /* the four ways to fail, as in Project OutFox: 0 Immediate, 1 EndOfSong (the standard), 2 Off, 3 ImmediateContinue */
  const FAILN = ['Right away', 'At the end', 'Off', 'No way back'],
    MILE = [
      [10, 'Nice'],
      [25, 'Great'],
      [50, 'Wild'],
      [75, 'On fire'],
      [100, 'Unreal'],
      [150, 'Superhuman'],
      [200, 'Legendary'],
    ],
    MILEDOG = [
      [10, 'Groovy'],
      [25, 'Trippy'],
      [50, 'Far out'],
      [75, 'Cosmic'],
      [100, 'Transcendent'],
      [150, 'Beyond words'],
      [200, 'One with the dog'],
    ];
  const full = () => !opt.calm,
    CONF = ['#ff3d5e', '#ffd23f', '#2f8bff', '#59cfc0', '#ff9fc4', '#fff'];
  function heal(r, v) {
    if (r.demo || r.broke) return;
    if (r.life <= 0 && opt.fail === 1) {
      if (r.streak < 5) return;
      r.back = 1;
      r.pop.push({ b: beat(r) + 0.01, t: "You're back!", q: 1 });
    } // an empty bar fills again after five good ones in a row
    r.life = min(1, r.life + v);
    log(r);
  }
  const log = (r) => r.lh.push([r.g.free ? r.g.prog(r) : clamp((beat(r) - r.main) / (r.end - r.main)), r.life]);
  /* the heat builds slowly over a whole song and feeds the picture and the sounds. A miss takes a bite out of it and breaks the dog a little more */
  function warm(r, q) {
    if (r.demo) return;
    r.heat = min(1, (r.heat || 0) + (q === 2 ? 1 : q === 1 ? 0.75 : 0.4) / clamp((r.total || 80) * 0.85, 70, 420));
    if (r.streak % 6 === 0 && r.dmg) r.dmg = max(0, r.dmg - 1);
  }
  const SFXN = ['Normal', 'Loud', 'Soft', 'Off'],
    SFXV = [1, 1.6, 0.5, 0];
  /* the reward for a step: a pluck that climbs with the streak, and more layers the hotter it gets */
  function chime(r, q) {
    if (r.demo) return;
    const h = r.heat || 0,
      v = SFXV[opt.sfx || 0];
    if (!v || !ac || ac.state !== 'running' || q < 1) return;
    const t = ac.currentTime,
      k = ((r.streak - 1) % 8) + Math.min(4, Math.floor(h * 5)),
      n = (i) => hz(r.pc(5 + i));
    if (q === 1) return tone(n(k), t, 0.15, 0.1 * v, 'triangle'); // Great: the same tune, but only one soft note
    tone(n(k), t, 0.2, 0.15 * v, 'triangle');
    tone(n(k) * 2, t, 0.1, 0.07 * v, 'sine');
    hiss(t, 0.022, 0.14 * v, 4200);
    if (h > 0.12) tone(n(k + 2), t + 0.025, 0.2, 0.08 * v, 'triangle');
    if (h > 0.3) {
      tone(n(k + 4), t + 0.05, 0.26, 0.07 * v, 'triangle');
      hiss(t + 0.02, 0.12, 0.05 * v, 7000);
    }
    if (h > 0.45) [0, 1, 2].forEach((i) => tone(n(k + i * 2) * 4, t + 0.05 + i * 0.045, 0.13, 0.03 * v, 'sine'));
    if (h > 0.6) {
      tone(82, t, 0.24, 0.3 * v, 'sine', 38);
      hiss(t, 0.2, 0.06 * v, 1400, 'bandpass');
    }
    if (h > 0.78)
      [0, 2, 4].forEach((i, j) => {
        tone(n(i), t, 0.34, 0.03 * v, 'sawtooth');
        tone(n(i) * 1.006, t + 0.008 * j, 0.34, 0.025 * v, 'sawtooth');
      });
  }
  /* what the dog does, as sounds. All of them are made here: no recordings */
  const DOGFX = {
    /* a small dog: a buzz that jumps up and drops, through the shape of an open mouth, with some breath in it */
    bark(t, v = 1, p = 1.3) {
      const e = t + 0.24,
        g = ac.createGain(),
        a = g.gain,
        sh = ac.createWaveShaper(),
        c = new Float32Array(65);
      for (let i = 0; i < 65; i++) c[i] = Math.tanh((i / 32 - 1) * 2.6);
      sh.curve = c;
      a.setValueAtTime(0, t);
      a.linearRampToValueAtTime(0.23 * v, t + 0.012);
      a.setValueAtTime(0.23 * v, t + 0.055);
      a.exponentialRampToValueAtTime(0.001, t + 0.19);
      g.connect(out);
      const mix3 = ac.createGain();
      mix3.gain.value = 1.5;
      mix3.connect(sh);
      sh.connect(g);
      const F = [
        [620, 2.6, 1],
        [1250, 4, 0.7],
        [2700, 5, 0.3],
      ].map(([f, q, k]) => {
        const n = ac.createGain();
        n.gain.value = k;
        n.connect(mix3);
        const b = filt('bandpass', f * (0.8 + p * 0.18), q, n);
        b.frequency.setValueAtTime(f * 0.75, t);
        b.frequency.linearRampToValueAtTime(f * 1.12, t + 0.05);
        b.frequency.linearRampToValueAtTime(f * 0.7, t + 0.17);
        return b;
      });
      const o = ac.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(190 * p, t);
      o.frequency.exponentialRampToValueAtTime(410 * p, t + 0.04);
      o.frequency.exponentialRampToValueAtTime(170 * p, t + 0.18);
      const s = ac.createBufferSource(),
        ng = ac.createGain();
      s.buffer = nbuf;
      s.loop = true;
      ng.gain.value = 0.5;
      s.connect(ng);
      for (const f of F) {
        o.connect(f);
        ng.connect(f);
      }
      o.start(t);
      s.start(t, Math.random() * 0.5);
      o.stop(e);
      s.stop(e);
    },
    yap(t, v = 1) {
      this.bark(t, v * 1.1, 1.15);
    }, // one woof, not two
    pop(t, v = 1) {
      hiss(t, 0.014, 0.95 * v, 1800);
      tone(1250, t, 0.05, 0.5 * v, 'triangle', 150);
      hiss(t + 0.008, 0.09, 0.34 * v, 900, 'bandpass');
      tone(2100, t + 0.03, 0.09, 0.05 * v, 'sawtooth', 700);
    },
    jump(t, v = 1) {
      v *= 1.35;
      tone(210, t, 0.2, 0.3 * v, 'sine', 680);
      tone(420, t + 0.01, 0.15, 0.09 * v, 'triangle', 1250);
      hiss(t, 0.16, 0.1 * v, 1300, 'bandpass');
      tone(120, t, 0.05, 0.22 * v, 'sine', 70);
    },
    dig(t, v = 1) {
      v *= 1.6;
      for (let i = 0; i < 5; i++) {
        const z = t + i * 0.058;
        hiss(z, 0.042, (0.5 - i * 0.05) * v, i % 2 ? 1050 : 1750, 'bandpass', out, 1.6);
        hiss(z + 0.012, 0.03, 0.14 * v, 3800);
        tone(135 - i * 6, z, 0.045, 0.2 * v, 'sine', 75);
      }
    },
  };
  /* a press that was not asked for: a dead, wooden thud without any tune in it */
  const dull = (r) => {
    const v = SFXV[opt.sfx || 0];
    if (v)
      r.snd((t) => {
        tone(118, t, 0.13, 0.34 * v, 'sine', 62);
        hiss(t, 0.07, 0.3 * v, 240, 'lowpass');
      });
  };
  const earned = (r) => (r.p + r.gt * 0.75 + r.o * 0.4) / max(1, r.total);
  const demoSfx = () => {
    if (ac && opt.sfx !== 3 && run) chime({ streak: 3, heat: 0.7, pc: run.pc }, 2);
  };
  /* a small whimper, and when the life runs out the dog simply lies down for a nap */
  const aww = (t) => {
    const v = SFXV[opt.sfx || 0];
    if (!v) return;
    const g = filt('lowpass', 420, 0.7, out);
    tone(196, t, 0.17, 0.3 * v, 'triangle', 165, g);
    tone(156, t + 0.15, 0.3, 0.3 * v, 'triangle', 104, g);
  };
  function collapse(r) {
    r.broke = 1;
    r.dmg = 5;
    r.deadB = beat(r);
    r.dead = now();
    if (!ac) return;
    const t = ac.currentTime;
    for (const s of [B.src, ...B.srcs]) s?.playbackRate.setTargetAtTime(0.5, t, 0.7);
    B.all.gain.setTargetAtTime(0, t + 0.7, 0.5);
    [7, 5, 4, 2, 0].forEach((i, k) => {
      tone(hz(r.pc(5 + i)), t + 0.35 + k * 0.24, k === 4 ? 1.1 : 0.34, 0.13, 'triangle', hz(r.pc(5 + i)) * 0.985);
      tone(hz(r.pc(i)), t + 0.35 + k * 0.24, k === 4 ? 1.1 : 0.3, 0.08, 'sine');
    });
    tone(210, t + 2, 0.5, 0.07, 'sawtooth', 150);
  }
  function hurt(r, k = 1) {
    if (r.demo || r.dead) return;
    r.hurtT = now();
    r.heat = max(0, (r.heat || 0) * 0.86 - 0.02);
    r.dmg = min(5, (r.dmg || 0) + 1);
    if (ac) aww(ac.currentTime);
    if (r.broke) return;
    r.life = max(r.cs?.safe ? 0.02 : 0, r.life - (r.cs ? r.cs.hurt : [0.045, 0.07, 0.095, 0.11, 0.07, 0.045][r.df]) * k);
    log(r);
    if (r.life <= 0 && opt.fail === 1) {
      r.back = 0;
      return;
    }
    if (r.life <= 0 && opt.fail !== 2) {
      if (opt.fail === 3) {
        r.broke = 1;
        r.pop.push({ b: beat(r), t: 'Failed', q: 0 });
        return;
      }
      collapse(r);
    }
  }
  function burst(r, x, y, n, o = {}) {
    if (!full()) n = Math.ceil(n / 4);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 2 * PI,
        v = (o.v || 420) * (0.35 + Math.random() * 0.9);
      r.fx2.push({
        x,
        y,
        vx: cos(a) * v,
        vy: sin(a) * v - (o.up || 160),
        t: now(),
        l: 0.45 + Math.random() * 0.45,
        c: o.c || CONF[Math.floor(Math.random() * 6)],
        s: 6 + Math.random() * 9,
        r: Math.random() * 6,
      });
    }
    if (r.fx2.length > 260) r.fx2.splice(0, r.fx2.length - 260);
  }
  function juice(r, n, b, q, at) {
    const m =
      (SOLO ? MILEDOG : MILE).find((m) => m[0] === r.streak) ||
      (r.streak > 200 && r.streak % 50 === 0 ? [r.streak, 'Still going'] : null);
    if (m) {
      r.mile = { t: now(), n: m[0], w: m[1] };
      r.snd((t) => {
        [0, 2, 4, 5, 7, 9].forEach((i, k) => tone(hz(r.pc(5 + i)), t + k * 0.045, 0.22, 0.1, 'square'));
        hiss(t, 1.1, 0.16, 5200, 'highpass', B.d);
      });
    }
    if (SOLO) return;
    const [x, y] = at || (r.g.fxp ? r.g.fxp(n) : [640, 400]);
    if (q === 2) {
      r.punch = now();
      r.stopT = now();
      r.stopB = b;
      r.shk = now();
      r.shkA = 5 + min(7, r.streak * 0.12);
      r.rings.push({ x, y, t: now() });
      burst(r, x, y, 12 + min(14, r.streak * 0.3));
      r.snd((t) => {
        tone(105, t, 0.13, 0.42, 'sine', 42);
        hiss(t, 0.018, 0.3, 3500);
      });
    } else {
      burst(r, x, y, 5, { v: 260, c: '#fff' });
      r.snd((t) => tone(105, t, 0.09, 0.22, 'sine', 50));
    }
    if (m) {
      burst(r, x, y, 60, { v: 900, up: 420 });
      r.shkA = 16;
    }
  }
  /* the camera leans into every hit, and bobs with the beat as the streak grows */
  function camera(r, b) {
    if (!full() || SOLO) return [1, 0, 0];
    const p = clamp(1 - (now() - (r.punch || -9)) / 0.16),
      q = clamp(1 - (now() - (r.shk || -9)) / 0.26),
      h = clamp(1 - (now() - (r.hurtT || -9)) / 0.3),
      A = (r.shkA || 0) * q * q + 9 * h * h,
      k = now() * 60;
    return [
      1.012 + 0.035 * p * p + 0.014 * min(1, r.streak / 30) * (1 - (((b % 1) + 1) % 1)) ** 2,
      sin(k * 1.7) * A,
      cos(k * 2.3) * A * 0.8,
    ];
  }
  function seen(r, b) {
    // hit-stop: the picture holds for a blink when you land one, the music never does
    if (SOLO || !full() || !r.stopT) return b;
    const x = now() - r.stopT;
    return x > 0.14 ? b : x < 0.045 ? r.stopB : mix(r.stopB, b, (x - 0.045) / 0.095);
  }
  function sparks(r) {
    const t = now();
    r.fx2 = r.fx2.filter((p) => t - p.t < p.l);
    r.rings = r.rings.filter((p) => t - p.t < 0.35);
    for (const p of r.rings) {
      const u = (t - p.t) / 0.35;
      C.globalAlpha = 1 - u;
      C.lineWidth = 16 * (1 - u) + 2;
      C.strokeStyle = '#fff';
      C.beginPath();
      C.arc(p.x, p.y, 26 + 150 * ease(u), 0, 7);
      C.stroke();
    }
    for (const p of r.fx2) {
      const u = t - p.t,
        x = p.x + p.vx * u,
        y = p.y + p.vy * u + 900 * u * u;
      C.globalAlpha = clamp((p.l - u) * 5);
      at(
        x,
        y,
        () => {
          C.fillStyle = p.c;
          C.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66);
        },
        p.r + u * 9,
      );
    }
    C.globalAlpha = 1;
  }
  const FONT = SOLO ? '"Gochi Hand","Comic Sans MS",cursive' : '"Dela Gothic One",Outfit,sans-serif',
    hue = (h, s, l, a = 1) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;
  function wavy(s, x, y, z, b, f, edge) {
    C.font = '400 ' + z + 'px ' + FONT;
    C.textAlign = 'left';
    C.textBaseline = 'middle';
    const w = C.measureText(s).width;
    let q = x - w / 2;
    [...s].forEach((c, i) => {
      const cw = C.measureText(c).width,
        yy = y + sin(b * PI * 2 + i * 0.7) * z * 0.13;
      C.lineWidth = z * 0.24;
      C.lineJoin = 'round';
      C.strokeStyle = edge;
      C.strokeText(c, q, yy);
      C.fillStyle = f(i);
      C.fillText(c, q, yy);
      q += cw;
    });
  }
  function hudLife(r, b) {
    if (b < r.main - 4 || r.les) return;
    const cap = b < r.main - 0.5 && r.cap;
    if (opt.fail !== 2 && !cap) {
      const w = 400,
        x = 640 - w / 2,
        y = hy() - 56,
        v = r.life,
        lo = v < 0.25,
        p = lo ? 0.5 + 0.5 * sin(now() * 9) : 1;
      rr(x - 6, y - 6, w + 12, 34, 17, SOLO ? '#27408b' : '#1b1418');
      rr(x, y, w, 22, 11, '#ffffff30');
      if (v > 0.01) {
        C.save();
        C.beginPath();
        C.roundRect(x, y, max(22, w * v), 22, 11);
        C.clip();
        if (v >= 0.995)
          for (let i = 0; i < 20; i++) {
            C.fillStyle = hue(i * 18 + now() * 160, 90, 62);
            C.fillRect(x + i * 20, y, 21, 22);
          }
        else {
          C.globalAlpha = lo ? 0.45 + 0.55 * p : 1;
          C.fillStyle = lo ? '#ff3d5e' : v < 0.5 ? '#ffb52e' : '#5fd068';
          C.fillRect(x, y, w, 22);
          C.globalAlpha = 1;
        }
        C.restore();
      }
      if (v <= 0 && opt.fail === 1 && !r.dead)
        txt(max(1, 5 - r.streak) + ' in a row to come back', 640, y + 12, 18, '#fff', 'center', 'Outfit,sans-serif', 800);
      if (r.broke && !r.dead) txt('Failed. Play on!', 640, y + 12, 18, '#fff', 'center', 'Outfit,sans-serif', 800);
    }
    if (r.streak >= 5) {
      const u = clamp(1 - (now() - (r.last2 || 0)) / 0.14),
        x = X1 - 110,
        y = hy() - 74;
      wavy(
        String(r.streak),
        x,
        y,
        54 + 16 * u + min(14, r.streak * 0.12),
        r.streak >= 25 ? b : 0,
        (i) => (r.streak >= 25 ? hue(b * 60 + i * 50, 95, 62) : '#fff'),
        SOLO ? '#27408b' : INK,
      );
      C.font = '800 22px Outfit,sans-serif';
      C.textAlign = 'center';
      C.lineWidth = 7;
      C.lineJoin = 'round';
      C.strokeStyle = SOLO ? '#fdfdf9' : INK;
      C.strokeText('combo', x, y + 50);
      txt('combo', x, y + 50, 22, SOLO ? '#27408b' : '#fff', 'center', 'Outfit,sans-serif', 800);
    }
    const m = r.mile;
    if (m) {
      const u = (now() - m.t) / 1.7;
      if (u < 1) {
        C.globalAlpha = clamp((1 - u) * 4);
        const z = 24 + 30 * ease(u * 5);
        wavy(m.w + '!', 985, hy() - 52 - 8 * u, z, b, (i) => hue(i * 32 + now() * 240, 95, 64), SOLO ? '#27408b' : INK);
        C.globalAlpha = 1;
      }
    }
    const h = clamp(1 - (now() - (r.hurtT || -9)) / 0.35);
    if (h > 0 && !SOLO) {
      C.globalAlpha = h * 0.16;
      C.strokeStyle = '#8d97b5';
      C.lineWidth = 60;
      C.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
      C.globalAlpha = 1;
    }
    if (r.dead) {
      const u = clamp((now() - r.dead) / 0.8);
      C.fillStyle = `rgba(39,64,139,${0.12 * u})`;
      C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      C.globalAlpha = u;
      const z = 70 + 90 * ease(u);
      C.font = '400 ' + z + 'px ' + FONT;
      C.textAlign = 'center';
      C.textBaseline = 'middle';
      C.lineWidth = 20;
      C.lineJoin = 'round';
      C.strokeStyle = '#1b1418';
      C.strokeText('FAILED', 640, 250);
      C.fillStyle = '#ff5b77';
      C.fillText('FAILED', 640, 250);
      txt(SOLO ? 'The dog needs a nap' : 'That was one miss too many', 640, 336, 38, SOLO ? '#27408b' : '#fff', 'center', FONT);
      txt(
        r.deadB >= r.end
          ? opt.fail === 1
            ? 'The life bar was empty at the end'
            : 'The life bar ran out on the way'
          : 'You made it through ' +
              Math.round(100 * (r.g.free ? r.g.prog(r) : clamp((r.deadB - r.main) / (r.end - r.main)))) +
              '%',
        640,
        380,
        26,
        SOLO ? '#27408b' : '#fff',
        'center',
        'Outfit,sans-serif',
        600,
      );
      C.globalAlpha = 1;
    }
  }
  const litNow = (d) => (now() - flash[d] < 0.16 ? 1 : 0);
  let zoom = 640; // visible height: the step bar only takes room while it is teaching
  const helping = (r) => r.help && !r.demo && mode === 'play',
    barOn = (r) => helping(r) || (r.les && !r.demo && mode === 'play'); // barOn: the room for the bar stays during the whole lesson, so the picture does not shift
  /* everything to read is below the ground, because the bees and balloons need the sky */
  const hy = () => min(Y1, zoom);
  function hud(r, b) {
    const live = mode === 'play';
    /* one fade when the arrows go away, one when they come back for the next move. In between nothing gives the timing away */
    const t = now(),
      dt = min(0.05, t - (r.barT || t));
    r.barT = t;
    r.barA = clamp((r.barA ?? +helping(r)) + (helping(r) ? dt : -dt) / 0.45);
    if (live && !r.demo && r.barA > 0.003) {
      C.save();
      C.globalAlpha = ease2(r.barA);
      padMat(150, 640, 38, litNow);
      if (r.g.strip) r.g.strip(r, b);
      else {
        rr(260, 598, 980, 96, 20, '#1b1418ee');
        const x0 = 340,
          sp = 145;
        C.save();
        C.beginPath();
        C.roundRect(260, 598, 980, 96, 20);
        C.clip();
        for (let i = Math.ceil(b - 0.5); i < b + 7; i++) {
          C.fillStyle = i % 4 ? '#4a3a42' : '#8b7a83';
          C.fillRect(x0 + (i - b) * sp - 1.5, 612, 3, 18);
        }
        C.lineWidth = 5;
        C.strokeStyle = '#fff';
        C.beginPath();
        C.arc(x0, 638, 32 * (1 + 0.12 * (1 - (((b % 1) + 1) % 1))), 0, 7);
        C.stroke();
        if (r.help)
          for (const n of r.notes) {
            if (n.hit || n.b < b - 0.6 || n.b > b + 7) continue;
            const x = x0 + (n.b - b) * sp;
            glyph(x, 638, n, 24);
            if (n.lab) txt(n.lab, x, 680, 18, '#fff', 'center', 'Outfit,sans-serif', 600);
          }
        C.restore();
      }
      C.restore();
    }
    if (!live) return;
    C.fillStyle = '#0004';
    C.fillRect(X0, Y0, X1 - X0, 8);
    C.fillStyle = '#fff';
    C.fillRect(X0, Y0, (X1 - X0) * clamp(r.g.prog ? r.g.prog(r) : (b - r.main) / (r.end - r.main)), 8);
    const pr = b < r.main - 4;
    rr(X0 + 24, hy() - 94, 250, 76, 16, SOLO ? '#27408b' : '#1b1418');
    txt(
      pr
        ? 'Get ready'
        : r.g.score
          ? r.g.score(r)
          : String(Math.round(earned(r) * 1e6))
              .padStart(7, '0')
              .replace(/(\d)(\d{3})(\d{3})$/, '$1 $2 $3'),
      X0 + 44,
      hy() - 68,
      28,
      '#fff',
      'left',
    );
    txt(
      pr
        ? 'Enter to skip'
        : (r.song ? r.song.name.slice(0, 24) : (r.cs ? r.car + 1 + '. ' : '') + r.g.lv[r.lv][0]) +
            (r.rate !== 1 ? ', ' + Math.round(r.rate * 100) + '%' : ''),
      X0 + 44,
      hy() - 36,
      19,
      '#d3c6cc',
      'left',
      'Outfit,sans-serif',
    );
    const cap = b < r.main - 0.5 ? r.cap : r.teach && r.g.cap ? r.g.cap(r) : '';
    if (cap) {
      C.font = '600 27px Outfit,sans-serif';
      const w = max(C.measureText(cap).width, 200) + 52,
        h = r.sub ? 88 : 60;
      if (r.g.ink) rr(651 - w / 2, hy() - 22 - h, w + 8, h + 8, 19, r.g.ink);
      rr(655 - w / 2, hy() - 18 - h, w, h, 16, '#fff');
      txt(cap, 655, hy() + 14 - h, 27, INK, 'center', 'Outfit,sans-serif', 600);
      if (r.sub) {
        txt(r.sub, 655, hy() + 48 - h, 20, r.ph ? '#c2183b' : '#5b4852', 'center', 'Outfit,sans-serif', 600);
      }
    }
    const k = r.main - b;
    if (k > 0 && k <= 3) txt(String(Math.ceil(k)), 640, 240, 120, r.g.ink || '#fff');
    else if (k <= 0 && k > -1) txt('Go!', 640, 240, 120, r.g.ink || '#fff');
    hudLife(r, b);
    const p = r.dead ? null : r.pop[r.pop.length - 1];
    if (p) {
      const u = clamp((b - p.b) / 1.1),
        [x, y] = r.g.at || [640, 200];
      if (u < 1) {
        C.globalAlpha = 1 - u ** 4;
        const z = 44 + 16 * (1 - ease(u * 5));
        C.font = '400 ' + z + 'px ' + FONT;
        C.textAlign = 'center';
        C.textBaseline = 'middle';
        C.lineWidth = 12;
        C.lineJoin = 'round';
        C.strokeStyle = INK;
        C.strokeText(p.t, x, y - 24 * ease(u * 2));
        txt(p.t, x, y - 24 * ease(u * 2), z, p.q === 2 ? '#ffe14d' : p.q === 1 ? '#a9ec9b' : p.q ? '#fff' : '#ff9db0');
        C.globalAlpha = 1;
      }
    }
  }
  const bop = (b) => abs(sin(PI * b));
  /* ---------- 7. Scribble dog: a walk through a school notebook ---------- */
  /* two arrows at once are always one thing to do: a balloon up high or down low, a hornet from the top, a bee in the sand, a balloon with a bee, or treasure in a pit */
  const PR = [
    [U, R],
    [D, L],
    [U, L],
    [D, R],
    [L, R],
    [U, D],
  ];
  /* room to read: walking speed in pixels a second, and the least time between two obstacles. 0 is automatic */
  const runPx = () => 4.7 * (opt.spd || 0),
    GAP = [0, 0.25, 0.4, 0.6, 0.9],
    GPN = ['Auto', 'Tight', 'Normal', 'Roomy', 'Wide'],
    DOGX = 290;
  const RB = {
    a: '0 2',
    b: '0 1 2',
    c: '0 1 2 3',
    d: '0 1.5 3',
    e: '0 1 1.5 2',
    f: '0 .5 1 2 3',
    g: '0 1 1.5 2 3',
    h: '0 .5 1 1.5 2 3',
    i: '0 .5 1 1.5 2 2.5 3',
  };
  const rough = (i, t) => {
      const z = sin(i * 127.1 + t * 311.7) * 43758.5453;
      return z - Math.floor(z);
    },
    ease2 = (u) => u * u * (3 - 2 * u);
  const CRAY = ['#ff6b57', '#ffb52e', '#3aa0e8', '#8a63d2', '#ff7fb0'];
  const ribbon = {
    id: 'rib',
    name: 'Scribble dog',
    btn: 4,
    tag: 'A walk in a notebook',
    acc: '#ffb52e',
    at: [620, 585],
    lead: 4,
    skip: (i, lv) => i === 2 && lv !== 2 && !opt.dbl,
    ink: '#27408b',
    text: 'A doodled dog walks through a school notebook. Jump the hole ▲, dig up what is buried ▼, pop the balloon ▶, and bark at the bee ◀. Play well and the page starts to sway.',
    lv: [
      ['First page', 'swing', 48, 'maj', 104, [0, 5, 1, 4], [3, 4, 2, 5], '#fff', '#fff'],
      ['Margin notes', 'bossa', 52, 'dor', 112, [0, 3, 0, 4], [5, 3, 6, 4], '#fff', '#fff'],
      ['Two at once', 'latin', 57, 'min', 116, [0, 5, 6, 4], [3, 6, 2, 5], '#fff', '#fff'],
      ['Last bell', 'brk', 55, 'min', 126, [0, 6, 5, 4], [5, 6, 0, 2], '#fff', '#fff'],
      ['Puddle hop', 'ska', 53, 'maj', 132, [0, 3, 4, 3], [5, 3, 1, 4], '#fff', '#fff'],
      ['Sunday nap', 'lofi', 50, 'dor', 84, [0, 3, 6, 2], [5, 4, 3, 4], '#fff', '#fff'],
      ['Beach ball', 'reggae', 55, 'maj', 88, [0, 4, 5, 3], [3, 0, 1, 4], '#fff', '#fff'],
      ['Left sock blues', 'funk', 52, 'mix', 102, [0, 0, 3, 0], [3, 6, 4, 4], '#fff', '#fff'],
      ['Paper planes', 'disco', 57, 'min', 118, [0, 5, 2, 6], [3, 4, 5, 6], '#fff', '#fff'],
      ['Squeaky toy', 'chip', 48, 'maj', 138, [0, 4, 5, 3], [5, 2, 3, 4], '#fff', '#fff'],
      ['Barn door', 'barn', 50, 'maj', 126, [0, 3, 0, 4], [3, 0, 1, 4], '#fff', '#fff'],
      ['Pencil parade', 'march', 53, 'maj', 116, [0, 4, 0, 4], [5, 1, 3, 4], '#fff', '#fff'],
      ['Music box', 'box', 57, 'maj', 92, [0, 5, 3, 4], [2, 5, 1, 4], '#fff', '#fff'],
      ['Night bus', 'synth', 52, 'min', 108, [0, 5, 2, 6], [5, 6, 0, 4], '#fff', '#fff'],
      ['Hot pavement', 'samba', 50, 'maj', 112, [0, 1, 4, 0], [5, 1, 3, 4], '#fff', '#fff'],
      ['Rubber boots', 'house', 55, 'min', 122, [0, 2, 6, 3], [5, 6, 3, 4], '#fff', '#fff'],
      ['Chalk storm', 'rock', 52, 'min', 134, [0, 5, 6, 0], [3, 5, 2, 6], '#fff', '#fff'],
      ['Lamp post tango', 'latin', 50, 'min', 104, [0, 4, 0, 4], [3, 0, 5, 4], '#fff', '#fff'],
      ['Blinking cursor', 'tech', 53, 'dor', 130, [0, 0, 6, 3], [5, 5, 3, 4], '#fff', '#fff'],
      ['Slow river', 'bossa', 55, 'maj', 96, [0, 5, 1, 4], [2, 5, 1, 4], '#fff', '#fff'],
      ['Biscuit thief', 'swing', 57, 'min', 128, [0, 3, 0, 4], [3, 6, 2, 4], '#fff', '#fff'],
      ['Cat next door', 'brk', 50, 'dor', 134, [0, 2, 3, 6], [5, 3, 1, 4], '#fff', '#fff'],
      ['Moon homework', 'lofi', 57, 'maj', 78, [0, 2, 3, 4], [5, 2, 1, 4], '#fff', '#fff'],
      ['Zoomies', 'chip', 55, 'min', 152, [0, 6, 5, 6], [3, 2, 5, 4], '#fff', '#fff'],
    ],
    sets: [
      ['abb', 'bbcd', 'bcde', 'efgh'],
      ['bbc', 'bcde', 'cdef', 'fghh'],
      ['abbA', 'bcAB', 'cdeAB', 'fghAB'],
      ['bAB', 'cdeBA', 'efgBA', 'ghhiB'],
    ],
    les: [
      [
        ['A hole: jump over it ▲', 'UU'],
        ['Something is buried: dig it up ▼', 'DD'],
        ['A balloon: pop it ▶', 'RR'],
        ['A bee dives from above: bark at it ◀', 'LL'],
      ],
      [],
      [
        ['Balloon up high: jump and pop, ▲ ▶ together', '00'],
        ['A bee in the sand: dig and bark, ▼ ◀ together', '11'],
        ['A hornet from the very top: jump and bark, ▲ ◀ together', '22'],
        ['Balloon on the ground: duck and pop, ▼ ▶ together', '33'],
        ['A balloon and a bee: pop and bark at once, ◀ ▶ together', '44'],
        ['Treasure in the pit: jump in and grab it, ▲ ▼ together', '55'],
      ],
      [],
    ],
    add(r, b, d, pair) {
      r.n(b, pair ? JUMP : d, { pair, lab: pair ? 'Both' : '', c: Math.floor(r.R() * 5) });
      (pair || [d]).forEach((q) =>
        r.cue(b - 1, (t) =>
          q === L
            ? (tone(430, t, r.spb * 0.8, 0.05, 'sawtooth', 300), tone(441, t, r.spb * 0.8, 0.05, 'sawtooth', 306))
            : q === U
              ? tone(hz(r.pc(4)), t, 0.12, 0.12, 'sine', hz(r.pc(4)) * 1.5)
              : q === D
                ? tone(hz(r.pc(2)), t, 0.1, 0.14, 'triangle', hz(r.pc(2)) * 0.8)
                : tone(hz(r.pc(9)), t, 0.1, 0.1, 'triangle'),
        ),
      );
    },
    put(r, t, b, les) {
      const one = (o) => this.add(r, b + o, r.dir(0.6), 0),
        two = (o, k) => {
          r.last = -1;
          this.add(r, b + o, 0, PR[k]);
        };
      if (les && DIR[t] !== undefined) {
        this.add(r, b, DIR[t], 0);
        this.add(r, b + 2, DIR[t], 0);
        return;
      }
      if (les && PR[t]) {
        two(0, t);
        two(2, t);
        return;
      }
      if (t === 'x') {
        [U, D, R, L].forEach((d, i) => this.add(r, b + i, d, 0));
        return;
      }
      if (t === 'A') {
        two(0, Math.floor(r.R() * 6));
        two(2, Math.floor(r.R() * 6));
        return;
      }
      if (t === 'B') {
        one(0);
        one(1);
        two(2, Math.floor(r.R() * 6));
        return;
      }
      RB[t].split(' ').forEach((x) => one(+x));
    },
    /* one way to make steps for every kind of music: all notes that can be heard are candidates, the strongest come first,
    and the difficulty says how many fit into a second. So harder is always busier */
    chart(r, m) {
      const c = [],
        df = r.df,
        put = (b, e, g) => {
          if (e > 0) c.push({ b, e, g });
        },
        grid = [1.1, 0.35, 0.75, 0.3];
      if (r.song) {
        const { on, half, q1, q3, lo, bar } = r.song,
          lm = [...lo].sort((a, b) => a - b)[lo.length >> 1] || 1,
          s = on.filter((v) => v > 0).sort((a, b) => a - b),
          u = s[Math.floor(s.length * 0.6)] || 1;
        for (let i = 4; i < on.length - 2; i++) {
          if (lo[i] < lm * 0.2) {
            LAB && (on[i] || half[i]) && LAB.c.push({ b: m + i, e: on[i] / u, g: 0, why: 'quiet' });
            continue;
          }
          const g = (i - bar + 8) % 4,
            w = clamp(lo[i] / lm, 0.55, 1.25),
            q = (v) => Math.min(1.6, v / u) * w;
          if (on[i]) put(m + i, q(on[i]) + grid[g], g);
          if (half[i]) put(m + i + 0.5, q(half[i]) * 0.85, 5);
          if (q1[i]) put(m + i + 0.25, q(q1[i]) * 0.5, 9);
          if (q3[i]) put(m + i + 0.75, q(q3[i]) * 0.55, 9);
        }
      } else {
        const W = {
          lead: 1,
          kick: 0.75,
          snare: 0.75,
          clap: 0.75,
          tom: 0.7,
          bass: 0.35,
          chord: 0.35,
          rim: 0.3,
          cow: 0.2,
          cgh: 0.25,
          cgl: 0.25,
          crash: 0.4,
        };
        for (let k = 0; k < 512; k++) {
          let e = 0;
          for (const a of r.mus.ev[k] || [])
            e += (W[a[0]] || 0) * (a[0] === 'lead' || a[0] === 'snare' ? (a[0] === 'lead' ? 1 : min(1, a[1])) : 1);
          const p = k % 4;
          if (e > 0.3)
            put(
              m + (k + (k % 2 ? r.mus.sw : 0)) / 4,
              p === 0 ? e * 0.6 + grid[(k >> 2) % 4] : p === 2 ? e * 0.55 : e * 0.33,
              p === 0 ? (k >> 2) % 4 : p === 2 ? 5 : 9,
            );
        }
      }
      this.lay(r, c, m);
    },
    lay(r, l, m) {
      if (r.own?.mix) {
        const k = drillNotes(r, l, m);
        if (LAB) {
          const on = new Set(k),
            T = k.flatMap((n) => (n.pair ? [n.t, n.t] : [n.t])),
            pg = r.own.pg || 0.3;
          for (const n of l) {
            const by = on.has(n) ? null : k.find((q) => abs(q.t - n.t) < (q.pair || n.pair ? pg : 0.085) - 0.012);
            n.why = on.has(n) ? 'on' : by ? 'close' : 'plan';
            if (by) {
              n.by = by.t;
              n.need = by.pair || n.pair ? pg : 0.085;
            }
          }
          LAB.c.push(...l);
          LAB.X = [
            Math.max(1, ...T.map((t) => T.filter((x) => x >= t && x < t + 1).length)),
            +(T.length / max(1, (r.end - m) * r.spb * r.rate)).toFixed(2),
            r.own.mix[2] ? 0.085 : (r.spb * r.rate) / (r.own.mix[1] ? 2 : 1),
          ];
        }
        return this.steps(r, k);
      }
      const df = r.df,
        cs = r.cs,
        o = r.own,
        X = o
          ? [max(o.a < 1 ? 1 : 2, Math.round(o.a * 2)), o.a, 0.1]
          : cs
            ? [cs.peak, cs.avg, cs.gap]
            : [
                [2, 1.15, 0.46],
                [3, 2.05, 0.27],
                [5, 3.25, 0.17],
                [9, 5, 0.105],
              ][df],
        gap = GAP[opt.gap] || X[2],
        dbl = opt.dbl || (r.lv === 2 && !r.song),
        per = o
          ? min(
              o.a * r.spb * r.rate,
              (l.filter((n) => (o.q === 0 ? n.g % 2 === 0 : n.g < [0, 4, 4, 9, 9, 99][o.q])).length / max(1, r.end - r.main)) *
                (o.q === 2 || o.q === 4 ? 1.15 : 1),
            )
          : 0,
        every = o
          ? ((s) =>
              s ? [2, 4, 8, 16, 32].reduce((a, b) => (abs(Math.log(b * s * per)) < abs(Math.log(a * s * per)) ? b : a)) : 0)(
              OWNDS[o.d],
            )
          : cs
            ? cs.every
            : [0, 16, 8, 4][df],
        keep = [];
      const all = l;
      for (const n of l) n.t = tOf(r, n.b) * r.rate;
      if (o) l = l.filter((n) => (o.q === 0 ? n.g === 0 || n.g === 2 : n.g < [0, 4, 9, 9, 99, 99][o.q]));
      else if (cs ? cs.i < 4 : df === 0) l = l.filter((n) => n.g < 4);
      else if (cs ? cs.i < 19 || r.mus.sw > 0.15 : df === 1) l = l.filter((n) => n.g < 9);
      if (LAB) {
        const s = new Set(l);
        for (const n of all) if (!s.has(n)) n.why = 'fine';
        LAB.c.push(...all);
        LAB.X = [X[0], X[1], gap];
      }
      // doubles: on the first beat of some bars, more often when it is harder
      const bars = [...new Set(l.filter((n) => n.g === 0 || (every === 2 && n.g === 2)).map((n) => n.b))].sort((a, b) => a - b),
        ev = every === 2 ? 1 : every / 4;
      if (dbl && every)
        l.forEach((n) => {
          if ((n.g === 0 || (every === 2 && n.g === 2)) && bars.indexOf(n.b) % ev === ev >> 1) {
            n.pair = 1;
            n.e += 0.8;
          }
        });
      const near = (t, w) => {
          let c = 0;
          for (const k of keep) if (abs(k.t - t) <= w) c += k.pair ? 2 : 1;
          return c;
        },
        peak = (n) => {
          const q = [];
          for (const k of keep) if (abs(k.t - n.t) < 1.0) q.push(k);
          q.push(n);
          q.sort((a, b) => a.t - b.t);
          let best = 0;
          for (let i = 0; i < q.length; i++) {
            let c = 0;
            for (let j = i; j < q.length && q[j].t - q[i].t < 1.0; j++) c += q[j].pair ? 2 : 1;
            best = max(best, c);
          }
          return best;
        };
      let quick = 0,
        few = 0;
      const long = l.length ? Math.max(...l.map((n) => n.t)) - Math.min(...l.map((n) => n.t)) : 0,
        es = l.map((n) => n.e).sort((a, b) => a - b),
        md = es[es.length >> 1] || 1;
      l.sort((a, b) => b.e - a.e || a.b - b.b).forEach((n) => {
        const f = clamp(0.75 + (0.3 * n.e) / md, 0.85, 1.2); // busy moments may be a little busier
        const need = (k) =>
            k.pair || n.pair ? max(gap, o ? [0.5, 0.36, 0.26][o.f] : cs ? cs.pg : [0.6, 0.5, 0.38, 0.3][df]) : gap,
          by = keep.find((k) => abs(k.t - n.t) < need(k) - 0.012),
          no = (why, o) => {
            if (LAB) Object.assign(n, { why }, o);
          };
        if (by) return no('close', { by, need: need(by) });
        const q4 = near(n.t, 2) + 1;
        if (q4 > X[1] * 4 * f) return no('full', { have: q4 - 1, max: X[1] * 4 * f });
        const pk = peak(n);
        if (pk > X[0]) return no('peak', { have: pk, max: X[0] });
        if (o && ((o.q === 2 && n.g === 5) || (o.q === 4 && n.g === 9))) {
          if (few >= (o.q === 2 ? 0.13 : 0.09) * o.a * long) return no('few');
          few++;
        }
        if (cs) {
          // quick notes are rationed in the career
          let c = 1,
            t = n.t,
            q = 0;
          const ts = keep.map((k) => k.t).sort((a, b) => a - b);
          for (let i = ts.length - 1; i >= 0; i--)
            if (ts[i] < t) {
              if (t - ts[i] < 0.3) {
                c++;
                t = ts[i];
              } else break;
            }
          t = n.t;
          for (const z of ts)
            if (z > t) {
              if (z - t < 0.3) {
                c++;
                t = z;
              } else break;
            }
          if (c > 1 && (c > cs.row || quick >= cs.fast * cs.avg * long)) return no('quick');
          if (c > 1) quick++;
        }
        no('on');
        keep.push(n);
      });
      this.steps(
        r,
        keep.sort((a, b) => a.b - b.b),
      );
    },
    steps(r, keep) {
      const df = r.df,
        cs = r.cs;
      easyFeet(r, keep, r.ft).forEach((d, i) =>
        this.add(r, keep[i].b, d.length > 1 ? 0 : d[0], d.length > 1 ? PR.find((p) => p.includes(d[0]) && p.includes(d[1])) : 0),
      );
      const g = keep
          .slice(1)
          .map((n, i) => (n.t - keep[i].t) / r.rate)
          .sort((a, b) => a - b),
        tight = g[Math.floor(g.length * 0.06)] || 1;
      r.s.apx = clamp((cs ? 200 : 175) / tight, 470, df > 2 ? 1080 : 820);
      r.s.px = runPx() || r.s.apx;
    },
    /* any move may be made at any time. A move that was right is always shown to the end */
    stray(r, d, b, secs) {
      const o = r.s.act;
      if (!(o?.ok && b - o.b < o.du)) r.s.act = { b, sh: [d], du: secs / r.spb };
      dull(r);
    },
    init(r) {
      r.s.h = 3;
      r.s.fx = [];
      r.s.px = runPx() || 470;
    },
    hit(r, n, b) {
      const s = r.s,
        w = n.pair || [n.dir],
        H = (d) => w.includes(d);
      s.rip = (s.rip || []).slice(-7);
      s.rip.push({ t: now(), x: DOGX + 30, a: n.hit === 2 ? 1 : 0.55 });
      if (n.hit === 2) s.joy = now();
      s.h = min(10, s.h + (n.hit === 2 ? 0.3 : 0.18));
      s.act = {
        b: n.hb,
        sh: w,
        ok: 1,
        pair: !!n.pair,
        du:
          (H(U) && H(D)
            ? clamp(290 / (s.px || 470), 0.4, 0.62)
            : H(L) && H(R)
              ? 0.46
              : H(L) && H(D)
                ? 0.66
                : H(U)
                  ? n.pair
                    ? 0.56
                    : clamp(240 / (s.px || 470), 0.36, 0.52)
                  : H(D)
                    ? 0.52
                    : 0.36) / r.spb,
      };
      const f = (k, o) => s.fx.push({ t: now(), k, c: n.c, ...o });
      if (H(U) && H(D)) f('pit');
      else {
        if (H(R)) f('pop', { y: H(U) ? -285 : H(D) ? -40 : -126 });
        if (H(D) && !H(R)) f('dig', { no: H(L) });
      }
      if (r.streak % 8 === 0) f('love');
      /* right on time: the bright version of the sound with a happy little run on top. A bit off: only the plain version */
      const v = SFXV[opt.sfx || 0],
        P = n.hit === 2;
      if (opt.dogfx)
        r.snd((t) => {
          const k = P ? 1 : 0.75;
          if (H(U)) DOGFX.jump(t, k);
          if (H(D) && !H(R)) DOGFX.dig(t + (H(U) ? 0.1 : 0), k);
          if (H(R)) DOGFX.pop(t, k);
          if (H(L)) DOGFX.yap(t + (H(D) ? 0.21 : H(R) ? 0.05 : H(U) ? 0.07 : 0), k);
        });
      if (v)
        r.snd((t) => {
          const up = (a, z = 0, l = 0.1, g = 0.05) =>
            a.forEach((i, k) => {
              tone(hz(r.pc(i)), t + z + k * g, 0.2, l * v, 'triangle');
              tone(hz(r.pc(i)) * 2, t + z + k * g, 0.12, l * 0.45 * v, 'sine');
            });
          if (P) {
            if (H(D) && !H(R)) up(H(U) ? [10, 12, 14, 17, 19] : [10, 12, 14], H(U) ? 0.22 : 0.17, H(U) ? 0.11 : 0.08);
            up([10, 12, 14], 0, n.pair ? 0.13 : 0.1, 0.055);
            hiss(t + 0.03, 0.16, 0.045 * v, 8500);
          } else tone(hz(r.pc(7)), t, 0.11, 0.09 * v, 'triangle');
          kickS(t, (P ? 0.25 : 0.14) * v);
        });
    },
    miss(r, n) {
      r.s.h = max(0, r.s.h - 1);
      r.s.bad = now();
      (r.s.rip ||= []).push({ t: now(), x: DOGX + 30, a: -0.7, j: 1 });
      if (!n.pair && n.dir === U) {
        r.s.fall = now();
        r.snd((t) => tone(260, t, 0.35, 0.12 * SFXV[opt.sfx || 0], 'sine', 80));
      }
    },
    draw(r, b) {
      drawDog(r, b);
    },
  };

  /* ---------- the drawing ---------- */
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
    blend = (a, c, u) => {
      const p = hex(a),
        q = hex(c);
      return `rgb(${p.map((v, i) => Math.round(mix(v, q[i], clamp(u)))).join(',')})`;
    },
    PAPER = '#fdfdf9',
    PEN = '#27408b';
  /* how far along the road the dog is at a beat. When a new song brings another speed, he gets there little by little, and whatever stands on the road stays where it stands */
  function ground(r, b) {
    const z = r.s.pz,
      p = r.s.px || 470;
    if (!z) return b * r.spb * p;
    const t = (b - z.b) * r.spb;
    return t <= 0 ? t * z.p0 : z.p1 * t + ((z.p0 - z.p1) * (1 - Math.exp(-z.k * t))) / z.k;
  }
  function drawDog(r, b) {
    const s = r.s,
      PX = DOGX,
      GY = 470,
      tn = now(),
      T0 = Math.floor(tn * 2.5),
      Tu = ease2(tn * 2.5 - T0);
    s.fx ||= [];
    /* when a new song took over (in the menus): its own speed and its own beat come little by little, so that nothing jumps */
    if (s.pz) {
      const t = (b - s.pz.b) * r.spb;
      s.px = s.pz.p1 + (s.pz.p0 - s.pz.p1) * Math.exp(-max(0, t) * s.pz.k);
      if (t * s.pz.k > 9) {
        s.px = s.pz.p1;
        s.pz = 0;
      }
    }
    if (r.sb) {
      const e = Math.round(r.sb / 2) * 2,
        d = e - r.sb;
      r.sb = abs(d) < 0.004 ? e : r.sb + clamp(d * 0.03, -0.012, 0.012);
    }
    const V = (s.px || 470) * r.spb,
      D0 = ground(r, b),
      Q = b + (r.sb || 0),
      dQ = clamp(Q - (s.lq ?? Q), -0.2, 2);
    s.lq = Q;
    s.od = (s.od ?? Q * V) + dQ * V;
    s.lph = (s.lph ?? ((s.px || 470) / 470) * Q * PI * 2) + ((s.px || 470) / 470) * dQ * PI * 2;
    s.edge = X1 - PX + 300;
    const J = (i, k = 2) => (mix(rough(i, T0), rough(i, T0 + 1), Tu) - 0.5) * k * 2;
    /* first everything starts to sway, much later the colours let go. A miss calms it down again */
    const heat = r.dead ? 0 : min(opt.calm ? 0.35 : 1, r.heat || 0),
      lag = (k, to, up, dn) => (s[k] = (s[k] || 0) + (to - (s[k] || 0)) * (to > (s[k] || 0) ? up : dn));
    const wv = lag('wv', heat ** 0.7, 0.03, 0.05),
      tr = lag('trip', clamp((heat - 0.42) / 0.58) ** 1.35, 0.02, 0.07),
      dm = lag('dm', (r.dmg || 0) / 5, 0.08, 0.08),
      H = Q * 13,
      bp = (1 - (((b % 1) + 1) % 1)) ** 2;
    s.rip = (s.rip || []).filter((q) => tn - q.t < 1.5);
    const rwT = (s.rwT ||= new Float32Array(1600));
    rwT.fill(9e9);
    const rw = (x) => {
        if (!s.rip.length) return 0;
        const i = (x + 2400) / 5,
          j = Math.floor(i);
        if (j < 0 || j > 1597) return rw1(x);
        if (rwT[j] > 1e9) rwT[j] = rw1(j * 5 - 2400);
        if (rwT[j + 1] > 1e9) rwT[j + 1] = rw1(j * 5 - 2395);
        return rwT[j] + (rwT[j + 1] - rwT[j]) * (i - j);
      },
      rw1 = (x) => {
        let v = 0;
        for (const q of s.rip) {
          const u = tn - q.t,
            d = abs(x - q.x);
          v +=
            q.a *
            Math.exp(-u * (q.j ? 5 : 3)) *
            sin(q.j ? u * 50 - d * 0.06 : u * 21 - d * 0.014) *
            Math.exp(-d / (200 + 1100 * u));
        }
        return v;
      },
      cm = opt.calm ? 0.4 : 1;
    const wav = (x, y, A) => sin(x * 0.009 + (Q * PI) / 2 + y * 0.021) * A + sin(x * 0.022 - (Q * PI) / 4 + y * 0.05) * A * 0.5;
    const gy = (x) =>
      cm * (rw(x) * (18 + 44 * wv) + wv * 27 * sin(x * 0.0095 + (Q * PI) / 2) + wv * wv * 13 * sin(x * 0.024 - Q * PI));
    const line = (y, A, w, c, D = DEEP.paper) => {
      const e = spread(D);
      if (w) C.beginPath();
      for (let x = X0 - 20 - e, on = 0; x <= X1 + 40 + e; x += 32) {
        const p = point3(x, y + wav(x, y, A) + rw(x) * (7 + 30 * wv) * cm, D);
        on ? C.lineTo(...p) : C.moveTo(...p);
        on = 1;
      }
      if (w) {
        C.lineWidth = w;
        C.strokeStyle = c;
        C.stroke();
      }
    };
    C.lineCap = C.lineJoin = 'round';
    C.fillStyle = tr > 0.03 ? hue(H, 95, 99 - 13 * tr) : PAPER;
    C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    if (tr > 0.5 && fbk && !opt.calm) {
      C.save();
      C.globalAlpha = (0.62 * (tr - 0.5)) / 0.5;
      const z = 1.03 + 0.025 * bp;
      C.translate(PX + 260, 330);
      C.rotate(0.014 * sin((Q * PI) / 8));
      C.scale(z, z);
      C.translate(-PX - 260, -330);
      C.drawImage(fbk, X0, Y0, X1 - X0, Y1 - Y0);
      C.restore();
    }
    if (tr > 0.3 && !opt.calm)
      stand(1010, 120, DEEP.sun, () => {
        const al = clamp((tr - 0.3) * 2.6);
        for (let i = 0; i < 11; i++) {
          const q = (i + Q * 0.5) % 11;
          C.globalAlpha = al * 0.75 * clamp((11 - q) / 3);
          C.beginPath();
          C.arc(1010, 120, 40 + q * 112, 0, 7);
          C.lineWidth = 30 + 14 * bp;
          C.strokeStyle = hue(i * 98 + H * 2, 95, 74);
          C.stroke();
        }
        C.globalAlpha = 1;
      });
    if (tr > 0.65 && !opt.calm)
      stand(1010, 120, DEEP.sun, () => {
        C.globalAlpha = (tr - 0.65) * 1.5;
        for (let i = 0; i < 14; i++)
          at(1010, 120, () => el(210 + 30 * bp, 0, 120, 26, hue(i * 51 + H * 4, 95, 72)), (i * 2 * PI) / 14 + Q * 0.16);
        C.globalAlpha = 1;
      });
    const ey = view.on ? (Y1 - Y0) * 0.3 : 0,
      hid = view.on ? (X1 - X0) * 0.1 : 0;
    if (tr < 0.02) {
      C.beginPath();
      for (let y = Math.floor((Y0 - ey) / 42) * 42 + 8; y < Y1 + 30 + ey; y += 42) line(y, 34 * wv * cm, 0);
      C.lineWidth = 2 + 2 * wv + 3 * tr;
      C.strokeStyle = blend('#bcd7f2', '#93bdec', wv * 1.5);
      C.stroke();
    } else
      for (let y = Math.floor((Y0 - ey) / 42) * 42 + 8; y < Y1 + 30 + ey; y += 42)
        line(y, 34 * wv * cm, 2 + 2 * wv + 3 * tr, hue(mix(212, y * 0.9 + H * 3, clamp(tr * 3)), 70 + 25 * tr, 80 - 10 * tr));
    if (tr > 0.08) {
      const al = clamp((tr - 0.08) * 2.5);
      for (let i = 0; i < 7; i++) {
        C.globalAlpha = al * 0.85;
        line(150 + i * 23 + 30 * sin((Q * PI) / 8), 20 + 48 * tr, 24, hue(i * 47 + H * 4, 95, 70));
      }
      C.globalAlpha = 1;
    }
    C.beginPath();
    for (let y = Y0 - 20 - ey; y <= Y1 + 40 + ey; y += 30) {
      const p = point3(X0 - hid + 47 + sin(y * 0.014 + (Q * PI) / 2) * 15 * wv * cm, y, DEEP.page);
      y < Y0 - ey ? C.moveTo(...p) : C.lineTo(...p);
    }
    C.lineWidth = 3;
    C.strokeStyle = '#f2a3ad';
    C.stroke();
    for (let y = Y0 + 70; y < Y1; y += 150) el(...point3(X0 - hid + 22, y, DEEP.page), 10, 10, '#d9dde2');
    const far = (c, h, l = 80) => (tr < 0.12 ? c : hue(h + H * 3, 85, l)),
      up = 30 * wv * bp;
    let SC = 0; // how much the scenery bends
    const k = (p, w = 5, c = PEN, cl) => {
      C.beginPath();
      p.forEach(([i, j], q) => {
        const u = i + J(q + i, 1.4) + (SC ? SC * 0.7 * sin(j * 0.021 + (Q * PI) / 4) : 0),
          v = j + J(q + j * 3, 1.4) + (SC ? SC * sin(i * 0.012 + (Q * PI) / 2 + j * 0.01) : 0);
        q ? C.lineTo(u, v) : C.moveTo(u, v);
      });
      if (cl) {
        C.closePath();
        C.fillStyle = cl;
        C.fill();
      }
      C.lineWidth = w;
      C.strokeStyle = c;
      C.stroke();
    };
    /* a soft closed or open curve through the points */
    const S = (p, w, c, cl, open) => {
      const n = p.length,
        q = p.map(([x, y], i) => [x + J(i * 7 + x, 0.9), y + J(i * 3 + y, 0.9)]),
        m = (a, z) => [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2];
      C.beginPath();
      if (open) {
        C.moveTo(...q[0]);
        for (let i = 1; i < n - 1; i++) {
          const e = i < n - 2 ? m(q[i], q[i + 1]) : q[n - 1];
          C.quadraticCurveTo(...q[i], ...e);
        }
        if (n === 2) C.lineTo(...q[1]);
      } else {
        C.moveTo(...m(q[n - 1], q[0]));
        for (let i = 0; i < n; i++) C.quadraticCurveTo(...q[i], ...m(q[i], q[(i + 1) % n]));
        C.closePath();
      }
      if (cl) {
        C.fillStyle = cl;
        C.fill();
      }
      if (w) {
        C.lineWidth = w;
        C.strokeStyle = c;
        C.stroke();
      }
    };
    const ring = (cx, cy, q, cl, w = 5, sy = 1, n = 14, c = PEN) =>
      k(
        Array.from({ length: n + 1 }, (_, i) => [cx + cos((i / n) * 2 * PI) * q, cy + sin((i / n) * 2 * PI) * q * sy]),
        w,
        c,
        cl,
      );
    const heart = (x, y, z, c = '#ff7f9c') =>
      at(
        x,
        y,
        () =>
          S(
            [
              [0, 14],
              [-17, 0],
              [-15, -16],
              [-2, -13],
              [0, -6],
              [2, -13],
              [15, -16],
              [17, 0],
            ],
            3,
            PEN,
            c,
          ),
        sin(tn * 5 + x) * 0.15,
        z,
        z,
      );
    const star = (z, c, w = 5) =>
      S(
        Array.from({ length: 10 }, (_, i) => {
          const a = -PI / 2 + (i * PI) / 5,
            q = i % 2 ? z * 0.62 : z * 1.22;
          return [cos(a) * q, sin(a) * q];
        }),
        w,
        PEN,
        c,
      );
    // far doodles
    SC = 17 * wv * cm;
    const far3 = [],
      put3 = (D, x, y, f, shape) => far3.push([D, x, y, f, shape]); // everything with its distance; the furthest is drawn first
    C.save();
    const dp = min(84, 95 * wv) * (view.on ? clamp(1 + v3.sd * 14) : 1); // when the road waves, the scenery goes on behind it, so that nothing floats
    {
      // what is far away disappears behind the road. When the camera is high, the ground between the road and the mountains shows
      C.beginPath();
      C.moveTo(X1 + 900, Y0 - 900);
      C.lineTo(X0 - 900, Y0 - 900);
      const e = spread(0);
      for (let x = X0 - e - 200, q = 0; x <= X1 + e + 200; x += 40) {
        const p = point3(x, GY + gy(x), 0);
        if (!q++) C.lineTo(X0 - 900, p[1]);
        C.lineTo(...p);
      }
      C.lineTo(X1 + 900, Y1);
      C.closePath();
      C.clip();
      if (view.on && v3.sd < -0.004) {
        const F = (D) => {
            const e = spread(D) + 300;
            return [point3(X0 - e, GY, D), point3(X1 + e, GY, D)];
          },
          n = F(0),
          f = F(-1800);
        C.beginPath();
        for (const p of [n[0], n[1], f[1], f[0]]) C.lineTo(...p);
        C.closePath();
        C.fillStyle = tr > 0.03 ? hue(H, 95, 99 - 13 * tr) : PAPER;
        C.fill();
        for (let i = 1; i <= 9; i++) {
          const [a, z] = F(-22 * i * i);
          C.beginPath();
          C.moveTo(...a);
          C.lineTo(...z);
          C.lineWidth = 2 + 2 * tr;
          C.strokeStyle = tr < 0.02 ? '#bcd7f2' : hue(212 + i * 30 * tr + H * 3, 75, 78);
          C.stroke();
        }
      }
    }
    rep3(-1700, Q * 22, 420, (x, q, n) =>
      put3(
        -1150 - q * 45,
        x + 150,
        GY,
        () =>
          k(
            [
              [x - dp * 0.55, GY + dp],
              [x, GY],
              [x + 50, GY - 90],
              [x + 90, GY - 150 - q * 5 - up],
              [x + 130, GY - 110],
              [x + 190, GY - 190 - q * 4 - up * 1.6],
              [x + 245, GY - 95],
              [x + 300, GY],
              [x + 300 + dp * 0.58, GY + dp],
            ],
            3,
            '#8fa6d8',
            far('#cfe9c9', n * 67),
          ),
        () => {
          C.beginPath();
          [
            [x, GY],
            [x + 50, GY - 90],
            [x + 90, GY - 150 - q * 5 - up],
            [x + 130, GY - 110],
            [x + 190, GY - 190 - q * 4 - up * 1.6],
            [x + 245, GY - 95],
            [x + 300, GY],
          ].forEach((p, i) => (i ? C.lineTo(...p) : C.moveTo(...p)));
          C.closePath();
        },
      ),
    );
    /* the sun feels with you. A miss makes him sad, a row of good steps makes him laugh, and a long row earns him sunglasses. In the menus he just smiles */
    const sn3 = (s.sun ||= { sad: 0, joy: 0, off: 0 }),
      live3 = !r.demo && !r.title,
      go3 = (k, to, v) => (sn3[k] += (to - sn3[k]) * v),
      run3 = live3 ? r.streak || 0 : 0,
      bad3 = live3 ? tn - (s.bad ?? -9) : 9;
    if (run3 >= 16 && !sn3.on && !r.dead) {
      sn3.on = 1;
      sn3.t = tn;
    } else if (sn3.on && ((run3 < 1 && live3) || !live3 || r.dead)) {
      sn3.on = 0;
      sn3.off = tn;
    }
    go3('sad', live3 && (r.dead || bad3 < 1.4 || (r.dmg || 0) > 1) ? 1 : 0, bad3 < 1.4 ? 0.3 : 0.08);
    go3('joy', clamp((run3 - 5) / 6), 0.08);
    const sx = 1010;
    rep3(-1370, Q * 50, 560, (x, q, n) => {
      const y = 110 + q * 7;
      put3(
        -650 - ((q * 5) % 13) * 60,
        x + 70,
        y,
        () =>
          S(
            [
              [x - 4, y + 4],
              [x + 10, y - 28],
              [x + 42, y - 30],
              [x + 66, y - 54],
              [x + 100, y - 32],
              [x + 134, y - 26],
              [x + 148, y + 4],
              [x + 70, y + 10],
            ],
            4,
            '#8fa6d8',
            far('#e6f3ff', n * 90, 86),
          ),
        () =>
          S(
            [
              [x - 4, y + 4],
              [x + 10, y - 28],
              [x + 42, y - 30],
              [x + 66, y - 54],
              [x + 100, y - 32],
              [x + 134, y - 26],
              [x + 148, y + 4],
              [x + 70, y + 10],
            ],
            0,
          ),
      );
    });
    rep3(-560, Q * 130, 330, (x, q, n) =>
      put3(q % 2 ? -240 - q * 24 : -50 - q * 24, x, GY, () => {
        const w = sin(Q * PI) * 18 * wv;
        if (q % 2) {
          k(
            [
              [x, GY + dp],
              [x, GY],
              [x + 2 + w * 0.6, GY - 70],
            ],
            6,
            '#8a5a3a',
          );
          ring(
            x + 2 + w,
            GY - 104 - up * 0.5,
            40 + q + 8 * bp * wv,
            tr < 0.12 ? '#8ed081' : hue(118 + 26 * sin(Q * 0.4 + n), 55, 66),
            4,
            1,
            10,
          );
        } else {
          k(
            [
              [x, GY + dp],
              [x, GY],
              [x + w * 0.5, GY - 34],
            ],
            4,
            '#4d9a4a',
          );
          for (let i = 0; i < 5; i++)
            ring(
              x + w * 0.5 + cos(i * 1.257 + Q * tr * 2) * (11 + 8 * tr * bp),
              GY - 42 + sin(i * 1.257 + Q * tr * 2) * (11 + 8 * tr * bp),
              7 + 3 * tr,
              CRAY[q % 5],
              3,
              1,
              6,
            );
          ring(x + w * 0.5, GY - 42, 5, '#ffd84a', 3, 1, 6);
        }
      }),
    );
    if (view.on) far3.sort((a, b) => a[0] - b[0]);
    for (const [D, x, y, f] of far3) stand(x, y, D, f);
    C.restore();
    SC = 0;
    C.fillStyle = `rgba(253,253,249,${0.55 - 0.17 * tr})`;
    C.fillRect(X0, Y0, X1 - X0, Y1 - Y0); // fade the scenery so the things on the way stand out
    {
      // the sun, in black and yellow. He is drawn after the pale haze, so that his colours are clear. What hangs or stands in front of him is cut out of him
      const o = point3(sx, 120, DEEP.sun);
      C.save();
      for (const q of far3)
        if (q[4] && abs(point3(q[1], q[2], q[0])[0] - o[0]) < 330) {
          stand(q[1], q[2], q[0], q[4]);
          C.rect(X0 - 900, Y0 - 900, X1 - X0 + 1800, Y1 - Y0 + 1800);
          C.clip('evenodd');
        }
      stand(sx, 120, DEEP.sun, () => {
        C.save();
        C.translate(sx, 120);
        const m = sn3,
          ink = '#0b0b0e',
          yel = blend('#ffd84a', '#ffe998', m.sad),
          L3 = (p, w = 4) => {
            C.beginPath();
            p.length === 3
              ? (C.moveTo(...p[0]), C.quadraticCurveTo(...p[1], ...p[2]))
              : p.forEach((q, i) => (i ? C.lineTo(...q) : C.moveTo(...q)));
            C.lineWidth = w;
            C.strokeStyle = ink;
            C.stroke();
          },
          sd = m.sad,
          jo = m.joy * (1 - m.sad);
        for (let i = 0; i < 10; i++) {
          const a = i * 0.628 + Q * (0.1 + 0.5 * tr),
            z = 1 - 0.13 * m.sad;
          C.beginPath();
          C.moveTo(cos(a) * 62, sin(a) * 62);
          C.lineTo(cos(a) * 84 * z, sin(a) * 84 * z);
          C.lineWidth = 6;
          C.strokeStyle = yel;
          C.stroke();
        }
        C.beginPath();
        C.arc(0, 0, 48, 0, 7);
        C.fillStyle = yel;
        C.fill();
        C.lineWidth = 5;
        C.strokeStyle = ink;
        C.stroke();
        if (m.on === 1 && tn - m.t > 0.3);
        else
          for (const e of [-1, 1]) {
            // eyes: dots, or laughing
            if (jo > 0.55)
              L3([
                [e * 15 - 7, -3],
                [e * 15, -15],
                [e * 15 + 7, -3],
              ]);
            else if (r.dead)
              L3([
                [e * 15 - 6, -5],
                [e * 15, -2],
                [e * 15 + 6, -5],
              ]);
            else el(e * 15 - 1.5, -6 + 2 * sd, 4, 5.5, ink);
          }
        if (jo > 0.4 || m.on) {
          const w = 18,
            h = 16;
          C.beginPath();
          C.moveTo(-w, 9);
          C.quadraticCurveTo(0, 9 + h * 2, w, 9);
          C.closePath();
          C.lineWidth = 4;
          C.lineJoin = 'round';
          C.strokeStyle = ink;
          C.stroke();
        } else if (sd > 0.5 && live3 && (r.dead || (r.dmg || 0) >= 4 || r.life < 0.15)) {
          C.beginPath();
          C.moveTo(-17, 25);
          C.quadraticCurveTo(0, -7, 17, 25);
          C.closePath();
          C.lineWidth = 4;
          C.lineJoin = 'round';
          C.strokeStyle = ink;
          C.stroke();
        } // really bad: D:
        else
          L3([
            [-13, mix(10, 20, sd)],
            [0, mix(21, 8, sd)],
            [13, mix(10, 20, sd)],
          ]);
        // the sunglasses slide onto his nose, and off again when something goes wrong
        const on = m.on,
          q = on ? tn - m.t : tn - m.off;
        if (on || (m.off && q < 0.8)) {
          C.save();
          if (on) {
            const u = clamp(q / 0.42),
              e = 1 - (1 - u) ** 3;
            C.translate(0, -60 * (1 - e));
            C.globalAlpha = clamp(u * 3);
          } else {
            C.translate(0, -75 * q);
            C.globalAlpha = clamp(1 - q * 3);
          }
          C.fillStyle = '#0b0b0e';
          C.strokeStyle = '#0b0b0e';
          C.lineJoin = 'round';
          C.lineWidth = 4;
          C.beginPath();
          C.moveTo(-43, -15);
          C.lineTo(43, -15);
          C.stroke();
          for (const e of [-1, 1]) {
            C.beginPath();
            [
              [3, -16],
              [36, -16],
              [34, -2],
              [27, 5],
              [12, 5],
              [5, -3],
            ].forEach(([x, y], i) => (i ? C.lineTo(e * x, y) : C.moveTo(e * x, y)));
            C.closePath();
            C.fill();
            C.stroke();
          }
          C.restore();
        }
        C.restore();
      });
      C.restore();
    }
    if (tr > 0.06)
      for (let i = 0; i < 5; i++) {
        C.globalAlpha = clamp((tr - 0.06) * 2);
        line(GY + 62 + i * 36, 10 + 16 * tr, 20, hue(i * 60 - H * 4, 95, 72), DEEP.page);
      }
    C.globalAlpha = 1;
    front();
    /* ----- the road is one stroke of the pen. It runs down into every hole and up over every mound, so all of them wave along with it ----- */
    const slope = (x) => Math.atan((gy(x + 26) - gy(x - 26)) / 52),
      tuft = (x, i, z = 1) => {
        const g = GY + gy(x) + 1,
          w = sin((Q * PI) / 2 + i) * 2.5 * (1 + wv);
        for (const [a, h] of [
          [-6, 10],
          [0, 15],
          [6, 9],
        ])
          k(
            [
              [x + a * 0.5, g],
              [x + a + w, g - h * z],
            ],
            3,
            tr < 0.12 ? '#4d9a4a' : hue(118 + 20 * sin(i), 50, 46),
          );
      };
    const HOLE = [
        [-88, 0],
        [-74, -4],
        [-62, 2],
        [-54, 38],
        [-60, 70],
        [-40, 104],
        [-4, 112],
        [34, 106],
        [56, 72],
        [52, 36],
        [62, 2],
        [74, -4],
        [88, 0],
      ],
      HEAP = [
        [-60, 0],
        [-45, -6],
        [-26, -22],
        [4, -30],
        [30, -20],
        [47, -5],
        [62, 0],
      ],
      DUG = [
        [-60, 0],
        [-42, -8],
        [-25, -6],
        [3, 10],
        [29, -6],
        [45, -8],
        [62, 0],
      ],
      bumps = [];
    for (const n of r.notes) {
      const q = n.pair || [n.dir],
        dx = ground(r, n.b) - D0;
      n.sd ??= n.b;
      if (dx > X1 - PX + 260 || dx < -PX + X0 - 260) continue;
      const up = q.includes(U),
        dn = q.includes(D),
        rt = q.includes(R);
      if (up && (!n.pair || dn)) bumps.push({ n, c: PX + 120 + dx, hole: 1, p: HOLE });
      else if (dn && !up && !rt) {
        const e = n.hit > 0 ? ease((tn - (n.ht ||= tn)) / 0.16) : 0;
        bumps.push({ n, c: PX + 100 + dx, sand: q.includes(L), p: HEAP.map(([x, y], i) => [x, mix(y, DUG[i][1], e)]) });
      }
    }
    bumps.sort((a, z) => a.c - z.c);
    for (const h of bumps)
      h.q = h.p.map(([x, y], i) => [h.c + x + J(i * 5 + h.n.c, 1.2), GY + gy(h.c + x) + y + J(i * 7 + h.n.c, 1.2)]);
    const gp = [],
      road = [];
    for (let x = Math.floor(X0 / 40) * 40 - 40; x <= X1 + 40; x += 40) gp.push([x, GY + gy(x) + J(x, 1.3)]);
    {
      let i = 0,
        last = -1e9;
      for (const h of bumps) {
        const a = h.q[0][0],
          z = h.q[h.q.length - 1][0];
        while (i < gp.length && gp[i][0] < a - 8) {
          if (gp[i][0] > last + 8) road.push(gp[i]);
          i++;
        }
        h.q.forEach((p, j) => {
          if (j > 1 || p[0] > last) road.push(p);
        });
        last = z;
      }
      for (; i < gp.length; i++) if (gp[i][0] > last + 8) road.push(gp[i]);
    }
    if (tr > 0.2)
      for (let i = 3; i > 0; i--)
        k(
          gp.map(([x, y]) => [x, y + i * 9 * tr]),
          5,
          hue(H * 5 + i * 60, 95, 68, 0.7),
        );
    C.beginPath();
    rep(s.od, 48, (x) => {
      const o = gy(x);
      C.moveTo(x + J(x, 1.4), GY + 14 + o);
      C.lineTo(x - 10 + J(x + 9, 1.4), GY + 30 + o);
    });
    C.lineWidth = 3;
    C.strokeStyle = '#9db0dc';
    C.stroke();
    for (const h of bumps) {
      C.beginPath();
      h.q.forEach((p, i) => (i ? C.lineTo(...p) : C.moveTo(...p)));
      if (!h.hole) for (let x = 48; x >= -46; x -= 16) C.lineTo(h.c + x, GY + gy(h.c + x) + 10 + 5 * cos(x * 0.05) + J(x, 2));
      C.closePath();
      C.fillStyle = h.hole ? '#1c2a5c' : h.sand ? '#f2d58c' : '#b98252';
      C.fill();
    }
    C.beginPath();
    road.forEach((p, i) => (i ? C.lineTo(...p) : C.moveTo(...p)));
    C.lineWidth = 6 + 3 * tr;
    C.strokeStyle = PEN;
    C.stroke();
    for (const h of bumps) {
      const c = h.c,
        i = h.n.sd * 3;
      if (h.hole) {
        tuft(c - 92, i, 0.9);
        tuft(c + 90, i + 2);
      } else {
        tuft(c - 60, i);
        if (h.n.c % 2) tuft(c + 62, i + 1, 0.8);
        for (const [a, z] of [
          [-24, 3],
          [10, 5],
          [30, 1],
        ])
          el(c + a, GY + gy(c + a) + z, 2.6, 2.2, h.sand ? '#b98c3a' : '#8a5a34');
      }
    }

    /* what can be found: a bone under a mound, treasure in a pit */
    const bone = () =>
      k(
        [
          [-22, -5],
          [-28, -13],
          [-19, -18],
          [-13, -6],
          [13, -6],
          [19, -18],
          [28, -13],
          [22, -3],
          [28, 8],
          [19, 13],
          [13, 4],
          [-13, 4],
          [-19, 13],
          [-28, 8],
          [-22, -5],
        ],
        4,
        PEN,
        '#fffaf0',
      );
    const loot = (c) => {
      if (c === 0) bone();
      else if (c === 1) {
        k(
          [
            [-20, -8],
            [-11, -20],
            [11, -20],
            [20, -8],
            [0, 20],
            [-20, -8],
          ],
          4,
          PEN,
          '#7fd6ff',
        );
        k(
          [
            [-20, -8],
            [20, -8],
          ],
          3,
        );
        k(
          [
            [-6, -8],
            [0, 18],
            [6, -8],
          ],
          2,
        );
      } else if (c === 2) {
        k(
          [
            [-22, 14],
            [-25, -14],
            [-11, -1],
            [0, -20],
            [11, -1],
            [25, -14],
            [22, 14],
            [-22, 14],
          ],
          4,
          PEN,
          '#ffd84a',
        );
        el(0, 6, 4, 4, '#ff6b57');
      } else if (c === 3) {
        ring(0, 0, 20, '#ff9fc4', 4, 1, 12);
        k(
          [
            [-17, -8],
            [4, -3],
            [17, 8],
          ],
          3,
        );
        k(
          [
            [-8, -17],
            [2, 2],
            [-2, 19],
          ],
          3,
        );
        k(
          [
            [17, 10],
            [28, 18],
            [24, 26],
          ],
          3,
        );
      } else {
        ring(0, 0, 21, '#ffd84a', 4, 1, 12);
        el(0, 5, 6, 5, PEN);
        for (const i of [-8, 0, 8]) el(i, -5 + abs(i) * 0.3, 2.8, 3.4, PEN);
      }
    };
    const chest = (open, c) => {
      if (!open)
        for (let i = 0; i < 5; i++) {
          const a = -PI / 2 + (i - 2) * 0.5,
            z = 44 + 7 * sin(tn * 6 + i * 2);
          k(
            [
              [cos(a) * z, -8 + sin(a) * z],
              [cos(a) * (z + 13), -8 + sin(a) * (z + 13)],
            ],
            4,
            '#ffd84a',
          );
        }
      if (!open) at(0, -20, () => loot(c || 4), 0.12 * sin(tn * 4), 0.85, 0.85);
      k(
        [
          [-34, -10],
          [34, -10],
          [30, 24],
          [-30, 24],
          [-34, -10],
        ],
        5,
        '#8fa6d8',
        '#a8683a',
      );
      k(
        [
          [-34, -2],
          [34, -2],
        ],
        4,
        '#8fa6d8',
      );
      k(
        [
          [-6, -6],
          [6, -6],
          [6, 7],
          [-6, 7],
          [-6, -6],
        ],
        3,
        '#8fa6d8',
        '#ffd84a',
      );
    };
    const balloon = (c, z, string) => {
      if (string) {
        S(
          [
            [0, z * 1.2],
            [8 + 4 * sin(Q * 3), z * 1.2 + string * 0.35],
            [-7, z * 1.2 + string * 0.7],
            [3, z * 1.2 + string],
          ],
          3,
          PEN,
          0,
          1,
        );
      }
      k(
        [
          [0, z * 1.13],
          [-6, z * 1.38],
          [6, z * 1.38],
          [0, z * 1.13],
        ],
        4,
        PEN,
        c,
      );
      S(
        [
          [0, z * 1.2],
          [-z * 0.85, z * 0.55],
          [-z * 1.02, -z * 0.35],
          [0, -z * 1.22],
          [z * 1.02, -z * 0.35],
          [z * 0.85, z * 0.55],
        ],
        5,
        PEN,
        c,
      );
      el(-z * 0.36, -z * 0.42, z * 0.15, z * 0.23, '#ffffffd0', 0.5);
      el(-z * 0.2, z * 0.02, 2.8, 3.8, PEN);
      el(z * 0.24, z * 0.02, 2.8, 3.8, PEN);
      S(
        [
          [-z * 0.1, z * 0.2],
          [z * 0.02, z * 0.32],
          [z * 0.14, z * 0.2],
        ],
        2.6,
        PEN,
        0,
        1,
      );
    };
    /* the bee: she looks to the left */
    const bee = (f, away) =>
      at(
        0,
        0,
        () => {
          for (let i = 1; i < 4; i++) el((away ? -1 : 1) * (18 + i * 17), -i * 7 + sin(Q * 7 + i) * 5, 3, 3, '#27408b66');
          const wg = sin(tn * 50) * 0.35;
          at(-4, -18, () => ring(-7, -14, 14, '#dff1ff', 3, 1.5, 8), -0.3 + wg);
          at(6, -18, () => ring(5, -13, 12, '#dff1ff', 3, 1.5, 8), 0.25 - wg);
          ring(0, 0, 25, '#ffd84a', 5, 0.78, 12);
          k(
            [
              [-7, -16],
              [-7, 16],
            ],
            6,
          );
          k(
            [
              [6, -16],
              [6, 16],
            ],
            6,
          );
          k(
            [
              [24, 0],
              [36, 2],
            ],
            4,
          );
          el(-15, -4, 3.5, 4.5, PEN);
          k(
            [
              [-19, 6],
              [-12, 9],
            ],
            3,
          );
        },
        0,
        f,
        f,
      );
    /* the hornet, who comes from the very top: long, orange and purple, and in a bad mood. Also looks to the left */
    const hornet = (away) =>
      at(4, 0, () => {
        for (let i = 1; i < 4; i++) el((away ? -1 : 1) * (62 + i * 15), -i * 5 + sin(Q * 7 + i) * 4, 3, 3, '#27408b66');
        const wg = sin(tn * 58) * 0.32;
        at(
          4,
          -11,
          () =>
            k(
              [
                [0, 0],
                [10, -34],
                [30, -43],
                [37, -33],
                [20, -10],
                [0, 0],
              ],
              3,
              PEN,
              '#e6dcff',
            ),
          -0.15 + wg,
        );
        at(
          -2,
          -11,
          () =>
            k(
              [
                [0, 0],
                [2, -31],
                [18, -42],
                [26, -33],
                [13, -9],
                [0, 0],
              ],
              3,
              PEN,
              '#f3eeff',
            ),
          0.1 - wg,
        );
        k(
          [
            [7, -9],
            [24, -15],
            [42, -11],
            [58, 1],
            [43, 11],
            [24, 13],
            [7, 8],
            [7, -9],
          ],
          5,
          PEN,
          '#ff7a3c',
        );
        k(
          [
            [21, -14],
            [19, 12],
          ],
          6,
        );
        k(
          [
            [35, -13],
            [33, 12],
          ],
          6,
        );
        k(
          [
            [58, 1],
            [74, 5],
          ],
          4,
        );
        ring(0, -1, 12, '#8a63d2', 4, 1, 9);
        ring(-20, -1, 14, '#ffb52e', 5, 1, 10);
        el(-24, -2, 3.6, 4.4, PEN);
        k(
          [
            [-33, -12],
            [-19, -7],
          ],
          4,
        );
        k(
          [
            [-31, 7],
            [-22, 8],
          ],
          3,
        );
        k(
          [
            [-26, -14],
            [-37, -25],
          ],
          3,
        );
        k(
          [
            [-18, -15],
            [-22, -28],
          ],
          3,
        );
        k(
          [
            [-6, 10],
            [-10, 20],
            [-4, 25],
          ],
          3,
        );
        k(
          [
            [4, 11],
            [3, 21],
            [10, 25],
          ],
          3,
        );
      });
    // things on the way
    for (const n of r.notes) {
      const q = n.pair || [n.dir],
        dx = ground(r, n.b) - D0;
      if (dx > X1 - PX + 260 || dx < -PX + X0 - 260) continue;
      const done = n.hit > 0,
        x = PX + 70 + dx,
        h = (d) => q.includes(d),
        UP = h(U),
        DN = h(D),
        LF = h(L),
        RT = h(R),
        sec = (n.b - b) * r.spb,
        sway = sin(Q * 2 + n.sd),
        ago = done ? tn - (n.ht ||= tn) : 0;
      const on3 = (c, f) => {
        C.save();
        C.translate(c, GY + gy(c));
        C.rotate(slope(c));
        C.translate(-c, -GY);
        f();
        C.restore();
      }; // stands on the road, and leans with it
      C.save();
      C.translate(x + 58, GY + gy(x + 58));
      C.rotate(wv * 0.07 * cm * sin((Q * PI) / 2 + n.sd));
      C.translate(-x - 58, -GY);
      if (UP && (!n.pair || DN)) {
        const c = x + 50;
        C.restore();
        on3(c, () => {
          if (DN) at(c - 1, GY + 77, () => chest(done && ago > 0.42 * clamp(290 / (s.px || 470), 0.4, 0.62), n.c), 0, 0.92, 0.92);
          else
            for (let i = 0; i < 4; i++)
              k(
                [
                  [c - 36 + i * 22, GY + 22 + (i % 2) * 8],
                  [c - 44 + i * 22, GY + 52 + (i % 2) * 8],
                ],
                3,
                '#6d80bd',
              );
        });
        C.save();
      }
      if (DN && !UP && !RT) {
        const c = x + 30,
          sand = LF;
        C.restore();
        on3(c, () => {
          if (sand && !done) at(c + 2, GY - 34 + 3 * sin(tn * 17), () => bee(1), 0.5 + 0.1 * sin(tn * 11)); // a bee that is stuck in the sand
          if (sand && !done)
            for (const [i, j] of [
              [-24, -9],
              [-4, -17],
              [14, -7],
              [30, -9],
            ])
              el(c + i, GY + j, 2.4, 2.4, '#b98c3a');
          if (!sand && !done && n.c) at(c + 3, GY - 42, () => loot(n.c), 0.22 + 0.08 * sin(Q * PI));
          else if (!sand && !done)
            at(
              c + 4,
              GY - 46,
              () => {
                k(
                  [
                    [-5, 24],
                    [-6, -12],
                  ],
                  5,
                );
                k(
                  [
                    [-7, 26],
                    [-7, -10],
                    [-17, -14],
                    [-15, -26],
                    [-3, -25],
                    [0, -20],
                    [4, -26],
                    [16, -25],
                    [16, -13],
                    [7, -9],
                    [7, 26],
                  ],
                  4,
                  PEN,
                  '#fffaf0',
                );
              },
              0.35,
            );
        });
        C.save();
        C.translate(x + 58, GY + gy(x + 58));
        C.translate(-x - 58, -GY);
      }
      if (RT && !done) {
        if (!n.pair || LF) {
          const z = x + 58,
            y = GY - 124 + 6 * sway;
          ring(z, y, 36, CRAY[n.c], 5, 1.15);
          k(
            [
              [z, y + 42],
              [z - 6, y + 52],
              [z + 6, y + 52],
              [z, y + 42],
            ],
            4,
            PEN,
            CRAY[n.c],
          );
          k(
            [
              [z, y + 52],
              [z + 8, y + 76],
              [z - 6, y + 96],
              [z + 3, GY - 9],
              [z, GY],
            ],
            3,
          );
          k(
            [
              [z - 7, GY - 3],
              [z, GY - 9],
              [z + 7, GY - 3],
            ],
            4,
            '#8a5a3a',
          );
          k(
            [
              [z - 14, y - 14],
              [z - 8, y - 22],
            ],
            4,
            '#fff',
          );
        } else if (UP) at(x + 58 + 16 * sway, GY - 285 + 12 * sin(Q * 2 + n.sd), () => balloon(CRAY[n.c], 35, 0), 0.1 * sway);
        else {
          el(x + 58, GY + 1, 24, 4, '#27408b22');
          at(
            x + 58 + 5 * sway,
            GY - 1,
            () => {
              C.translate(0, -41);
              balloon(CRAY[n.c], 30, 0);
            },
            0.09 * sway,
          );
        }
      } // the low one sits on the ground and rocks
      if (LF && !DN) {
        let u = 0,
          z,
          y,
          f;
        if (done) {
          const ago = max(0, tn - n.ht - (RT ? 0.05 : 0));
          z = PX - 105 - ago * 420;
          y = GY + (UP ? -292 : -128) - ago * (UP ? 420 : 300);
          f = ago < 1.3 ? max(0.15, 1.05 - ago * 0.7) : 0;
        } else if (RT) {
          u = clamp(1 - (sec - 0.06) / 0.85);
          const e = u * u * (3 - 2 * u);
          z = x + 58 - 233 * e;
          y = mix(GY - 190 + 6 * sway, GY - 128, e) - 150 * sin(PI * e);
          f = 1;
        } // she leaves the balloon and flies over him
        else if (UP) {
          u = clamp(1 - sec / 1.05);
          z = x - 175 * ease(u) + (1 - u) * (u > 0 ? 46 * sin(u * 11) : 0);
          n.sky = skyY(z, 56);
          y = mix(n.sky + 4 * sin(tn * 2.6 + n.sd), GY - 292, u * u);
          f = mix(0.8, 1, u);
        } // the hornet hangs around right under the top edge, in full sight, and then comes down
        else {
          u = clamp(1 - sec / 0.6);
          z = x - 175 * ease(u);
          y = mix(150, GY - 128, u * u) + sin(Q * 7 + n.sd) * 7;
          f = mix(0.5, 1.05, u);
        }
        if (UP && !done && u > 0)
          for (let i = 1; i < 6; i++) {
            const v = u - i * 0.055;
            if (v > 0)
              el(
                x - 175 * ease(v) + (1 - v) * 46 * sin(v * 11),
                mix(n.sky, GY - 292, v * v) - 14,
                3.4 - i * 0.35,
                3.4 - i * 0.35,
                '#27408b66',
              );
          }
        if (f) at(z, y, () => (UP ? hornet(done) : bee(1, done)), RT && !done ? -0.5 * sin(PI * u) : 0, done ? -f : f, f);
      }
      if (LF && DN && done && ago < 1.5) {
        const a = PX - 134,
          h = GY - 150;
        let z,
          y,
          ro = 0,
          f = 1;
        if (ago < 0.2) {
          const e = ago / 0.2;
          z = mix(PX + 104, a, e);
          y = mix(GY - 44, h, e) - 150 * sin(PI * e);
          ro = -0.7 * sin(PI * e);
        } // out of the sand and over his back
        else if (ago < 0.29) {
          z = a + 4 * sin(tn * 70);
          y = h + 3 * sin(tn * 55);
          ro = 0.12 * sin(tn * 60);
        } // a moment behind him, and then he yells
        else {
          const e = ago - 0.29;
          z = a - e * 760;
          y = h - e * 330 + e * e * 120;
          ro = -e * 15;
          f = max(0.15, 1 - e * 0.75);
          for (let i = 1; i < 4; i++) el(z + i * 20 * f, y + i * 7 * f, 4 * f, 4 * f, '#27408b55');
        }
        at(z, y, () => bee(1), ro, f, f);
      }
      C.restore();
    }

    /* ---------- the dog ---------- */
    const P = (s.P ||= {
      x: 0,
      y: 0,
      r: 0,
      cr: 0,
      sq: 0,
      sv: 0,
      hx: 48,
      hy: -122,
      hu: 0,
      hv: 0,
      hr: 0,
      e: 0,
      ev: 0,
      air: 0,
      sl: 0,
      t: tn,
      h: [],
    });
    const dt = min(0.05, tn - P.t);
    P.t = tn;
    const a = s.act,
      u = a ? (b - a.b) / a.du : 9,
      on = u >= 0 && u < 1,
      A = (d) => on && a.sh.includes(d),
      arc = on ? 4 * u * (1 - u) : 0,
      hold = on ? sin(PI * u) ** 0.5 : 0,
      oops1 = clamp(1 - (tn - (s.bad ?? -9)) / 0.8),
      dead = r.dead ? clamp((tn - r.dead) / 0.9) : 0;
    let ty = 0,
      tr0 = 0,
      tx = 0,
      cr = 0,
      hx = 48,
      hy = -122 + bop(Q) * 5,
      hr = 0;
    const both = A(U) && A(D),
      jump = A(U),
      duck = A(D) && !jump,
      poke = A(R),
      bark = A(L),
      digs = duck && !poke,
      pair2 = bark && (poke || duck);
    let dive = 0; // pair2: something in front and something behind, so he needs two heads
    if (jump) {
      ty = -(a.pair && !both ? 172 : both ? 132 : 122) * arc;
      tr0 = (u - 0.5) * 0.42;
    }
    if (duck) {
      cr = hold;
      if (digs) {
        hx = 80;
        hy = -44 + 14 * sin(u * 34);
        hr = 0.75;
        if (u > 0.62) {
          hx = 54;
          hy = -150;
          hr = -0.45;
        }
      } else {
        hx = 66;
        hy = -52;
        hr = 0.18;
      }
    }
    if (poke) {
      tx = 40 * hold;
      hx += 34;
      hr = -0.12;
      if (jump) {
        hx = 72;
        hy = -156;
        hr = -0.45;
      }
    }
    if (both) {
      if (u > 0.07 && u < 0.5) {
        dive = u < 0.42 ? 1 : 2;
        hr = 0.95 + 0.18 * sin(tn * 40);
        s.dv = tn;
      } else if (u >= 0.5) {
        hx = 60;
        hy = -150;
        hr = -0.35;
      }
    } // the body jumps as always. The head lets go, digs in the pit and flies after it
    if (pair2 && poke) {
      hx = 84;
      hy = -122;
      hr = -0.1;
      tx = 16 * hold;
    } else if (bark && !pair2) {
      hx = -34;
      hy = jump ? -148 : -124;
      hr = jump ? 0.3 : 0;
    }
    if (s.dance && !on && !oops1 && !dead) {
      // on the title screen he dances and sings
      const sw = sin(Q * PI),
        up = (s.howl = mix(s.howl || 0, s.dance > 1 ? 1 : 0, 0.2));
      ty = -20 * abs(sin(Q * PI)) * (1 - up);
      tr0 = 0.05 * sw - 0.42 * up;
      hx += 9 * sw - 26 * up;
      hy += -12 * abs(sw) - 34 * up;
      hr = 0.2 * sw - 0.5 * up;
      tx = 14 * sin((Q * PI) / 2);
    }
    const flip = bark && !pair2,
      fl = (tn - (s.fall ?? -9)) / max(0.3, 225 / (s.px || 470));
    if (fl > 0.1 && fl < 1 && !jump) {
      const z = (fl - 0.1) / 0.9;
      ty = 76 * sin(z * PI);
      tr0 = 0.3 * sin(z * PI * 2);
    }
    if (oops1 && !on) {
      tr0 += sin(tn * 26) * 0.09 * oops1;
      hy += 16 * oops1;
    }
    hy += dm * 24;
    hx += dm * 4;
    hr += dm * 0.2;
    if (dead) {
      ty = 27 * dead;
      tr0 = 0;
      hx = mix(48, 72, dead);
      hy = mix(-118, -28, dead);
      hr = 0.12 * dead;
    }
    const go = (k) => 1 - Math.exp(-dt * k),
      was = P.y;
    P.y += (ty - P.y) * go(dead ? 6 : 48);
    P.r += (tr0 - P.r) * go(26);
    P.x += (tx - P.x) * go(26);
    P.cr += (cr - P.cr) * go(24);
    if (was > -6 && P.y <= -6) P.sv -= 4.6;
    if (was < -7 && P.y >= -7 && !(both && u < 0.6)) {
      P.sv += 6.5;
      for (let i = 0; i < 5; i++) s.fx.push({ t: tn, k: 'dust', i });
    }
    const G0 = gy(PX),
      cs = cos(P.r),
      sn = sin(P.r),
      kx = 1 + P.sq * 0.6,
      ky = 1 - P.sq,
      loc = (x, y) => {
        const i = x * kx,
          j = y * ky;
        return [P.x + i * cs - j * sn, P.y + i * sn + j * cs];
      };
    {
      // the head hangs on a soft spring: it stays behind when the body leaves, then flies back and shoots past a little
      const [wx, wy] = loc(hx, hy),
        w = digs ? 30 : poke || bark ? 25 : 16.5,
        z = digs ? 0.6 : 0.36,
        st = 4,
        tgt = dive ? [120 - u * a.du * r.spb * (s.px || 470) - 58, dive === 1 ? 34 + 9 * sin(tn * 46) : -6] : 0;
      if (tgt) {
        const g = 1 - Math.exp(-dt * (dive === 1 ? 26 : 14));
        P.hx += (tgt[0] - P.hx) * g;
        P.hy += (tgt[1] - P.hy) * g;
        P.hu = 0;
        P.hv = -480;
      }
      for (let i = 0; i < (tgt ? 0 : st); i++) {
        const d = dt / st;
        P.hu += ((wx - P.hx) * w * w - 2 * z * w * P.hu) * d;
        P.hv += ((wy - P.hy) * w * w - 2 * z * w * P.hv) * d;
        P.hx += P.hu * d;
        P.hy += P.hv * d;
        P.sv += (-P.sq * 560 - P.sv * 13) * d;
        P.sq += P.sv * d;
        P.ev += ((clamp(P.hv / 330, -0.45, 1.9) - P.e) * 330 - P.ev * 13) * d;
        P.e += P.ev * d;
      }
      const ex = P.hx - wx,
        ey = P.hy - wy,
        q = Math.hypot(ex, ey);
      const far = mix(120, 92, clamp((tn - (s.dv || -9) - 0.3) * 4));
      if (!tgt && q > far && (ey < 0 || tn - (s.dv || -9) > 0.45)) {
        P.hx = wx + (ex / q) * far;
        P.hy = wy + (ey / q) * far;
      }
      P.sq = clamp(P.sq, -0.3, 0.34);
      P.hr += (hr + (dive ? 0 : P.r * 0.5) - P.hr) * go(20);
      P.two = (P.two || 0) + ((pair2 && u < 0.86 ? 1 : 0) - (P.two || 0)) * go(pair2 ? 38 : 20);
      P.tw = (P.tw || 0) + ((flip ? 1 : 0) - (P.tw || 0)) * go(22);
    }
    const pose = { x: P.x, y: P.y, r: P.r, cr: P.cr, hx: P.hx, hy: P.hy, hr: P.hr, e: P.e, g: G0, flip, tw: P.tw, two: P.two };
    P.h.push(pose);
    if (P.h.length > 40) P.h.shift();
    const cb = clamp(((s.h ?? 3) - 2) / 5),
      p = s.lph,
      LW = mix(1 - 0.68 * dm, 0.62, dead),
      pen = blend(PEN, '#a9b9de', max(dm * 0.55, dead * 0.4)),
      AL = (0.25 + 0.75 * cb) * mix(1 - 0.85 * dm, 0.6, dead);
    const blink = (tn * 0.31 + 0.2) % 1 > 0.965,
      happy = tn - (s.joy ?? -9) < 0.3 && (r.heat || 0) > 0.12;
    /* the doodled dog: straight strokes, and a head of its own that is not tied to the body */
    const dog = (o, tint, al = 1, shift = 0) => {
      C.save();
      C.translate(PX + shift, GY - 3 + o.g);
      const K = (p, w = 5, c = PEN, cl) => {
          C.beginPath();
          p.forEach(([i, j], q) => {
            const u = i + J(q + i, 1.4),
              v = j + J(q + j * 3, 1.4);
            q ? C.lineTo(u, v) : C.moveTo(u, v);
          });
          if (cl) {
            C.closePath();
            C.globalAlpha = al * (tint ? 1 : AL);
            C.fillStyle = tint || cl;
            C.fill();
          }
          C.globalAlpha = al;
          C.lineWidth = w * LW;
          C.strokeStyle = tint || (c === PEN ? pen : blend(c, PAPER, dm * 0.6));
          C.stroke();
        },
        E = (x, y, a, z) => {
          C.globalAlpha = al;
          el(x, y, a, z, tint || pen);
        };
      if (!tint && (dm > 0.5 || dead)) C.setLineDash([15, 2 + 13 * max(dm - 0.45, dead * 0.5)]); // when it goes badly only a thin, broken pencil line is left
      if (!tint && !dead) el(o.x, 3, 70 * (1 + o.y / 330), 7, '#27408b1c');
      const air = o.y < -7 || (o.y > 8 && !dead),
        w = dead ? 0 : air ? 24 : digs ? sin(tn * 42) * 24 : sin(p) * 18,
        bo = dead ? 0 : bop(Q) * 5,
        wag = sin(tn * (8 + 9 * (r.heat || 0))) * (12 + 8 * (r.heat || 0)) * (1 - dm);
      at(
        o.x,
        o.y,
        () => {
          K(
            [
              [-64, -84 + bo],
              [-86, -104 + 34 * dm],
              [-92 + 6 * dm, -130 + wag + 66 * dm],
            ],
            9,
          );
          if (dead > 0.5) {
            K(
              [
                [-46, -44],
                [-72, -32],
              ],
              11,
              '#5a6fae',
            );
            K(
              [
                [46, -44],
                [74, -30],
              ],
              11,
            );
          } else {
            K(
              [
                [-46, -44],
                [-46 - w, -3],
              ],
              11,
              '#5a6fae',
            );
            K(
              [
                [34, -44],
                [34 + w, -3],
              ],
              11,
              '#5a6fae',
            );
          }
          K(
            [
              [-66, -50],
              [-64, -90 + bo],
              [-20, -98 + bo],
              [44, -94 + bo],
              [58, -62],
              [46, -44],
              [-54, -42],
              [-66, -50],
            ],
            5,
            PEN,
            '#e9a35c',
          );
          if (dead > 0.5)
            K(
              [
                [-32, -44],
                [-58, -30],
              ],
              11,
            );
          else {
            K(
              [
                [-32, -44],
                [-32 + w, -2],
              ],
              11,
            );
            K(
              [
                [46, -44],
                [46 - w, -2],
              ],
              11,
            );
          }
          K(
            [
              [24, -96 + bo],
              [52, -90 + bo],
              [46, -78 + bo],
              [20, -84 + bo],
              [24, -96 + bo],
            ],
            4,
            PEN,
            '#ff6b57',
          );
          K(
            [
              [24, -90 + bo],
              [4 - w * 0.4, -76 + bo],
              [-4 - w * 0.4, -92 + bo],
            ],
            9,
            '#ff6b57',
          );
        },
        o.r + o.cr * 0.2,
        kx,
        ky,
      );
      const head = () => {
        K(
          [
            [-34, 14],
            [-40, -26],
            [-16, -52],
            [20, -52],
            [38, -30],
            [70, -22],
            [74, -2],
            [48, 14],
            [10, 24],
            [-34, 14],
          ],
          5,
          PEN,
          '#e9a35c',
        );
        E(70, -18, 9 * mix(1, 0.8, dm), 8 * mix(1, 0.8, dm));
        at(
          -18,
          -46,
          () =>
            K(
              [
                [0, 0],
                [-28, 12],
                [-32, 52],
                [-12, 54],
                [0, 0],
              ],
              5,
              PEN,
              '#a8683a',
            ),
          clamp(o.e, -0.4, 1.8) * 0.8,
        );
        C.setLineDash([]);
        const sad = max(dm, oops1 * 0.7);
        if (dead || blink)
          K(
            [
              [6, -25],
              [13, -22],
              [20, -25],
            ],
            4,
          );
        else if (oops1 > 0.35)
          K(
            [
              [6, -33],
              [19, -26],
              [6, -20],
            ],
            4,
          );
        else if (happy)
          K(
            [
              [6, -22],
              [13, -31],
              [20, -22],
            ],
            4.5,
          );
        else {
          E(13, -26, 5, 7 - 2 * sad);
          if (sad > 0.2) {
            K(
              [
                [5, -31 + 4 * sad],
                [21, -34],
              ],
              3.5,
            );
            K(
              [
                [2, -37],
                [18, -43 - 3 * sad],
              ],
              3,
            );
          }
        }
        if ((digs && !dead) || poke || bark || both || s.sing > tn)
          K(
            [
              [44, 2],
              [66, -2],
              [60, 14],
              [44, 2],
            ],
            4,
            PEN,
            '#ff6b57',
          );
        else
          K(
            sad > 0.25
              ? [
                  [42, 8],
                  [50, 2],
                  [58, 8],
                ]
              : [
                  [42, 4],
                  [56, 2],
                ],
            4,
          );
      };
      if (o.two > 0.03) {
        const z = clamp(o.two);
        let w = mix(1, -1, z);
        if (abs(w) < 0.16) w = w < 0 ? -0.16 : 0.16;
        at(mix(o.hx, -42, z), mix(o.hy, -128 + 4 * sin(tn * 34), z) - 34 * sin(PI * z), head, 0.06 * sin(tn * 34) * z, w, 1);
      } // the second head jumps out of the first one
      {
        let w = cos(PI * clamp(o.tw));
        if (abs(w) < 0.16) w = w < 0 ? -0.16 : 0.16;
        at(o.hx, o.hy, head, o.hr * (w < 0 ? -1 : 1), w, 1);
      } // the head really turns round
      C.setLineDash([]);
      C.restore();
    };
    if (tr > 0.12 && !opt.calm)
      for (let i = min(5, Math.floor(tr * 6.5)); i > 0; i--) {
        const q = P.h[P.h.length - 1 - i * 6];
        if (q) dog(q, hue(H * 3 + i * 55, 95, 62), 0.34 - 0.045 * i, -i * 34);
      }
    dog(pose);
    const HX = PX + P.hx,
      HY = GY - 3 + G0 + P.hy,
      mx = HX + (flip ? -62 : 62 * cos(P.hr) - 4 * sin(P.hr)),
      my = HY + 62 * sin(P.hr) * (flip ? 0 : 1) + 4;
    if (bark && on && (!pair2 || poke || u * a.du * r.spb > 0.2))
      for (let i = 0; i < 3; i++) {
        const HX = pair2 ? PX - 42 + P.x : PX + P.hx,
          HY = pair2 ? GY - 131 + G0 + P.y : GY - 3 + G0 + P.hy,
          d = flip || pair2 ? -1 : 1,
          q = i * 17 + u * 16;
        C.globalAlpha = 1 - u * 0.7;
        S(
          [
            [HX + d * (78 + q), HY - 22 - i * 7],
            [HX + d * (90 + q), HY + 4],
            [HX + d * (78 + q), HY + 30 + i * 7],
          ],
          5,
          '#ff6b57',
          0,
          1,
        );
      }
    C.globalAlpha = 1;
    if (r.dead)
      for (let i = 0; i < 3; i++) {
        const z = ((tn - r.dead) * 0.45 + i / 3) % 1;
        C.globalAlpha = clamp((1 - z) * 2) * clamp(tn - r.dead - 0.6);
        txt('z', HX + 34 + z * 60 + 8 * sin(z * 9), HY - 44 - z * 110, 20 + z * 30, PEN, 'center', 'Outfit,sans-serif', 800);
        C.globalAlpha = 1;
      }
    /* a small particle emitter: scraps and dirt fly, fall, bounce a little, and then lie on the ground and pass by with it */
    s.pt ||= [];
    const emit = (o) => {
      for (let i = 0, N = opt.calm ? Math.ceil(o.n / 2) : o.n; i < N; i++) {
        const a = Math.random() * 2 * PI,
          u = 0.25 + 0.75 * Math.random();
        s.pt.push({
          x: o.x + cos(a) * 14,
          y: o.y + sin(a) * 14,
          vx: o.vx + cos(a) * o.sx * u,
          vy: o.vy + sin(a) * o.sy * u,
          r: Math.random() * 6,
          w: (Math.random() - 0.5) * 22,
          c: o.c[i % o.c.length],
          z: o.z * (0.7 + 0.7 * Math.random()),
          t: tn + o.d + Math.random() * o.sp,
          ro: o.ro,
          str: o.str,
          q: i % 3,
        });
      }
      if (s.pt.length > 170) s.pt.splice(0, s.pt.length - 170);
    };
    s.art = { bee, balloon, emit };
    const pits = s.pt.length
      ? r.notes
          .filter((n) => (n.dir === U || (n.pair && n.pair.includes(U) && n.pair.includes(D))) && abs(n.b - b) * V < 1400)
          .map((n) => PX + 120 + (n.b - b) * V)
      : [];
    s.pt = s.pt.filter((p) => tn - p.t < 3 && p.x > X0 - 40);
    for (const p of s.pt) {
      const a = tn - p.t;
      if (a < 0) {
        p.x -= 0;
        continue;
      }
      const hole = pits.some((c) => abs(p.x - c) < 50),
        fl = (hole ? GY + 104 : GY + gy(p.x)) - (p.ro ? p.z * 0.8 : 3);
      p.vx *= Math.exp(-dt * (p.ro ? 0.6 : 1.9));
      p.vy = (p.vy + (p.ro ? 1500 : 1150) * dt) * Math.exp(-dt * (p.ro ? 0.1 : 0.9));
      p.x += (p.vx - (s.px || 470)) * dt;
      p.y += p.vy * dt;
      p.r += p.w * dt;
      if (p.y >= fl && (p.y < fl + 34 || hole || p.on)) {
        p.y = fl;
        if (p.vy > 130 && !p.on) {
          p.vy *= -0.34;
          p.vx *= 0.45;
          p.w *= 0.5;
        } else {
          p.on = 1;
          p.vy = 0;
          p.vx *= Math.exp(-dt * 14);
          p.w = 0;
          if (!p.ro) p.r += (Math.round(p.r / PI) * PI - p.r) * min(1, dt * 12);
        }
      }
      C.globalAlpha = clamp((3 - a) * 2);
      if (p.str)
        at(
          p.x,
          p.y,
          () =>
            k(
              [
                [0, -22],
                [8, -6],
                [-6, 9],
                [3, 24],
              ],
              3,
            ),
          p.on ? PI / 2 : sin(a * 5) * 0.4,
        );
      else if (p.ro) ring(p.x, p.y, p.z, p.c, 2.5, 1, 6);
      else
        at(
          p.x,
          p.y,
          () =>
            k(
              p.q === 0
                ? [
                    [-1, -0.5],
                    [0.2, -1],
                    [1, 0.3],
                    [-0.3, 0.8],
                    [-1, -0.5],
                  ].map(([i, j]) => [i * p.z, j * p.z])
                : p.q === 1
                  ? [
                      [-1.1, -0.2],
                      [0.1, -0.6],
                      [1.1, 0.1],
                      [0.2, 0.6],
                      [-1.1, -0.2],
                    ].map(([i, j]) => [i * p.z, j * p.z])
                  : [
                      [-0.8, -0.7],
                      [0.9, -0.4],
                      [0.1, 0.9],
                      [-0.8, -0.7],
                    ].map(([i, j]) => [i * p.z, j * p.z]),
              2.5,
              PEN,
              p.c,
            ),
          p.r,
          1,
          p.on ? 0.55 : 0.35 + 0.65 * abs(cos(a * 9 + p.z)),
        );
    }
    C.globalAlpha = 1;
    s.fx = s.fx.filter((f) => tn - f.t < 1.5);
    for (const f of s.fx) {
      const q = tn - f.t;
      if (f.k === 'dust') {
        if (q < 0.45) {
          C.globalAlpha = 1 - q / 0.45;
          ring(PX - 50 + f.i * 26 + (f.i - 2) * q * 110, GY + G0 - 6 - q * 30, 6 + q * 26, '#fff', 2.5, 1, 8, '#8fa6d8');
        }
        C.globalAlpha = 1;
      } else if (f.k === 'dig' || f.k === 'pit') {
        const pit = f.k === 'pit',
          T0 = pit ? 0.42 * clamp(290 / (s.px || 470), 0.4, 0.62) : 0.13,
          g = PX + 104 - q * (s.px || 470);
        if (!f.did) {
          f.did = 1;
          pit
            ? emit({
                n: 16,
                x: PX + 112,
                y: GY + 50,
                c: ['#8a6038', '#8a6038', '#ffd84a'],
                vx: 0,
                sx: 170,
                vy: -430,
                sy: 170,
                z: 5,
                d: 0.09,
                sp: 0.2,
                ro: 1,
              })
            : emit({
                n: 18,
                x: PX + 88,
                y: GY - 10,
                c: f.no ? ['#f2d58c', '#e6c46f'] : ['#b98252', '#9c6b40'],
                vx: -120,
                sx: 200,
                vy: -330,
                sy: 200,
                z: 5,
                d: 0,
                sp: 0.22,
                ro: 1,
              });
        }
        const z = pit ? +(q > T0) : clamp((q - T0) / 0.36),
          o = clamp((q - 0.95) / 0.25);
        if (f.no) continue;
        if (o < 1 && q > (pit ? T0 : 0.05))
          at(
            mix(pit ? PX + 30 : g, mx, ease(z)),
            mix(GY + (pit ? 60 : 18), my, z) - (pit ? 0 : 150) * sin(PI * z),
            () => {
              loot(pit ? f.c || 4 : f.c);
              if (z < 1)
                for (let i = 0; i < 6; i++) {
                  const e = i * 1.05 + tn * 3;
                  k(
                    [
                      [cos(e) * 34, sin(e) * 34],
                      [cos(e) * 46, sin(e) * 46],
                    ],
                    4,
                    '#ffb52e',
                  );
                }
            },
            z < 1 ? z * 6.28 : 0.1 * sin(tn * 9),
            1.08 * (1 - o),
            1.08 * (1 - o),
          );
        if (q > 0.95 && q < 1.45) heart(mx + 10, my - 30 - (q - 0.95) * 130, 0.75);
      } else if (f.k === 'pop') {
        const e = clamp(q / 0.55);
        if (e < 1) {
          const X = PX + 128 - q * (s.px || 470) * 0.35,
            Y = GY + f.y;
          if (!f.did) {
            f.did = 1;
            const c = CRAY[f.c];
            emit({
              n: 26,
              x: PX + 128,
              y: Y,
              c: [c, c, blend(c, '#ffffff', 0.45)],
              vx: (s.px || 470) * 0.85,
              sx: 430,
              vy: -190,
              sy: 400,
              z: 8,
              d: 0,
              sp: 0.02,
            });
            if (f.y === -126)
              emit({
                n: 1,
                x: PX + 128,
                y: Y + 40,
                c: [PEN],
                vx: (s.px || 470) * 0.7,
                sx: 20,
                vy: -60,
                sy: 20,
                z: 1,
                d: 0,
                sp: 0,
                str: 1,
              });
          }
          if (e < 0.26)
            at(X, Y, () => {
              for (let i = 0; i < 7; i++) {
                const an = i * 0.9;
                k(
                  [
                    [cos(an) * (30 + e * 120), sin(an) * (30 + e * 120)],
                    [cos(an) * (46 + e * 190), sin(an) * (46 + e * 190)],
                  ],
                  4,
                  '#ffb52e',
                );
              }
            });
          C.globalAlpha = 1;
        }
      } else if (f.k === 'love') {
        if (q < 1.1)
          for (let i = 0; i < 3; i++) {
            C.globalAlpha = clamp((1.1 - q) * 2);
            heart(HX - 24 + i * 26 + 8 * sin(q * 6 + i), HY - 58 - q * (80 + i * 26), 0.6 + 0.18 * i, CRAY[[0, 4, 1][i]]);
          }
        C.globalAlpha = 1;
      }
    }
    if (tr > 0.5)
      for (let i = 0; i < 6; i++) {
        const x = X0 + 140 + ((i * 217 + Q * 30) % (X1 - X0 - 200)),
          yy = 60 + ((i * 67) % 190),
          z = 7 + sin(Q * 4 + i) * 3;
        k(
          [
            [x - z, yy],
            [x + z, yy],
          ],
          4,
          '#ffb52e',
        );
        k(
          [
            [x, yy - z],
            [x, yy + z],
          ],
          4,
          '#ffb52e',
        );
      }
    C.globalAlpha = 1;
  }
  const GAMES = [ribbon];
  /* ---------- song speed: slower or faster, and the music keeps its pitch ---------- */
  const rateNow = () => (opt.rate || 100) / 100;
  const fullSpeed = (f) => {
    const k = opt.rate;
    opt.rate = 100;
    const r = f();
    opt.rate = k;
    return r;
  }; // the title screen
  /* the same song at the chosen speed. The beats move along, the sound follows when it is needed */
  function atSpeed(t) {
    t = t?.src0 || t;
    const k = rateNow();
    if (!t || k === 1) return t;
    if (t.fast?.src0 === t && t.fast.rate === k) return t.fast;
    return (t.fast = {
      ...t,
      fast: null,
      src0: t,
      rate: k,
      bpm: t.bpm * k,
      bt: t.bt.map((x) => x / k),
      hits: t.hits ? t.hits.map((h) => [h[0] / k, ...h.slice(1)]) : t.hits,
      buf: null,
    });
  }
  /* stretches a recording: it is cut into short overlapping pieces that are laid closer together or further apart,
   and every piece is moved a few milliseconds to where its wave fits the one before (WSOLA) */
  async function stretch(buf, k, off) {
    const n = buf.length,
      sr = buf.sampleRate,
      W = 2048,
      hop = W / 2,
      out = Math.ceil(n / k) + W,
      ch = [...Array(buf.numberOfChannels)].map((_, i) => buf.getChannelData(i)),
      o = ch.map(() => new Float32Array(out)),
      mono = ch.length > 1 ? ch[0].map((v, i) => v + ch[1][i]) : ch[0],
      w = new Float32Array(W).map((_, i) => 0.5 - 0.5 * cos((2 * PI * i) / W)),
      R = Math.round(sr * 0.0085);
    let at = 0;
    const fit = (want, c) => {
      let s = 0;
      for (let j = 0; j < 1024; j += 8) s += mono[want + j] * mono[c + j];
      let e = 1e-4;
      for (let j = 0; j < 1024; j += 32) e += mono[c + j] ** 2;
      return s / Math.sqrt(e);
    };
    for (let f = 0, p = 0; p < out - W; f++, p += hop) {
      let c = max(0, Math.round((p + hop) * k - hop));
      if (f) {
        const want = at + hop;
        if (c + W + R >= n || want + W >= n) break;
        let best = -1e9,
          b = c;
        for (let d = -R; d <= R; d += 5) {
          if (c + d < 0) continue;
          const s = fit(want, c + d);
          if (s > best) {
            best = s;
            b = c + d;
          }
        }
        let b2 = b;
        for (let d = -4; d <= 4; d++) {
          if (b + d < 0) continue;
          const s = fit(want, b + d);
          if (s > best) {
            best = s;
            b2 = b + d;
          }
        }
        c = b2;
      }
      at = c;
      for (let q = 0; q < ch.length; q++) {
        const a = ch[q],
          z = o[q];
        for (let j = 0; j < W; j++) z[p + j] += a[c + j] * (f || j >= hop ? w[j] : 1);
      }
      if (f % 150 === 149) {
        await new Promise((r) => setTimeout(r));
        if (off?.()) return null;
      }
    }
    const b = ac.createBuffer(ch.length, out, sr);
    o.forEach((z, i) => b.copyToChannel(z, i));
    return b;
  }
  /* ---------- footing: two feet on four panels ----------
   A press says which panel, not which foot. This part works out how a person would take a song: for every press it tries the left and the right foot,
   counts what each choice costs, and keeps the cheapest way through the whole song. The same search can also choose the panels,
   so that a song is comfortable from start to end.

   Where a foot can be:        ▲              x: ◀ is left (-1), ▲ and ▼ are in the middle (0), ▶ is right (1)
                            ◀     ▶
                               ▼
   What makes a step hard (more so when there is little time):
     double step   the same foot twice in a row, on two different panels
     repeat        the same foot twice in a row on the same panel
     switch        the other foot has to take the panel that this foot stands on
     crossed legs  the left foot is further to the right than the right foot, or the other way around
     turned        the feet are above each other, so the body is sideways
     distance      how far a foot travels, ▲ to ▼ is the furthest
     jump          both feet at once, right after or right before another step */
  const PX_ = [-1, 0, 0, 1],
    PY_ = [0, 1, -1, 0],
    DIST = [0, 1, 2, 3].map((a) => [0, 1, 2, 3].map((b) => Math.hypot(PX_[a] - PX_[b], PY_[a] - PY_[b])));
  const rush = (dt, slow) => clamp((slow - dt) / (slow - 0.12)); // 0: plenty of time, 1: as fast as it gets
  const FOOTN = ['double', 'repeat', 'switch', 'cross', 'turn', 'jump'];
  /* the cost of standing with the left foot on l and the right foot on r */
  function stance(l, r, q) {
    const lx = PX_[l],
      rx = PX_[r];
    if (lx > rx) {
      q[3] = 1;
      return lx - rx > 1 ? 7 : 2.4;
    }
    if (lx === rx && l !== r) {
      q[4] = 1;
      return l === U ? 0.35 : 0.45;
    }
    return 0;
  }
  /* one foot (f: 0 left, 1 right) goes to panel p. last: the foot of the press before, 2 after a jump */
  function oneStep(l, r, last, f, p, dt, q) {
    const from = f ? r : l,
      other = f ? l : r;
    let c = 0;
    if (last === f) {
      if (from === p) {
        q[1] = 1;
        c += 0.25 + 2.2 * rush(dt, 0.42);
      } else {
        q[0] = 1;
        c += 0.3 + 4.2 * rush(dt, 0.62);
      }
    }
    if (last === 2) c += 0.9 * rush(dt, 0.45);
    if (other === p) {
      q[2] = 1;
      c += 1.5 + 2.5 * rush(dt, 0.5);
    }
    c += DIST[from][p] * (0.06 + 0.5 * rush(dt, 0.34));
    return c + stance(f ? l : p, f ? p : r, q) * (1 + 0.8 * rush(dt, 0.5));
  }
  /* both feet, on panels a (left foot) and b (right foot) */
  function jumpStep(l, r, last, a, b, dt, q) {
    q[5] = 1;
    return (
      0.35 +
      2 * rush(dt, 0.55) +
      (DIST[l][a] + DIST[r][b]) * (0.05 + 0.25 * rush(dt, 0.45)) +
      stance(a, b, q) * 0.8 +
      (a !== b && PX_[a] === PX_[b] ? 0.35 : 0)
    );
  }
  /* ev: [{t, o:[{d:[panels], w:how little we like it}]}]. Gives the chosen panels, the foot for each one and what it costs.
   lively: how much we dislike a foot that comes down on the very same panel again. That is easy, but dull when it goes on */
  function walkFeet(ev, lively = 0, K) {
    const S = 48,
      INF = 1e9;
    let cost = new Float64Array(S).fill(INF);
    cost[L * 4 + R + 32] = 0;
    const back = [];
    ev.forEach((e, i) => {
      const dt = i ? e.t - ev[i - 1].t : 2,
        nx = new Float64Array(S).fill(INF),
        bk = new Array(S);
      for (let s = 0; s < S; s++) {
        const c0 = cost[s];
        if (c0 >= INF) continue;
        const last = s >> 4,
          l = (s >> 2) & 3,
          r = s & 3;
        for (const o of e.o) {
          const go = (nl, nr, f, c, q) => {
            const n = nl * 4 + nr + f * 16,
              t =
                c0 +
                c +
                o.w +
                (lively && f < 2 && last !== f && nl === l && nr === r ? lively : 0) +
                (K
                  ? q[3] * K.x +
                    q[2] * K.s +
                    q[4] * K.t +
                    q[1] * K.r +
                    q[0] * K.d +
                    (last === 2 && f < 2 && (f ? nr : nl) !== l && (f ? nr : nl) !== r ? K.a : 0)
                  : 0);
            if (t < nx[n]) {
              nx[n] = t;
              bk[n] = { s, o, f, c, q };
            }
          };
          if (o.d.length === 1)
            for (const f of [0, 1]) {
              const q = [0, 0, 0, 0, 0, 0],
                p = o.d[0],
                c = oneStep(l, r, last, f, p, dt, q);
              go(f ? l : p, f ? p : r, f, c, q);
            }
          else
            for (const [a, b] of [
              [o.d[0], o.d[1]],
              [o.d[1], o.d[0]],
            ]) {
              const q = [0, 0, 0, 0, 0, 0];
              go(a, b, 2, jumpStep(l, r, last, a, b, dt, q), q);
            }
        }
      }
      cost = nx;
      back.push(bk);
    });
    let s = 0;
    for (let i = 1; i < S; i++) if (cost[i] < cost[s]) s = i;
    const out = new Array(ev.length);
    for (let i = ev.length - 1; i >= 0; i--) {
      const b = back[i][s];
      out[i] = { d: b.o.d, f: b.f, c: b.c, q: b.q };
      s = b.s;
    }
    return out;
  }
  /* how hard is a finished chart on the feet? 0 is a stroll, 10 is a knot in your legs */
  function footing(notes) {
    if (!notes.length) return null;
    const w = walkFeet(notes.map((n) => ({ t: n.t, o: [{ d: n.pair || [n.dir], w: 0 }] }))),
      sum = [0, 0, 0, 0, 0, 0];
    w.forEach((x) => x.q.forEach((v, i) => (sum[i] += v)));
    const worst = w
        .map((x) => x.c)
        .sort((a, b) => b - a)
        .slice(0, Math.ceil(w.length * 0.1)),
      avg = w.reduce((a, x) => a + x.c, 0) / w.length,
      top = worst.reduce((a, b) => a + b, 0) / worst.length,
      lvl = clamp((avg * 1.7 + top * 0.55) / 0.42, 0, 10);
    return {
      lvl,
      avg,
      top,
      n: Object.fromEntries(FOOTN.map((k, i) => [k, sum[i]])),
      feet: w.map((x) => x.f),
      name:
        lvl < 2
          ? 'Very comfortable'
          : lvl < 3.6
            ? 'Comfortable'
            : lvl < 5.4
              ? 'Needs some care'
              : lvl < 7.4
                ? 'Tricky'
                : 'A knot in your legs',
    };
  }
  /* three kinds of footing, tuned until the mix of moves was that of charts made by hand (400 of them, by the Mintmania, OutFox Serenity and StepMania teams):
   x crossed legs, s switching feet on a panel, t turning sideways, r the same foot twice on a panel, d the same foot twice on two panels,
   a the first arrow after a double lies somewhere else than under your feet. More is avoided more */
  const FTN = ['Easy', 'Normal', 'Tricky'],
    FTK = [
      { x: 5, s: 4, t: 0.3, r: 0.05, d: 4, a: 1.1, j: 1.1, l: 0.2 },
      { x: -0.6, s: 3, t: -0.38, r: 0.05, d: 4, a: 0.4, j: 1.1, l: 0.4 },
      { x: -2.7, s: 2, t: -0.4, r: 0.05, d: 4, a: 0.6, j: 1.2, l: 0.5 },
    ];
  /* which two arrows a double has. Evenly mixed: the kinds go into a bag, are drawn one by one, and the bag is filled again when it is empty,
   so every song gets all of them about equally often. Easy on the feet: the walk below picks, and it mostly picks what lies near your feet */
  const pairsOn = () => {
    const l = PR.filter((_, i) => (opt.dset >> i) & 1);
    return l.length ? l : PR;
  };
  function bagOf(r, two) {
    let bag = [],
      last = null;
    return () => {
      if (!bag.length) {
        bag = [...two];
        for (let i = bag.length - 1; i > 0; i--) {
          const j = Math.floor(r.R() * (i + 1));
          [bag[i], bag[j]] = [bag[j], bag[i]];
        }
        if (bag.length > 1 && bag[bag.length - 1] === last) bag.reverse();
      }
      return (last = bag.pop());
    };
  }
  /* choose the panels for a list of moments {t, pair}. Chance decides between ways that are about equally comfortable */
  function easyFeet(r, keep, ft = 0) {
    const c = r.cs,
      o = r.own || {},
      K = { ...FTK[ft], ...o.K },
      one = c ? c.one : [L, D, U, R],
      two = c ? c.two : o.two || (o.mix ? PR : pairsOn()),
      draw = c ? (c.bag.length ? bagOf(r, c.bag) : null) : !o.two && (o.mix || !opt.dmix) ? bagOf(r, two) : null,
      few = one.length < 3,
      flat = (d) => (d.includes(L) && d.includes(R) ? 0 : d.includes(U) && d.includes(D) ? 0.35 : 0.75);
    if (o.rep) {
      // groups of the same arrow: the feet walk from group to group
      const G = [];
      for (const n of keep) {
        const g = G[G.length - 1];
        if (!g || n.pair || g[0].pair || g.length >= g.m) {
          const q = [n];
          q.m = o.rep[0] + Math.floor(r.R() * (o.rep[1] - o.rep[0] + 1));
          G.push(q);
        } else g.push(n);
      }
      const h = easyFeet(
        { ...r, own: { ...o, rep: 0 } },
        G.map((g) => g[0]),
        ft,
      );
      return G.flatMap((g, i) => g.map(() => h[i]));
    }
    // crossed legs: ◀ ▼ ▶ or the like in a row. Who keeps switching feet has to go past the other foot
    const cross = new Map();
    let cw = 0.5;
    if (o.cr)
      for (let i = 0; i < keep.length - 3; i++) {
        const q = keep.slice(i, i + 3);
        if (q.some((n) => n.pair) || q[2].t - q[1].t > 0.75 || q[1].t - q[0].t > 0.75 || (cw += o.cr * 1.3) < 1) continue;
        cw -= 1;
        const s = r.R() < 0.5,
          m = r.R() < 0.5 ? D : U;
        [s ? L : R, m, s ? R : L].forEach((d, k) => cross.set(q[k], d));
        i += 4;
      }
    const w = walkFeet(
      keep.map((n) => ({
        t: n.t,
        o: cross.has(n)
          ? [{ d: [cross.get(n)], w: 0 }]
          : n.pair
            ? draw
              ? [{ d: draw(), w: 0 }]
              : two.map((d) => ({
                  d,
                  w: r.R() * 1.3 + flat(d) * [1, 0.45, 0.2][ft] - (d.includes(U) && d.includes(D) ? 0.45 : 0),
                }))
            : one.map((d) => ({
                d: [d],
                w:
                  r.R() * (few ? 1.6 : K.j) +
                  (d === U || d === D ? 0 : 0.06) +
                  (c && c.fresh.length && c.fresh.length < c.one.length && !c.fresh.includes(d) ? c.push : 0),
              })),
      })),
      few ? 0 : K.l,
      K,
    );
    return w.map((x) => x.d);
  }

  /* ---------- the level, and steps of your own ----------
   The level is on the scale of the classic dance games, 1 to about 12. The formula was fitted to 229 charts of one team that rated all of them the same way:
   it lands within one level for 4 out of 5. It counts real seconds, so a faster song or a higher song speed gives a higher level */
  function levelOf(T, secs, doubles, crossed) {
    if (!T.length) return 0;
    let b = 0,
      j = 0;
    for (let i = 0; i < T.length; i++) {
      while (T[i] - T[j] > 10) j++;
      b = max(b, (i - j + 1) / 10);
    }
    return max(
      1,
      -5.35 +
        4.26 * Math.sqrt(T.length / max(1, secs)) +
        1.89 * Math.sqrt(b) +
        (0.76 * doubles) / max(1, secs) +
        (0.29 * crossed) / max(1, secs),
    );
  }
  /* q: which notes, a: steps a second, d: how many doubles, f: footing */
  const OWNQ = ['Half notes', 'Quarter notes', 'A few eighths', 'Eighth notes', 'A few sixteenths', 'Sixteenth notes'],
    OWNQS = [
      'Every other beat',
      'Only on the beat',
      'Now and then between two beats',
      'Between the beats as well',
      'Some very quick ones',
      'As quick as the song goes',
    ],
    OWND = ['None', 'A few', 'Some', 'Many', 'Very many'],
    OWNDS = [0, 0.04, 0.08, 0.14, 0.22],
    OWNFS = [
      'Your feet stay close, and wait where they are after a double',
      'You turn sideways now and then',
      'With crossed legs, and moves away from a double',
    ];
  const OWN0 = { q: 2, a: 2, d: 1, f: 0 },
    owns = load('own', {}),
    ownKey = (song, lv) => (song ? song.sid : 't' + lv),
    ownOf = (k) => ({ ...OWN0, ...owns.def, ...owns[k] }),
    ownId = (o) => [o.q, o.a, o.d, o.f].join('.');
  function setOwn(k, o) {
    owns[k] = { ...ownOf(k), ...o };
    save('own', owns);
  }
  /* ---------- practice: one thing at a time ----------
   Every section trains one thing, and has five difficulties that are only about that thing. Then you pick the song.
   mix: how many notes there are in a beat: on the beat, between two beats (eighths), and the quick ones (sixteenths)
   d: a double every so many beats, pg: the room around it in seconds, f: footing, K: what the feet should do more (minus) or less (plus)
   rep: the same arrow this many times in a row, at least and at most */
  const DIFN = ['Very easy', 'Easy', 'Medium', 'Hard', 'Very hard'];
  const DRILLS = {
    half: [
      'Half notes',
      'Every other beat, with time to walk',
      [
        ['One press in a bar', { mix: [0.25, 0, 0] }],
        ['Two in some bars', { mix: [0.375, 0, 0] }],
        ['Always two in a bar', { mix: [0.5, 0, 0] }],
        ['Always two, sometimes you turn sideways', { mix: [0.5, 0, 0], f: 1 }],
        ['Always two, with a double now and then', { mix: [0.5, 0, 0], f: 1, d: 8, pg: 0.5 }],
      ],
    ],
    quarter: [
      'Quarter notes',
      'On the beat',
      [
        ['Half of the beats', { mix: [0.5, 0, 0] }],
        ['Two beats out of three', { mix: [0.66, 0, 0] }],
        ['Most beats', { mix: [0.82, 0, 0] }],
        ['Every single beat', { mix: [1, 0, 0] }],
        ['Every beat, and you turn sideways', { mix: [1, 0, 0], f: 1 }],
      ],
    ],
    eighth: [
      'Eighth notes',
      'Twice as quick: also between the beats',
      [
        ['One every two bars', { mix: [0.75, 0.125, 0] }],
        ['One in every bar', { mix: [0.88, 0.25, 0] }],
        ['Two in every bar', { mix: [1, 0.5, 0] }],
        ['Three in every bar', { mix: [1, 0.75, 0] }],
        ['All of them, without a stop', { mix: [1, 1, 0] }],
      ],
    ],
    off: [
      'Off the beat',
      'Between the beats, when nothing is on the beat',
      [
        ['Now and then', { mix: [0.75, 0.2, 0], off: 1 }],
        ['Once in a bar', { mix: [0.7, 0.3, 0], off: 1 }],
        ['As much between as on the beat', { mix: [0.5, 0.5, 0], off: 1 }],
        ['Mostly between the beats', { mix: [0.25, 0.75, 0], off: 1 }],
        ['Only between the beats', { mix: [0, 1, 0], off: 1 }],
      ],
    ],
    sixteenth: [
      'Sixteenth notes',
      'Four in a beat. Pick a slow song first',
      [
        ['One every two bars', { mix: [1, 0.25, 0.125] }],
        ['One in every bar', { mix: [1, 0.4, 0.25] }],
        ['Two in every bar', { mix: [1, 0.6, 0.5] }],
        ['One in every beat', { mix: [1, 0.8, 1] }],
        ['All of them, without a stop', { mix: [1, 1, 2] }],
      ],
    ],
    double: [
      'Doubles',
      'Two arrows at the same time',
      [
        ['Every four bars, only ◀ ▶', { mix: [0.5, 0, 0], d: 16, pg: 0.7, two: [[L, R]] }],
        [
          'Every two bars, ◀ ▶ and ▲ ▼',
          {
            mix: [0.6, 0, 0],
            d: 8,
            pg: 0.55,
            two: [
              [L, R],
              [U, D],
            ],
          },
        ],
        ['Every bar, all pairs', { mix: [0.75, 0, 0], d: 4, pg: 0.36 }],
        ['Every other beat', { mix: [0.75, 0, 0], d: 2, pg: 0.36 }],
        ['One after the other', { mix: [1, 0, 0], d: 1, pg: 0.24 }],
      ],
    ],
    after: [
      'After a double',
      'Where the next arrow comes',
      [
        ['Always under one of your feet', { mix: [0.75, 0, 0], d: 8, pg: 0.5, K: { a: 6 } }],
        ['Sometimes somewhere else', { mix: [0.75, 0, 0], d: 8, pg: 0.5, K: { a: 0.3 } }],
        ['Mostly somewhere else', { mix: [0.75, 0, 0], d: 8, pg: 0.45, K: { a: -1.2 } }],
        ['Mostly somewhere else, in every bar', { mix: [0.85, 0, 0], d: 4, pg: 0.36, K: { a: -2 } }],
        ['The same, with quicker notes', { mix: [1, 0.4, 0], d: 4, pg: 0.24, f: 1, K: { a: -2.4 } }],
      ],
    ],
    foot: [
      'Footing',
      'What your feet have to do',
      [
        ['They stay close to each other', { mix: [0.6, 0, 0] }],
        ['They stay close, with more presses', { mix: [0.8, 0, 0] }],
        ['You turn sideways', { mix: [0.85, 0, 0], f: 1, K: { t: -0.55, r: 0.5 } }],
        ['You turn sideways, a bit quicker', { mix: [1, 0.3, 0], f: 1, K: { t: -0.6, r: 0.4 } }],
        ['Crossed legs: ◀ ▼ ▶ with left, right, left', { mix: [1, 0.3, 0], f: 2, K: { r: 0.3 }, cr: 0.16 }],
      ],
    ],
    repeat: [
      'Repeated arrows',
      'The same arrow again and again',
      [
        ['Two times', { mix: [0.66, 0, 0], rep: [2, 2] }],
        ['Two or three times', { mix: [0.82, 0, 0], rep: [2, 3] }],
        ['Three or four times', { mix: [1, 0, 0], rep: [3, 4] }],
        ['Three or four times, with eighths', { mix: [1, 0.4, 0], rep: [3, 4] }],
        ['Up to six times, with more eighths', { mix: [1, 0.75, 0], rep: [4, 6] }],
      ],
    ],
  };
  const RHY = ['half', 'quarter', 'eighth', 'off', 'sixteenth'],
    drillOf = () => {
      for (let i = nav.length; i--;) if (nav[i].drill) return nav[i].drill;
      return null;
    },
    curDf = () => (drillOf() ? 5 : opt.diff);
  const drillN = (q) =>
      q.ids.length === 1 ? DRILLS[q.ids[0]][0] : q.ids.map((k, i) => (i ? DRILLS[k][0].toLowerCase() : DRILLS[k][0])).join(', '),
    drillT = (q) => q.ids.map((k) => DRILLS[k][2][q.i][0]);
  /* several sections together: the rhythms add up, and the rest is laid over them */
  function drillR(q) {
    if (!q) return null;
    const R = q.ids.map((k) => [k, DRILLS[k][2][q.i][1]]),
      rh = R.filter((x) => RHY.includes(x[0])),
      M = (rh.length ? rh : R).map((x) => x[1].mix),
      o = { mix: [0, 1, 2].map((i) => Math.max(...M.map((m) => m[i]))), f: 0, K: {}, name: drillN(q), id: q.ids.join('+') + q.i };
    const has = (k) => q.ids.includes(k);
    o.half = has('half') && !has('quarter') && !has('off') && !has('sixteenth') ? 1 : 0;
    if (o.half) o.mix[0] = DRILLS.half[2][q.i][1].mix[0];
    if (has('off') && !has('quarter') && !has('sixteenth') && !has('half')) {
      o.off = 1;
      if (has('eighth')) {
        o.off = 0;
        o.mix[0] = DRILLS.eighth[2][q.i][1].mix[0];
      }
    }
    for (const [, x] of R) {
      if (x.d) {
        o.d = min(o.d || 99, x.d);
        o.pg = min(o.pg || 9, x.pg);
      }
      if (x.two) o.two = x.two;
      if (x.rep) o.rep = x.rep;
      if (x.cr) o.cr = x.cr;
      o.f = max(o.f, x.f || 0);
      Object.assign(o.K, x.K);
    }
    return o;
  }
  /* picks the notes. The loudest of every kind come first, spread evenly. Where the song itself is silent on a beat, a soft one may still be used,
   so that you really get what you want to practise, exactly in time */
  function drillNotes(r, l, m) {
    const o = r.own,
      pg = o.mix[1] > 0.3 ? min(o.pg || 9, max(0.15, r.spb * r.rate * 0.48)) : o.pg,
      at = new Set(l.map((n) => n.b.toFixed(2))),
      s = r.song,
      lm = s ? [...s.lo].sort((a, b) => a - b)[s.lo.length >> 1] || 1 : 1,
      n = Math.floor(r.end - m),
      sw = r.mus.sw || 0;
    for (let i = s ? 4 : 0; i < n - (s ? 2 : 0); i++) {
      if (s && s.lo[i] < lm * 0.2) continue;
      const g = s ? (i - s.bar + 8) % 4 : i % 4;
      for (const [u, k] of [
        [0, g],
        [0.5, 5],
        [0.25 + sw / 4, 9],
        [0.75 + sw / 4, 9],
      ])
        if (!at.has((m + i + u).toFixed(2))) l.push({ b: m + i + u, e: 0.02, g: k });
    }
    const kind = (n) => (n.g < 4 ? 0 : n.g === 5 ? 1 : 2),
      beat = (n) => Math.floor(n.b - m + 0.001),
      RK = [0, 6, 3, 5, 1, 7, 2, 4],
      keep = [],
      cnt = [new Map(), new Map(), new Map()];
    for (const n of l) {
      n.t = tOf(r, n.b) * r.rate;
      n.k = kind(n);
      n.u = beat(n);
      n.o = n.e + (n.k === 0 ? [1.2, 0, 0.7, 0.2][n.g] * (o.half ? 3 : 1) : 0) - RK[n.u % 8] * 0.02;
    }
    if (o.d) {
      const down = [...new Set(l.filter((n) => n.g === 0).map((n) => n.b))].sort((a, b) => a - b);
      for (const n of l)
        if (
          n.k === 0 &&
          (o.d >= 4 ? n.g === 0 && down.indexOf(n.b) % (o.d / 4) === ((o.d / 8) | 0) : o.d === 2 ? n.g % 2 === 0 : 1)
        ) {
          n.pair = 1;
          n.o += 9;
        }
    }
    const sofar = (k, u, w) => {
      let c = 0;
      for (let i = u - w + 1; i < u + w; i++) c += (cnt[k].get(i) || 0) * (1 - abs(i - u) / w);
      return c;
    }; // a soft window: how full it is around here
    l.sort((a, b) => b.o - a.o || a.b - b.b);
    for (const n of l) {
      const v = o.mix[n.k];
      if (!v || (o.half && n.k === 0 && n.g % 2)) continue;
      const full = n.k < 2 ? 1 : 2,
        own = cnt[n.k].get(n.u) || 0;
      if (own >= full || (!n.pair && v < full && sofar(n.k, n.u, 8) + 0.55 > v * 8)) continue;
      if (o.off && !n.pair && keep.some((k) => k.k !== n.k && k.u === n.u)) continue;
      if (keep.some((k) => abs(k.t - n.t) < (k.pair || n.pair ? pg || 0.3 : 0.085) - 0.012)) continue;
      keep.push(n);
      cnt[n.k].set(n.u, own + 1);
    }
    return keep.sort((a, b) => a.b - b.b);
  }
  /* the pages */
  const COMBO = load('combo', ['eighth', 'double']);
  const drillsS = () => ({
    t: 'Practice',
    sub: 'One thing at a time, to any song',
    L: () => [
      ...Object.entries(DRILLS).map(([k, [h, s]]) => ({ h, s, go: () => go(drillDifS([k])) })),
      { h: 'Combinations', s: 'Tick what you want together', go: () => go(comboS()) },
    ],
  });
  const comboS = () => ({
    t: 'Combinations',
    sub: 'Tick two or more, then Go',
    L: () => [
      ...Object.entries(DRILLS).map(([k, [h, s]]) => ({
        h,
        s,
        v: COMBO.includes(k) ? '☑' : '☐',
        act: 1,
        go: () => {
          const i = COMBO.indexOf(k);
          i < 0 ? COMBO.push(k) : COMBO.splice(i, 1);
          save('combo', COMBO);
          ui(1);
          draw();
        },
      })),
      {
        h: 'Go',
        s: COMBO.length ? drillN({ ids: comboL() }) : 'Tick something first',
        go: () => (COMBO.length ? go(drillDifS(comboL())) : toast('Tick something first')),
      },
    ],
  });
  const comboL = () => Object.keys(DRILLS).filter((k) => COMBO.includes(k));
  const drillCard = (q) =>
    `<h2>${DIFN[q.i]}</h2>${q.ids.map((k) => `<p>${q.ids.length > 1 ? `<b>${DRILLS[k][0]}:</b> ` : ''}${esc(DRILLS[k][2][q.i][0])}</p>`).join('')}`;
  const drillDifS = (ids) => ({
    t: 'How hard?',
    sub: drillN({ ids }),
    i: 0,
    card: () => drillCard({ ids, i: clamp(rowI(), 0, 4) }),
    L: () => DIFN.map((h, i) => ({ h, s: drillT({ ids, i }).join('. '), go: () => go({ ...sources(), drill: { ids, i } }) })),
  });
  const drillGo = (d, lv, f) => ({
    t: 'Ready?',
    hard: 1,
    sub: (d ? d.t : GAMES[cur].lv[lv][0]) + ', ' + drillN(drillOf()).toLowerCase(),
    d,
    lv: d ? undefined : lv,
    L: () => {
      const q = drillOf(),
        st = stOf(5, d ? undefined : lv, d);
      return [
        {
          h: 'Play',
          s: st ? `${lvT(st)}. ${st.presses} presses, up to ${st.peak} a second` : 'As soon as the song has loaded',
          go: f,
        },
        {
          h: 'Difficulty',
          s: drillT(q).join('. '),
          v: DIFN[q.i],
          go: () => {
            q.i = wrap(q.i + 1, 5);
            ui(1);
            draw();
          },
        },
        ...slidersL({ d, lv: d ? undefined : lv }),
        { h: 'Another song', s: 'Same practice', go: leave },
        {
          h: 'Practice something else',
          s: 'Back to the sections',
          go: () => {
            while (nav.length > 1 && top1().t !== 'Practice') nav.pop();
            ui(2);
            draw();
          },
        },
      ];
    },
  });
  /* ---------- my timing: early or late, and what it depends on ----------
   Two charts as in Project OutFox and Simply Love: how often you were how far off (smoothed a little, coloured by grade), and every press along the song.
   Then the same presses in groups. If one arrow or one kind of note is off, shifting the timing does not help. If everything is off by the same amount, it does */
  const timNow = (x) => x.m + x.v - opt.off - (songOff[x.id] || 0); // what an earlier song would give with the timing of now
  const TC = ['#5fd068', '#3aa0e8', '#ffb12e', '#ff5b77'],
    timLog = load('tim', []),
    songOff = load('soff', {}),
    offKey = (song, lv) => (song ? song.sid : 't' + lv),
    offOf = (r) => opt.off + (songOff[offKey(r.song, r.lv)] || 0);
  /* one line for every note that is over. dir2: all arrows of it, k: 0 on the beat, 1 eighth, 2 quicker */
  function noteDown(r, n, ms, q) {
    if (!n.live || r.demo) return;
    const T = (b) => tOf(r, b) - tOf(r, r.main),
      u = (((n.b - r.main) % 1) + 1) % 1,
      p = r.tm[r.tm.length - 1];
    r.tm.push({
      t: T(n.b),
      ms,
      q,
      d: n.pair || [n.dir],
      k: u < 0.02 || u > 0.98 ? 0 : abs(u - 0.5) < 0.02 ? 1 : 2,
      g: p ? T(n.b) - p.t : 9,
      ad: p && p.d.length > 1 && !n.pair ? 1 : 0,
    });
  }
  const med = (v) => {
      if (!v.length) return 0;
      const s = [...v].sort((a, b) => a - b),
        h = s.length >> 1;
      return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
    },
    sdev = (v) => {
      const m = v.reduce((a, b) => a + b, 0) / v.length;
      return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / max(1, v.length - 1));
    };
  const sg = (v) => {
      const x = Math.round(v);
      return (x > 0 ? '+' : x < 0 ? '−' : '') + abs(x);
    },
    el_ = (v) => (v < 0 ? 'early' : 'late');
  function timing(r) {
    const hit = r.tm.filter((x) => x.q > 0),
      v = hit.map((x) => x.ms),
      n = v.length,
      m = med(v),
      sd = n > 1 ? sdev(v) : 0,
      se = (x) => (1.25 * max(8, sdev(x))) / Math.sqrt(x.length),
      len = r.tm.length ? r.tm[r.tm.length - 1].t : 1,
      G = [];
    const grp = (set, h, f) => {
      const a = r.tm.filter(f),
        b = a.filter((x) => x.q > 0).map((x) => x.ms);
      if (a.length) G.push({ set, h, v: b, m: med(b), n: b.length, miss: a.length - b.length });
    };
    [
      [L, '◀ left'],
      [D, '▼ down'],
      [U, '▲ up'],
      [R, '▶ right'],
    ].forEach(([d, h]) => grp('arrow', h, (x) => x.d.length === 1 && x.d[0] === d));
    grp('arrow', 'Doubles', (x) => x.d.length > 1);
    ['On the beat', 'Eighths', 'Sixteenths'].forEach((h, k) => grp('kind', h, (x) => x.k === k));
    grp('kind', 'Right after a double', (x) => x.ad);
    grp('kind', 'Quick notes', (x) => x.g < 0.35);
    grp('kind', 'After a rest, over 1.2 s', (x) => x.g > 1.2 && x.g < 9);
    for (let i = 0; i < 4; i++)
      grp(
        'song',
        ['First quarter', 'Second quarter', 'Third quarter', 'Last quarter'][i],
        (x) => min(3, Math.floor((x.t / len) * 4)) === i,
      );
    // does one group differ clearly from all others?
    let odd = null;
    for (const g of G) {
      if (g.n < 8 || n - g.n < 8 || g.set === 'song') continue;
      const rest = [...v];
      for (const x of g.v) rest.splice(rest.indexOf(x), 1);
      const d = g.m - med(rest),
        z = (abs(d) / Math.hypot(se(g.v), se(rest))) * (abs(g.m) < abs(med(rest)) ? 0.5 : 1);
      if (abs(d) >= 12 && z > (abs(g.m) < abs(med(rest)) ? 1.5 : 3) && (!odd || z > odd.z))
        odd = { h: g.h, d, z, m: g.m, rest: med(rest) };
    }
    let drift = 0;
    if (n >= 24) {
      const mt = hit.reduce((a, x) => a + x.t, 0) / n,
        mv = v.reduce((a, b) => a + b, 0) / n;
      let a = 0,
        b = 0;
      for (const x of hit) {
        a += (x.t - mt) * (x.ms - mv);
        b += (x.t - mt) ** 2;
      }
      const s = a / max(1e-9, b),
        e = sd / Math.sqrt(max(1e-9, b));
      if (abs(s * len) >= 18 && abs(s / e) > 3.5) drift = s * len;
    }
    const id = offKey(r.song, r.lv),
      others = timLog.filter((x) => x.id !== id).slice(-12),
      usual = others.length >= 3 ? med(others.map(timNow)) : null,
      shift = n >= 12 && abs(m) >= 10 && abs(m) > 2.5 * se(v) ? Math.round(m / 5) * 5 : 0;
    // misses: was there a press close by?
    const lost = { early: 0, late: 0, wrong: 0, none: 0 };
    for (const x of r.tm)
      if (x.q <= 0) {
        const c = r.st.filter((s) => abs(s.t - x.t) < 0.32).sort((a, b) => abs(a.t - x.t) - abs(b.t - x.t)),
          s = c.find((s) => x.d.includes(s.d));
        if (s) {
          const e = (s.t - x.t) * 1000;
          lost[e < 0 ? 'early' : 'late']++;
        } else lost[c.length ? 'wrong' : 'none']++;
      }
    const only = shift && usual !== null && abs(m - usual) >= 14; // this song is off, the others are not
    return {
      n,
      m,
      sd,
      avg: n ? v.reduce((a, b) => a + b, 0) / n : 0,
      err: n ? v.reduce((a, b) => a + abs(b), 0) / n : 0,
      early: v.filter((x) => x < 0).length,
      v,
      G,
      odd,
      drift,
      shift,
      only,
      usual,
      lost,
      id,
      len,
      hit,
      all: r.tm,
      win: win().map((x) => x * 1000),
      name: r.song ? r.song.name : r.g.lv[r.lv][0],
    };
  }
  const steady = (s) => (s < 18 ? 'Very steady' : s < 30 ? 'Steady' : s < 45 ? 'A bit uneven' : 'Uneven');
  /* the answer in words */
  function timSay(T) {
    if (T.n < 12) return ['Too few presses to say much about your timing.'];
    const o = [];
    if (!T.shift) o.push('You are right on the beat.');
    else
      o.push(
        `You press about ${abs(Math.round(T.m))} ms ${el_(T.m)}. ${Math.round((100 * (T.m < 0 ? T.early : T.n - T.early)) / T.n)}% of your presses are ${el_(T.m)}.`,
      );
    if (T.odd)
      o.push(
        `It depends on: ${T.odd.h.toLowerCase()}. There you are at ${sg(T.odd.m)} ms, everywhere else at ${sg(T.odd.rest)} ms.` +
          (T.shift ? ' So shifting the timing would only move the problem.' : ''),
      );
    else if (T.drift)
      o.push(
        `You drift: from start to end you get ${abs(Math.round(T.drift))} ms ${T.drift < 0 ? 'earlier' : 'later'}.` +
          (T.shift ? ' That can be you getting tired, or the beat that moves away.' : ''),
      );
    else if (T.shift)
      o.push(
        T.only
          ? `In your other songs you are at ${sg(T.usual)} ms, so it is this song. Shift only this song.`
          : T.usual !== null
            ? 'It is the same in your other songs, and for every arrow. So shifting the timing helps.'
            : 'It is about the same for every arrow and every kind of note, so shifting the timing should help.',
      );
    if (T.sd >= 45) o.push('Your presses are spread wide, so practise first. A shift matters less.');
    return o;
  }
  /* how often you were how far off. The line is smoothed, like in Simply Love: with few presses a raw chart is only noise */
  function timHist(v, W, hits, h = 150, small = 0) {
    const w = 600,
      X = (x) => w / 2 + (x / W[2]) * (w / 2 - 6),
      s = v.length > 1 ? clamp(sdev(v) * 0.55 * v.length ** -0.2, 3, 14) : 5,
      y = [];
    let top = 0;
    for (let x = -W[2]; x <= W[2]; x += 2) {
      let a = 0;
      for (const q of v) {
        const u = (q - x) / s;
        if (abs(u) < 4) a += Math.exp((-u * u) / 2);
      }
      y.push([x, a]);
      top = max(top, a);
    }
    const base = h - (small ? 2 : 22),
      H = base - (small ? 3 : 16),
      Y = (a) => base - (a / (top || 1)) * H;
    const reg = [
      [-W[2], -W[1], 2],
      [-W[1], -W[0], 1],
      [-W[0], W[0], 0],
      [W[0], W[1], 1],
      [W[1], W[2], 2],
    ];
    let o = '';
    for (const [a, b, c] of reg) {
      const p = y.filter((q) => q[0] >= a - 2 && q[0] <= b + 2);
      if (p.length)
        o +=
          `<rect x="${X(a)}" y="${base - H}" width="${X(b) - X(a)}" height="${H}" fill="${TC[c]}" opacity=".13"/>` +
          (top
            ? `<polygon fill="${TC[c]}" points="${X(max(a, p[0][0]))},${base} ${p.map((q) => X(clamp(q[0], a, b)).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')} ${X(min(b, p[p.length - 1][0]))},${base}"/>`
            : '');
    }
    const m = med(v);
    o += `<line x1="${w / 2}" x2="${w / 2}" y1="${base - H - 3}" y2="${base}" stroke="#27408b" stroke-width="2.5"/>`;
    if (v.length)
      o += `<line x1="${X(m)}" x2="${X(m)}" y1="${base - H - (small ? 2 : 4)}" y2="${base}" stroke="#d2264a" stroke-width="3" stroke-dasharray="6 4"/>`;
    if (!small) {
      o +=
        `<text x="4" y="12">Early</text><text x="${w - 4}" y="12" text-anchor="end">Late</text>` +
        (v.length
          ? `<text x="${clamp(X(m), 60, w - 60) + (m < 0 ? -8 : 8)}" y="12" text-anchor="${m < 0 ? 'end' : 'start'}" fill="#d2264a">middle ${sg(m)} ms</text>`
          : '') +
        [-W[2], -W[1], -W[0], 0, W[0], W[1], W[2]]
          .map((x, i) => `<text x="${clamp(X(x), 14, w - 14)}" y="${h - 5}" text-anchor="middle">${x ? sg(x) : '0'}</text>`)
          .join('');
    }
    return `<svg class="tm" viewBox="0 0 ${w} ${h}" role="img" aria-label="How often you were how far off"${small ? ' preserveAspectRatio="none" style="height:34px"' : ''}>${o}</svg>`;
  }
  /* every press along the song. Above the line is early, below is late, a miss is a red line. As in OutFox */
  function timScatter(T, h = 132) {
    const w = 600,
      W = T.win[2],
      X = (t) => 4 + (t / max(1, T.len)) * (w - 8),
      Y = (x) => 8 + ((x + W) / (2 * W)) * (h - 16);
    let o = '';
    for (const [a, c] of [
      [T.win[2], 2],
      [T.win[1], 1],
      [T.win[0], 0],
    ])
      o += `<rect x="0" width="${w}" y="${Y(-a)}" height="${Y(a) - Y(-a)}" fill="${c === 2 ? '#fdfdf9' : 'none'}"/><rect x="0" width="${w}" y="${Y(-a)}" height="${Y(a) - Y(-a)}" fill="${TC[c]}" opacity=".12"/>`;
    for (const x of T.all)
      if (x.q <= 0) o += `<rect x="${X(x.t) - 0.8}" y="0" width="1.6" height="${h}" fill="${TC[3]}" opacity=".7"/>`;
    o += `<line x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}" stroke="#27408b" stroke-width="1.5"/>`;
    const r = T.hit.length > 300 ? 2 : 2.8;
    for (const x of T.hit)
      o += `<circle cx="${X(x.t).toFixed(1)}" cy="${Y(clamp(x.ms, -W, W)).toFixed(1)}" r="${r}" fill="${x.q === 2 ? '#2f9e3a' : x.q === 1 ? '#1f7fc4' : '#dd8a00'}"/>`;
    // the middle as it moves: every point looks at 12 seconds around it
    const p = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * T.len,
        q = T.hit.filter((x) => abs(x.t - t) < max(6, T.len * 0.06)).map((x) => x.ms);
      if (q.length > 3) p.push(X(t).toFixed(1) + ',' + Y(med(q)).toFixed(1));
    }
    return `<svg class="tm" viewBox="0 0 ${w} ${h}" role="img" aria-label="Every press along the song">${o}<polyline points="${p.join(' ')}" fill="none" stroke="#d2264a" stroke-width="2.5"/><text x="5" y="14">Early</text><text x="5" y="${h - 5}">Late</text></svg>`;
  }
  const timRows = (T, set) =>
    T.G.filter((g) => g.set === set)
      .map(
        (g) =>
          `<div class="tr"><span>${g.h}<small>${g.n} hit${g.miss ? ', ' + g.miss + ' missed' : ''}</small></span>${timHist(g.v, T.win, 0, 40, 1)}<b>${g.n ? sg(g.m) + ' ms' : ''}</b></div>`,
      )
      .join('');
  function timPage(T, go1) {
    const H = (h, x) => `<h2>${h}</h2>${x}`,
      V = [
        [
          'All presses',
          'How far off, and when',
          () =>
            H(
              'All presses',
              timSay(T)
                .map((x) => `<p>${esc(x)}</p>`)
                .join('') +
                timHist(T.v, T.win) +
                timScatter(T) +
                `<dl><div><dt>Middle</dt><dd>${sg(T.m)}</dd></div><div><dt>Average miss-by</dt><dd>${Math.round(T.err)}</dd></div><div><dt>Spread</dt><dd>${Math.round(T.sd)}</dd></div><div><dt>${steady(T.sd)}</dt><dd>${T.n}</dd></div></dl>`
                  .replace('Average miss-by', 'Off by, on average')
                  .replace(
                    /<dt>(Very steady|Steady|A bit uneven|Uneven)<\/dt><dd>(\d+)/,
                    (m, a, b) => `<dt>Presses</dt><dd>${b}`,
                  ) +
                `<p class="dim">In milliseconds. ${steady(T.sd)}: two out of three presses are within ${Math.round(T.sd)} ms of your own average.</p>`,
            ),
        ],
        [
          'By arrow',
          'Is it one foot, or one side?',
          () =>
            H(
              'By arrow',
              timRows(T, 'arrow') +
                '<p class="dim">The blue line is the beat, the red one is your middle. If only one arrow is off, it is the way to that arrow, not the timing.</p>',
            ),
        ],
        [
          'By kind of note',
          'Eighths, after a double, after a rest',
          () =>
            H(
              'By kind of note',
              timRows(T, 'kind') +
                '<p class="dim">Often early on quick notes: you rush. Late after a double: your feet need longer to get away.</p>',
            ),
        ],
        [
          'Through the song',
          'Do you drift?',
          () =>
            H(
              'Through the song',
              timRows(T, 'song') +
                timScatter(T) +
                `<p class="dim">${T.drift ? `From start to end you get ${abs(Math.round(T.drift))} ms ${T.drift < 0 ? 'earlier' : 'later'}.` : 'No clear drift.'} The red line is your middle at every moment.</p>`,
            ),
        ],
        [
          'Misses',
          'What happened there',
          () => {
            const l = T.lost,
              n = l.early + l.late + l.wrong + l.none;
            return H(
              'Misses',
              n
                ? [
                    ['Right arrow, but too early', l.early],
                    ['Right arrow, but too late', l.late],
                    ['Another arrow', l.wrong],
                    ['Nothing pressed', l.none],
                  ]
                    .map(
                      ([h, v]) =>
                        `<div class="tr m"><span>${h}</span><i><u style="width:${(100 * v) / n}%"></u></i><b>${v}</b></div>`,
                    )
                    .join('') +
                    '<p class="dim">Counted when there was a press within a third of a second. Nothing pressed can also mean that the mat did not notice your foot.</p>'
                : '<p>No misses at all.</p>',
            );
          },
        ],
        [
          'Last songs',
          'Is it you, or this song?',
          () =>
            H(
              'Last songs',
              timLog
                .slice(-9)
                .reverse()
                .map(
                  (x) =>
                    `<div class="tr l"><span>${esc(x.n)}<small>${x.e ? '' : 'beat found by listening, '}spread ${Math.round(x.s)}</small></span><i><u style="left:${50 + clamp((timNow(x) / T.win[2]) * 50, -50, 50)}%"></u></i><b>${sg(timNow(x))} ms</b></div>`,
                )
                .join('') +
                '<p class="dim">Your middle in each song, with the timing as it is set now. All on the same side: shift the timing. Only one: shift that song.</p>',
            ),
        ],
      ];
    return {
      t: 'My timing',
      sub: T.name,
      still: 1,
      wide: 1,
      card: () => V[clamp(rowI(), 0, V.length - 1)][2](),
      L: () => [
        ...V.map(([h, s]) => ({
          h,
          s,
          go: () => {
            const s = top1();
            s.i = wrap(s.i + 1, V.length);
            draw();
          },
          act: 1,
        })),
        ...timShift(T),
        ...(songOff[T.id]
          ? [
              {
                h: 'Undo the shift of this song',
                s: `It is ${sg(songOff[T.id])} ms now`,
                act: 1,
                go: () => {
                  delete songOff[T.id];
                  save('soff', songOff);
                  T.done = 1;
                  draw();
                  toast('This song is back to the timing of all songs');
                },
              },
            ]
          : []),
        { h: 'Back to the results', go: leave },
      ],
    };
  }
  /* the shift that the presses ask for, for all songs or only for this one */
  function timShift(T) {
    if (!T.shift || T.done) return [];
    const s = T.shift,
      done = (f) => () => {
        f();
        T.done = 1;
        draw();
        toast('Timing shifted. Play again to feel it.');
      },
      all = {
        h: `Shift the timing by ${abs(s)} ms`,
        s: `For every song. You land ${el_(s)}`,
        act: 1,
        go: done(() => {
          opt.off = clamp(opt.off + s, -150, 250);
          save1();
        }),
      },
      one = {
        h: `Shift only this song by ${abs(s)} ms`,
        s: T.usual === null ? 'If other songs feel fine' : `Your other songs are at ${sg(T.usual)} ms`,
        act: 1,
        go: done(() => {
          songOff[T.id] = clamp((songOff[T.id] || 0) + s, -200, 200);
          save('soff', songOff);
        }),
      };
    return T.only ? [one, all] : [all, one];
  }
  function timKeep(T, r) {
    if (T.n < 12) return;
    const i = timLog.findIndex((x) => x.id === T.id);
    if (i >= 0) timLog.splice(i, 1);
    timLog.push({
      id: T.id,
      n: T.name.slice(0, 40),
      m: +T.m.toFixed(1),
      s: +T.sd.toFixed(1),
      v: offOf(r),
      e: r.song ? +!!r.song.exact : 1,
    });
    if (timLog.length > 30) timLog.shift();
    save('tim', timLog);
  }
  /* on the results: the shift when it would really help, and the way to the charts */
  const timItems = (T) =>
    T && T.all.length
      ? [
          ...(T.odd || T.sd > 60 ? [] : timShift(T).slice(0, 1)),
          {
            h: 'My timing',
            s:
              T.n < 12
                ? 'Charts of your presses'
                : T.odd
                  ? 'Off on: ' + T.odd.h.toLowerCase()
                  : T.shift
                    ? `${abs(Math.round(T.m))} ms ${el_(T.m)}. See why`
                    : 'Right on the beat. See the charts',
            go: () => go(timPage(T)),
          },
        ]
      : [];
  /* ---------- the career: twenty small chapters of five steps each ----------
   Where the numbers come from:
     charts made by hand   The easiest level of the OutFox pack has about one step every 2.3 seconds, and it takes ten levels to get to three in a second. Doubles are there early
                           but rare, ◀ ▶ and ▲ ▼ first and the corners later. Eighths come after that, then quick notes and crossed legs. The chapters keep that order and pace
     research on learning  One step every two seconds suits even beginners over 60. People learn most when about 85 in 100 go well. A new thing is easier to get when it comes
                           alone, and it sticks better when it is mixed with what you know already
   So every chapter adds one thing. Its first step is slow and mostly that one thing, later steps mix it with the rest and get a bit busier. The next chapter starts slower again.
   The third step opens the next chapter, the last two are for who wants more. Whoever knows it already can go to the third step at once.
   Every row: name, what it is, new moves for step 1 and 2, beats a minute, presses a second for the five steps, and x: eighths (m1), quick notes (m2), beats between doubles (d), footing (f), and so on */
  const PARTS = [
    [0, 'First walk'],
    [6, 'Two at once'],
    [11, 'Between the beats'],
    [17, 'Top dog'],
  ];
  const CHAP = [
    ['Holes and balloons', 'Two arrows, and lots of time', ['U R'], 88, [0.36, 0.41, 0.46, 0.52, 0.58], { half: 1 }],
    ['Digging', 'One more arrow: ▼', ['D'], 90, [0.38, 0.44, 0.5, 0.56, 0.64], { half: 1 }],
    ['Bees', 'One more arrow: ◀', ['L'], 92, [0.4, 0.46, 0.53, 0.6, 0.68], { half: 1 }],
    ['All four arrows', 'Nothing new, just a bit more', [], 98, [0.5, 0.57, 0.64, 0.72, 0.8], { half: 1 }],
    [
      'Same arrow again',
      'The same arrow two or three times',
      [],
      96,
      [0.55, 0.62, 0.7, 0.78, 0.88],
      {
        rep: [
          [2, 2],
          [2, 2],
          [2, 3],
          [2, 3],
          [3, 4],
        ],
      },
    ],
    ['On the beat', 'Closer together, up to every beat', [], 98, [0.62, 0.72, 0.84, 1, 1.2], {}],
    ['Balloon and bee', 'Your first double: ◀ ▶', ['LR'], 98, [0.55, 0.63, 0.73, 0.85, 1], { d: [16, 16, 8, 8, 8] }],
    ['Treasure in a pit', 'A second double: ▲ ▼', ['UD'], 100, [0.6, 0.69, 0.8, 0.92, 1.08], { d: [16, 16, 8, 8, 8] }],
    ['Up in the air', 'Doubles with ▲ in them', ['UR', 'UL'], 102, [0.65, 0.75, 0.87, 1, 1.16], { d: [16, 16, 8, 8, 8] }],
    ['Down in the sand', 'Doubles with ▼ in them', ['DR', 'DL'], 104, [0.7, 0.81, 0.94, 1.08, 1.24], { d: [16, 16, 8, 8, 8] }],
    [
      'After a double',
      'Your feet have to move on',
      [],
      106,
      [0.78, 0.9, 1.04, 1.2, 1.36],
      { d: [16, 8, 8, 8, 4], a: [6, 1.1, 0.3, -0.6, -1.2] },
    ],
    [
      'Quick pairs',
      'Now and then an arrow between two beats',
      ['8'],
      100,
      [0.8, 0.92, 1.06, 1.22, 1.4],
      { m1: [0.09, 0.125, 0.17, 0.22, 0.28], d: [0, 0, 16, 16, 16] },
    ],
    [
      'A steady walk',
      'Every beat, and faster music',
      [],
      122,
      [1.05, 1.22, 1.4, 1.6, 1.85],
      { d: [0, 16, 16, 16, 8], m1: [0, 0, 0.03, 0.06, 0.08] },
    ],
    [
      'Turn sideways',
      'One foot on ▲ or ▼, your body turns',
      [],
      116,
      [1.1, 1.26, 1.45, 1.66, 1.9],
      { f: 1, t: [-0.2, -0.3, -0.38, -0.45, -0.55], m1: [0, 0, 0.06, 0.1, 0.15], d: [0, 0, 16, 16, 8] },
    ],
    [
      'More quick pairs',
      'Longer rows of quick arrows',
      [],
      110,
      [1.25, 1.45, 1.66, 1.9, 2.2],
      { m1: [0.2, 0.28, 0.36, 0.46, 0.6], d: [0, 16, 16, 16, 8] },
    ],
    [
      'Off the beat',
      'Between the beats, with nothing on the beat',
      [],
      108,
      [1.2, 1.4, 1.62, 1.86, 2.1],
      { m1: [0.18, 0.28, 0.4, 0.5, 0.62], off: 1, d: [0, 0, 16, 16, 16] },
    ],
    [
      'Quick and double',
      'Quick arrows and doubles together',
      [],
      118,
      [1.5, 1.72, 1.98, 2.28, 2.6],
      { m1: [0.2, 0.28, 0.38, 0.48, 0.6], d: [16, 8, 8, 4, 4], f: [0, 1, 1, 1, 1] },
    ],
    [
      'Four in a beat',
      'Very quick ones, in slow songs',
      [],
      90,
      [1.5, 1.75, 2, 2.3, 2.65],
      { m1: [0.35, 0.42, 0.5, 0.55, 0.6], m2: [0.09, 0.14, 0.22, 0.33, 0.46], d: [0, 16, 16, 16, 8] },
    ],
    [
      'Crossed legs',
      '◀ ▼ ▶ with left, right, left',
      [],
      122,
      [1.6, 1.85, 2.12, 2.45, 2.8],
      { f: 1, cr: [0.05, 0.08, 0.12, 0.16, 0.21], m1: [0.15, 0.22, 0.3, 0.4, 0.52], d: [0, 16, 16, 16, 8] },
    ],
    [
      'Everything',
      'All of it, step by step',
      [],
      132,
      [2, 2.35, 2.75, 3.25, 3.9],
      {
        m1: [0.25, 0.34, 0.44, 0.56, 0.7],
        m2: [0, 0.09, 0.12, 0.17, 0.26],
        d: [8, 8, 8, 4, 4],
        f: 1,
        cr: [0.04, 0.05, 0.06, 0.08, 0.1],
      },
    ],
  ];
  const PKEY = ['UR', 'DL', 'UL', 'DR', 'LR', 'UD'],
    SKEY = { U: 0, D: 1, R: 2, L: 3 },
    MOVN = {
      U: 'holes ▲',
      D: 'digging ▼',
      R: 'balloons ▶',
      L: 'bees ◀',
      DR: 'a balloon on the ground ▼ ▶',
      UR: 'a balloon up high ▲ ▶',
      UD: 'treasure in a pit ▲ ▼',
      LR: 'a balloon and a bee ◀ ▶',
      DL: 'a bee in the sand ▼ ◀',
      UL: 'a hornet from the top ▲ ◀',
      8: 'quick pairs',
    };
  const TIERS = 5,
    PASS = 2,
    GOODP = 85; // steps in a chapter, the step (from 0) that opens the next chapter, and what a good score is
  const CAREER = (() => {
    const o = [],
      use = Array(24).fill(0),
      last = Array(24).fill(-99),
      tunes = ribbon.lv,
      one = [],
      two = [],
      sw = { swing: 0.3, lofi: 0.28, reggae: 0.22, funk: 0.14, brk: 0.1 };
    CHAP.forEach(([name, what, nw, bpm, rate, x], ch) => {
      for (let t = 0; t < TIERS; t++) {
        const i = o.length,
          at = (v, n = 0) => (Array.isArray(v) ? (v[t] ?? n) : (v ?? n)),
          nu = (nw[t] || '').split(' ').filter(Boolean),
          want = bpm * (1 + 0.02 * (t - 1));
        for (const m of nu) {
          if (m.length === 2) two.push(m);
          else if (m !== '8') one.push(m);
        }
        const fresh = nw
          .slice(0, t + 1)
          .join(' ')
          .split(' ')
          .filter((m) => m && m !== '8');
        // the tune: close to the tempo that is wanted, not heard lately, and all of them about equally often. Quick notes want an even beat
        let lv = 0,
          best = 1e9;
        tunes.forEach((l, k) => {
          const d = abs(Math.log(l[4] / want)),
            c =
              d * 9 +
              max(0, d - 0.14) * 60 +
              use[k] * 0.45 +
              max(0, 9 - (i - last[k])) * 1.2 +
              (x.m2 ? (sw[l[1]] || 0) * 20 : 0) +
              (i === 0 && k ? 9 : 0);
          if (c < best) {
            best = c;
            lv = k;
          }
        });
        use[lv]++;
        last[lv] = i;
        const tempo = clamp(want / tunes[lv][4], 0.84, 1.14),
          b = tunes[lv][4] * tempo,
          m1 = at(x.m1),
          m2 = at(x.m2),
          half = x.half && (rate[t] * 60) / b <= 0.5 ? 1 : 0,
          m0 = clamp((rate[t] * 60) / b - m1 - m2, x.off ? 0.2 : 0.12, 1);
        // doubles: at first only the new kind, then the new kind more often than the others, then all of them mixed
        const P = (k) => PR[PKEY.indexOf(k)],
          fd = fresh.filter((m) => m.length === 2),
          bag = !two.length
            ? []
            : t === 0 && fd.length
              ? fd.map(P)
              : t === 1 && fd.length
                ? [...fd, ...fd, ...two.filter((m) => !fd.includes(m)).slice(-2)].map(P)
                : two.map(P);
        const D3 = { U, D, L, R },
          rec = {
            mix: [m0, m1, m2],
            half,
            off: x.off && t > 1 ? 1 : 0,
            d: two.length ? at(x.d) : 0,
            pg: clamp(0.75 - 0.02 * ch - 0.03 * t, 0.3, 0.75),
            f: at(x.f),
            K: { ...(x.a ? { a: at(x.a) } : {}), ...(x.t ? { t: at(x.t), r: 0.4 } : {}) },
            cr: at(x.cr),
            rep: x.rep ? at(x.rep) : 0,
            name,
            id: 'c' + i,
          };
        o.push({
          i,
          ch,
          t,
          name,
          what,
          lv,
          tempo,
          nw: nu,
          learn: nw
            .slice(0, t + 1)
            .join(' ')
            .split(' ')
            .filter(Boolean),
          one: one.map((m) => D3[m]),
          two: two.map(P),
          bag,
          fresh: fresh.filter((m) => m.length === 1).map((m) => D3[m]),
          push: [0.4, 0.2, 0, 0, 0][t],
          rec,
          df: ch < 4 ? 0 : ch < 12 ? 1 : ch < 17 ? 2 : 3,
          hurt: 0.034 + 0.0022 * ch + 0.003 * t,
          safe: t === 0,
        });
      }
    });
    return o;
  })();
  /* what is done. Step i counts as known when it was finished, or skipped by doing well in a later one */
  const car = (() => {
    const c = { done: [], pct: [], skip: [], seen: {}, ...load('career2', {}) },
      old = load('career', null);
    if (!c.moved) {
      c.moved = 1;
      const n = old ? old.done.filter(Boolean).length : 0,
        k = [0, 0, 0, 2, 3, 4, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 12, 13, 14, 14, 15, 15, 16, 16, 17][min(24, n)];
      for (let i = 0; i < k * TIERS; i++) if (i % TIERS <= PASS) c.skip[i] = 1;
      for (const x of CAREER.slice(0, k * TIERS)) for (const m of x.nw) c.seen[m] = 1;
      c.from = k;
    }
    return c;
  })(); // who was further in the old career keeps the chapters that belong to it
  const carSave = () => save('career2', car),
    carOk = (i) => !!(car.done[i] || car.skip[i]),
    chOpen = (c) => c === 0 || carOk((c - 1) * TIERS + PASS),
    carOpen = (i) => chOpen(Math.floor(i / TIERS)) && (i % TIERS === 0 || carOk(i - 1)),
    chDone = (c) => carOk(c * TIERS + PASS);
  /* the step to do next: first the way forward, and when all chapters are through, whatever is left */
  const carNext = () => {
    for (let c = 0; c < CHAP.length; c++)
      if (chOpen(c) && !chDone(c)) for (let t = 0; t <= PASS; t++) if (!carOk(c * TIERS + t)) return c * TIERS + t;
    for (let i = 0; i < CAREER.length; i++) if (!car.done[i]) return i;
    return -1;
  };
  const carN = () => {
      let n = 0;
      for (let c = 0; c < CHAP.length; c++) n += chDone(c) ? 1 : 0;
      return n;
    },
    partOf = (i) => [...PARTS].reverse().find((p) => CAREER[i].ch >= p[0])[1],
    stars = (n) => (n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '');
  const carNm = (i) => `${CAREER[i].ch + 1}. ${CAREER[i].name}, ${DIFN[CAREER[i].t].toLowerCase()}`,
    pace = (v) => (v < 0.95 ? `one press in ${(1 / v).toFixed(1)} seconds` : `${v.toFixed(1)} presses a second`);
  /* the lessons at the start of a song: only what you have not learned yet */
  const carLessons = (g, c) =>
    c.learn
      .filter((m) => !car.seen[m] && (m.length === 1 || opt.dbl))
      .map((m) =>
        m === '8'
          ? ['Quick pairs: also press between two beats', 'ee']
          : m.length === 1
            ? g.les[0][SKEY[m]]
            : g.les[2][PKEY.indexOf(m)],
      );
  function carLearned(r) {
    for (const m of r.cs.learn) car.seen[m] = 1;
    carSave();
    if (r.cs.one.length === 4) taught.rib0 = taught.rib1 = 1;
    if (r.cs.two.length === 6) taught.rib2 = taught.rib3 = 1;
    save('taught', taught);
  }
  /* a song is over. The third step done with a good score as a test makes the first two known as well */
  let carTest = -1;
  function carDone(r, pct) {
    const i = r.car,
      c = r.cs;
    if (carTest === i && pct < GOODP && !carOpen(i)) {
      car.pct[i] = max(car.pct[i] || 0, Math.floor(pct));
      carSave();
      return;
    }
    if (carTest === i) for (let k = i - 1; k >= c.ch * TIERS; k--) if (!car.done[k]) car.skip[k] = 1;
    car.done[i] = max(car.done[i] || 0, pct >= 95 && r.rate >= 1 ? 3 : pct >= 80 ? 2 : 1);
    car.pct[i] = max(car.pct[i] || 0, Math.floor(pct));
    carSave();
  }
  /* ---------- the camera. The drawing stays exactly the same: it is only shown on sheets of paper that tilt in space ----------
   It turns around the dog, so the place where you step never moves. It changes slowly, on the phrases of the song, and it rests half of the time */
  const CAMN = ['Still', 'Gentle', 'Swinging'],
    CAMA = [0, 1, 2.35],
    cam = { ry: 0, rx: 0, rz: 0, z: 1, t: 0, p: -99, to: [0, 0, 0, 1], from: [0, 0, 0, 1] };
  //            turn, tip, roll (degrees at Gentle), closeness
  const SHOTS = [
    [12, 2, -0.8, 1.01],
    [11, -3, 1.2, 0.97],
    [4, 5.5, 0, 1.03],
    [-5, 2.5, 1.4, 1.02],
    [13, 4, 0, 0.98],
    [6, -4, -1.8, 1.05],
  ];
  /* how far away the walk is. A fast dog gets a wider view, so that there is always time to see what comes: about 1.6 seconds of road.
   Everything shrinks towards the feet of the dog, so the place where you press stays where it was */
  const far = { z: 1 };
  function farAway(r) {
    const fixed = (opt.zoom || 0) / 100,
      to = r.title || r.les ? 1 : fixed || clamp((X1 - DOGX - 70) / (1.6 * (r.s.px || 470)), 0.55, 1);
    far.z += (to - far.z) * 0.06;
    if (abs(to - far.z) < 0.002) far.z = to;
    return far.z;
  }
  /* the height, in the drawing, that shows up `m` below the top edge of the picture at place x, also when the page is tilted */
  const view = { top: 0, P: 2000, on: 0, c: [0, 0, 0, 1] };
  function onScreen(dx, dy) {
    const q = PI / 180,
      [ry, rx, rz, z] = view.c,
      a = dx * z,
      b = dy * z,
      x = a * cos(rz * q) - b * sin(rz * q),
      y = a * sin(rz * q) + b * cos(rz * q),
      z1 = -x * sin(ry * q);
    return ((y * cos(rx * q) - z1 * sin(rx * q)) * view.P) / (view.P - y * sin(rx * q) - z1 * cos(rx * q));
  } // the same sums as the browser does for the tilted page
  function skyY(x, m) {
    const want = view.top + m - 440;
    if (!view.on) return want + 440;
    const dx = x - DOGX - 60;
    let a = want,
      b = want - 60,
      fa = onScreen(dx, a),
      fb = onScreen(dx, b);
    for (let i = 0; i < 4 && abs(fb - fa) > 0.01; i++) {
      const c = b + ((want - fb) * (b - a)) / (fb - fa);
      a = b;
      fa = fb;
      b = c;
      fb = onScreen(dx, b);
    }
    return clamp(b + 440, 440 - 770 / far.z, 170);
  }
  /* ----- the scenery stands in the same space as the page: every mountain, cloud, tree and flower has its own distance behind the walk -----
   The drawing says where a thing is when the camera looks straight ahead, and D how far behind the walk it stands (in the units of the drawing).
   So a straight look shows the drawing as it was made, and every turn of the camera moves the far things differently from the near ones */
  const DEEP = { paper: -2100, sun: -1900, page: -70 },
    v3 = {};
  function look3() {
    wide3 = {};
    const q = PI / 180,
      [ry, rx, rz, z] = view.c;
    Object.assign(v3, {
      cy: cos(ry * q),
      sy: sin(ry * q),
      cx: cos(rx * q),
      sx: sin(rx * q),
      cz: cos(rz * q) * z,
      sz: sin(rz * q) * z,
      sd: sin(7 * q * Math.tanh(rx / 7)),
    });
  } // sd: far things do not sink or climb without end when the page tips a lot
  function point3(x, y, D) {
    if (!view.on) return [x, y];
    const P = view.P,
      m = (P - D) / P,
      a = (x - DOGX - 60) * m,
      b = (y - 440) * m,
      x1 = a * v3.cz - b * v3.sz,
      y1 = a * v3.sz + b * v3.cz,
      z1 = -x1 * v3.sy + D * v3.cy,
      k = P / max(P * 0.25, P - y1 * v3.sx - z1 * v3.cx);
    return [DOGX + 60 + (x1 * v3.cy + D * v3.sy) * k, 440 + (y1 * v3.cx + x1 * v3.sy * v3.sx - D * v3.cy * v3.sd) * k];
  }
  /* draws something that stands at (x, y) at distance D. The canvas is bent into the shape that this spot of space has on the screen */
  function stand(x, y, D, f) {
    if (!view.on) return f();
    const h = 24,
      o = point3(x, y, D);
    if (o[0] < X0 - 420 || o[0] > X1 + 420) return;
    const u = point3(x + h, y, D),
      v = point3(x, y - h, D),
      a = (u[0] - o[0]) / h,
      b = (u[1] - o[1]) / h,
      c = (o[0] - v[0]) / h,
      d = (o[1] - v[1]) / h;
    C.save();
    C.transform(a, b, c, d, o[0] - a * x - c * y, o[1] - b * x - d * y);
    f();
    C.restore();
  }
  /* how much further to both sides there is something to see at distance D */
  let wide3 = {};
  function spread(D) {
    if (!view.on) return 0;
    let e = wide3[D];
    if (e === undefined) {
      e = 60;
      while (e < 7000 && (point3(X1 + e, 440, D)[0] < X1 + 90 || point3(X0 - e, 440, D)[0] > X0 - 90)) e += 140;
      wide3[D] = e;
    }
    return e;
  }
  function rep3(D, off, w, f) {
    const a = X0,
      z = X1,
      e = spread(D);
    X0 -= e;
    X1 += e;
    rep(off, w, f);
    X0 = a;
    X1 = z;
  }
  const camOn = (r) => (opt.cam || opt.drift) && !opt.calm && r && !r.les && !helping(r);
  function camera3(r, b) {
    const dt = min(0.05, now() - cam.t);
    cam.t = now();
    const A = CAMA[opt.cam || 0],
      k = Math.floor((b - (r.main < NEVER ? r.main : 0)) / 16);
    if (k !== cam.p) {
      cam.p = k;
      const g = rng(r.seed * 31 + k * 7),
        i = Math.floor(g() * SHOTS.length),
        flat = r.demo ? false : k < 1 || (k % 2 === 0 && g() < 0.75);
      cam.from = [cam.ry, cam.rx, cam.rz, cam.z];
      cam.u = 0;
      const l = r.song?.lo,
        j = l && Math.floor(b - r.main),
        q = l ? clamp(0.55 + (0.5 * (l[j + 8] || 0)) / (l[l.length >> 1] || 1), 0.6, 1.15) : 1,
        s = SHOTS[i];
      cam.to = flat ? [0, 0, 0, 1] : [s[0] * A * q, s[1] * A * q, s[2] * A * q, 1 + (s[3] - 1) * A];
    }
    cam.u = min(1, (cam.u || 0) + dt / r.spb / 6);
    const e = cam.u * cam.u * (3 - 2 * cam.u),
      v = cam.from.map((a, i) => mix(a, cam.to[i], e)); // six beats to get there, never a cut
    const h = clamp(1 - (now() - (r.last2 || -9)) / 0.2),
      d = (b * PI) / 16;
    cam.ry = v[0];
    cam.rx = v[1];
    cam.rz = v[2];
    cam.z = v[3];
    // and a slow walk around him that never stops: about half a minute for a round. It fades in, and counts less when the page leans already
    cam.dr = (cam.dr || 0) + ((opt.drift ? 1 : 0) - (cam.dr || 0)) * min(1, dt * 0.8);
    cam.c = (cam.c || 0) + dt;
    const g2 = cam.dr * (1 - 0.45 * min(1, abs(v[0]) / 12)),
      c = cam.c * 2 * PI;
    return [
      v[0] + 1.1 * A * sin(d) + 8 * g2 * sin(c / 27),
      v[1] + 0.7 * A * sin(d * 1.7) + 2.6 * g2 * sin(c / 19 + 1),
      v[2] + 0.35 * A * sin(d * 0.8) + 0.6 * g2 * sin(c / 33),
      v[3] + 0.006 * A * h * h,
    ];
  }
  const sheet = { on: 0, q: 1, b: $('wb'), f: $('wf'), box: $('cam'), w: $('world') };
  sheet.cb = sheet.b.getContext('2d');
  sheet.cf = sheet.f.getContext('2d');
  const front = () => {
    if (sheet.on) {
      C = sheet.cf;
      [X0, X1, Y0, Y1] = sheet.F;
      C.globalAlpha = 1;
      C.setLineDash([]);
      C.lineCap = C.lineJoin = 'round';
    }
  }; // called when the scenery is done and the walk begins

  /* how sharp the picture is. When frames keep coming late, the lines get a bit softer, but only if that really helps: a phone that saves its battery
   shows 30 pictures a second whatever we do, and then it stays sharp. As soon as there is time again, it becomes sharp again */
  const SH = { v: [], t: 0, good: 0, wait: 0, was: 0, up: 0, back: 20, no: 60 };
  function sharp() {
    const t = now(),
      d = t - SH.t;
    SH.t = t;
    if (d > 0.2 || busyK) {
      SH.v = [];
      return;
    }
    SH.v.push(d);
    if (SH.v.length < 75) return;
    const m = SH.v.sort((a, b) => a - b)[45];
    SH.v = [];
    if (SH.was) {
      const w = SH.was;
      SH.was = 0;
      if (m > w * 0.88) {
        sheet.q = SH.q0;
        SH.wait = t + SH.no;
        SH.no = min(900, SH.no * 3);
        return;
      }
    } // softer lines did not help
    if (SH.up) {
      SH.up = 0;
      if (m > 0.023) {
        sheet.q = SH.q0;
        SH.wait = t + SH.back;
        SH.back = min(240, SH.back * 2);
        return;
      }
    }
    if (m > 0.023) {
      SH.good = 0;
      if (sheet.q > 0.6 && t > SH.wait) {
        SH.was = m;
        SH.q0 = sheet.q;
        sheet.q = max(0.58, sheet.q - 0.24);
      }
    } else if (sheet.q < 1 && ++SH.good > 3 && t > SH.wait) {
      SH.good = 0;
      SH.up = 1;
      SH.q0 = sheet.q;
      sheet.q = min(1, sheet.q + 0.24);
    }
  }
  /* ---------- the title screen: the dog sings his own little song, and the letters hop to it ----------
   There are five openings, each with a song of its own and its own way for the letters to arrive. Chance decides which one comes.
   Every song has 32 bars that go round: he sings / he goes for a walk / he hums / he sings again with everybody */
  const CH = {
    F: [53, 57, 60, 41],
    Dm: [53, 57, 62, 38],
    Bb: [53, 58, 62, 46],
    C: [52, 55, 60, 36],
    Am: [52, 57, 60, 45],
    Gm: [55, 58, 62, 43],
    G: [55, 59, 62, 43],
    A: [52, 57, 61, 45],
  };
  const OPEN = [
    {
      name: 'The pen',
      bpm: 128,
      k: 0,
      A: 'F F Dm Dm Bb C F C',
      B: 'Bb Am Gm C Bb Am Gm C',
      Q: 'F Dm Bb C F Dm Bb C',
      band: 'bounce',
      top: 'marim',
      arrive: 'pen',
      meet: 'R U D L R U D LR UD',
      at: [0, 3, 4, 8, 11, 12, 16, 19, 20, 24],
      tune: [
        [69, 69, 72, 69, 69, 67, 65, 67, 69, 72, 77],
        [65, 65, 69, 65, 65, 64, 62, 64, 65, 69, 74],
        [70, 70, 74, 74, 74, 72, 67, 69, 72, 74, 79],
        [72, 72, 77, 77, 76, 72, 69, 70, 72, 79, 72],
      ],
    },
    {
      name: 'The bees',
      bpm: 148,
      k: 0,
      A: 'Dm Dm Gm Gm C C F A',
      B: 'Bb F Gm A Bb F C A',
      Q: 'Dm Bb C A Dm Bb C A',
      band: 'ska',
      top: 'clar',
      arrive: 'bees',
      meet: 'L L UL R L DL U LR L',
      at: [0, 2, 4, 8, 10, 12, 16, 18, 20, 22, 24],
      tune: [
        [62, 65, 69, 69, 67, 65, 62, 65, 69, 67, 69, 74],
        [67, 70, 74, 74, 72, 70, 67, 70, 74, 72, 70, 74],
        [72, 72, 76, 76, 74, 72, 67, 72, 76, 74, 72, 79],
        [77, 76, 74, 72, 70, 69, 69, 73, 76, 74, 76, 81],
      ],
    },
    {
      name: 'The balloons',
      bpm: 98,
      k: 2,
      A: 'F Am Bb C F Dm Gm C',
      B: 'Dm Am Bb C Dm Am Gm C',
      Q: 'Bb C Am Dm Bb C F C',
      band: 'soft',
      top: 'bell',
      arrive: 'balloons',
      meet: 'R R UR R D DR R LR R',
      at: [0, 4, 8, 12, 16, 20, 24],
      tune: [
        [72, 69, 72, 77, 76, 72, 76, 81],
        [74, 70, 74, 77, 76, 72, 72, 76],
        [72, 77, 76, 72, 74, 69, 69, 74],
        [70, 74, 72, 70, 67, 70, 72, 76],
      ],
    },
    {
      name: 'The dig',
      bpm: 108,
      k: 0,
      A: 'Dm Dm G G Bb C Dm A',
      B: 'Gm Dm Gm A Bb C Bb A',
      Q: 'Dm G Dm G Bb C Bb A',
      band: 'funk',
      top: 'brass',
      arrive: 'dig',
      meet: 'D D UD R D DL D UD D',
      at: [0, 3, 6, 8, 11, 14, 16, 19, 22, 24],
      tune: [
        [62, 62, 65, 67, 65, 62, 69, 67, 65, 69, 74],
        [67, 67, 71, 74, 71, 67, 71, 69, 67, 71, 74],
        [70, 70, 74, 77, 74, 70, 72, 74, 76, 76, 79],
        [74, 72, 69, 67, 65, 62, 64, 69, 73, 76, 81],
      ],
    },
    {
      name: 'The parade',
      bpm: 116,
      k: -2,
      A: 'F C F C Bb F Gm C',
      B: 'Dm Am Bb F Gm Dm Gm C',
      Q: 'F Bb F C F Bb C C',
      band: 'march',
      top: 'flute',
      arrive: 'parade',
      meet: 'U U R U D U L UD U',
      at: [0, 4, 6, 8, 12, 16, 20, 22, 24],
      tune: [
        [72, 72, 69, 72, 77, 76, 74, 72, 72, 76],
        [77, 77, 76, 74, 72, 76, 74, 72, 72, 79],
        [74, 74, 70, 74, 77, 77, 76, 74, 72, 77],
        [74, 70, 72, 74, 70, 72, 74, 76, 72, 76],
      ],
    },
  ];
  function openSong(o) {
    if (o.ev) return o;
    const ev = (o.ev = Array.from({ length: 512 }, () => [])),
      vox = (o.vox = []),
      u = (o.spb = 60 / o.bpm) / 4,
      K = o.k,
      add = (s, ...a) => ev[s % 512].push(a),
      ch = (t) => t.split(' ').map((n) => CH[n].map((v) => v + K)),
      bars = [...ch(o.A), ...ch(o.B), ...ch(o.Q), ...ch(o.A)],
      SY = 'iuo',
      n = o.at.length,
      soft = o.band === 'soft';
    // the sung part: four phrases of two bars. The last note of each one is a howl
    const sing = (bar, p) =>
      o.at.forEach((s, i) => {
        const at = bar * 16 + s,
          how = i === n - 1,
          len = how ? 7.4 : ((o.at[i + 1] || 24) - s) * 0.88,
          m = p[i] + K,
          la = i >= 6 || soft;
        vox.push({ b: at / 4, d: len / 4, g: how ? 4 : la ? 3 : i % 3, how });
        add(at, 'sing', m - 12, len * u, how ? ['w', p[i + 1] + K - 12] : [la ? 'a' : SY[i % 3], 0, la ? 2 : i % 3]);
        if (bar >= 24 || soft) add(at, 'lead', how ? p[i + 1] + K : m, len, 'bell', 0.45);
      });
    o.tune.forEach((p, i) => {
      sing(i * 2, p);
      sing(24 + i * 2, p);
    });
    // the walk: an instrument answers the feet. Then he hums, half as busy
    for (let b = 8; b < 16; b++) {
      const c = bars[b],
        m = [c[2], c[1] + 12, c[2] + 12, c[1] + 12, c[0] + 12];
      (o.band === 'funk' ? [0, 3, 6, 11, 14] : soft ? [0, 4, 8, 12] : [0, 3, 6, 10, 12]).forEach((s, i) =>
        add(b * 16 + s, 'lead', m[i] + 12 - (o.top === 'brass' ? 12 : 0), soft ? 3.6 : 2, o.top, o.top === 'marim' ? 1 : 0.8),
      );
    }
    for (let b = 16; b < 24; b++) {
      const c = bars[b];
      [c[2], c[1], c[0], b % 2 ? c[2] : c[1]].forEach((v, j) => {
        const at = b * 16 + j * 4;
        add(at, 'sing', v, 3.7 * u, ['m', 0, 2]);
        vox.push({ b: at / 4, d: 0.8, g: 3, hum: 1 });
      });
    }
    bars.forEach((c4, b) => {
      const c = c4.slice(0, 3),
        z = b * 16,
        s = b >> 3,
        q = s === 2,
        full = s === 3,
        r = c4[3],
        n = r > 42 + K ? r - 12 : r,
        B = o.band,
        bass = (i, v, l) => add(z + i, 'bass', v, l, B === 'funk' ? 'slap' : soft ? 'sub' : 'gtr'),
        fifth = n + 7 < 43 + K ? n + 19 : n + 7,
        cho = (L, k, l, v) => L.forEach((i) => add(z + i, 'chord', c, l, k, v));
      if (B === 'bounce') {
        bass(0, n + 12, 3);
        bass(8, fifth, 3);
        if (!q) bass(14, n + 12, 1.6);
        cho(q ? [4, 12] : [2, 6, 10, 14], 'piano', 1.6, q ? 0.7 : 0.95);
        if (!q || b % 8 > 3) {
          add(z, 'kick', q ? 0.55 : 0.9);
          add(z + 8, 'kick', q ? 0.5 : 0.85);
          if (!q) add(z + 11, 'kick', 0.45);
        }
      }
      if (B === 'ska') {
        [0, 4, 8, 12].forEach((i, k) => bass(i, k % 2 ? fifth : n + 12, 2.6));
        cho(q ? [4, 12] : [2, 6, 10, 14], 'organ', 1.2, q ? 0.8 : 1.3);
        if (!q) [0, 8].forEach((i) => add(z + i, 'kick', 0.85));
        if (full) cho([2, 10], 'clav', 1, 0.6);
      }
      if (soft) {
        bass(0, n + 12, 7);
        bass(8, fifth, 7);
        cho([0, 8], 'ep', 7, 0.8);
        if (!q) [4, 6, 12, 14].forEach((i, k) => add(z + i, 'arp', c[k % 3] + 12, 'saw', 0.45));
        if (full) add(z, 'kick', 0.5);
      }
      if (B === 'funk') {
        [
          [0, n + 12],
          [3, n + 12],
          [6, n + 24],
          [10, n + 12],
          [14, fifth],
        ].forEach(([i, v], k) => (!q || k < 2) && bass(i, v, 1.7));
        cho(q ? [4] : [2, 7, 10], 'clav', 1, 1);
        if (!q) [0, 6, 11].forEach((i, k) => add(z + i, 'kick', k ? 0.6 : 0.9));
      }
      if (B === 'march') {
        [0, 8].forEach((i, k) => bass(i, k ? fifth : n + 12, 3));
        cho(q ? [4, 12] : [4, 6, 12, 14], 'piano', 1.4, 0.8);
        [0, 8].forEach((i) => add(z + i, 'kick', q ? 0.45 : 0.8));
        if (!q) [2, 3, 4, 6, 10, 11, 12, 14, 15].forEach((i) => add(z + i, 'snare', i % 4 ? 0.16 : 0.4));
      }
      if (q || soft) {
        add(z + 4, 'rim', 0.9);
        add(z + 12, 'rim', 0.9);
      } else if (B !== 'march') {
        add(z + 4, full ? 'clap' : 'snare', 0.6);
        add(z + 12, full ? 'clap' : 'snare', 0.65);
      }
      for (let i = 0; i < 16; i += soft ? 4 : 2) add(z + i, 'shk', i % 4 ? 1 : 0.5);
      if (full && !soft) {
        for (let i = 2; i < 16; i += 4) add(z + i, 'ohat', 0.5);
        if (B !== 'funk') for (let i = 0; i < 16; i += 2) add(z + i, 'arp', c[(i / 2) % 3] + 24, 'saw', 0.7);
      }
      if (b % 8 === 7 && !soft) [8, 10, 12, 13, 14, 15].forEach((i, k) => add(z + i, 'tom', 210 - k * 17, 0.55));
      if (b % 8 === 0 && b) add(z, 'crash', soft ? 0.3 : 0.6);
    });
    vox.sort((a, b) => a.b - b.b);
    return o;
  }
  let OP = null;
  /* a new opening: never the same one twice in a row, also not after the page was closed */
  function pickOpening() {
    const n = opt.opn || 0;
    let i = n - 1;
    if (!n) {
      const last = load('lastopen', {}).i;
      do i = Math.floor(Math.random() * OPEN.length);
      while (i === last);
      save('lastopen', { i });
    }
    return (OP = openSong(OPEN[i]));
  }
  /* the title song is for the main menu and the settings. Who is choosing something to play hears songs, or nothing */
  const choosing = () => nav.length > 1 && ['Choose the music', 'Career', 'Practice'].includes(nav[1].t);
  const titleMusic = () => !choosing() && ac && ac.state === 'running' && opt.song !== 0;
  function titleRun(live) {
    const same = run?.title && OP && (!opt.opn || OPEN[opt.opn - 1] === OP);
    if (!same) pickOpening();
    const r = fullSpeed(() => newRun(GAMES[cur], 1, 1, live ? 'prev' : 'demo'));
    r.title = 1;
    r.main = 8;
    r.spb = OP.spb;
    r.end = 8 + 128 * 60;
    r.mus = {
      id: 'open ' + OP.name,
      ev: OP.ev,
      pr: [],
      bk: {
        set: { soft: 'soft', ska: 'live', march: 'live' }[OP.band] || 'big',
        duck: 0.16,
        sweep: 0,
        room: OP.band === 'soft' ? 2 : 1.4,
        v: OP.v || 0.54,
        tail: 1.8,
      },
      root: 53 + OP.k,
      pent: PENT.maj,
      sw: 0.3,
    };
    r.notes = [];
    r.cues = [];
    r.ci = 0;
    r.heat = 0;
    r.s.px = runPx() || 470;
    // what he meets on his walk, always in the same places of the song
    const KEY = { U, D, L, R },
      W = OP.meet.split(' ').map((d, i) => [[34, 38, 42, 46, 50, 52, 54, 58, 62][i], [...d].map((c) => KEY[c])]);
    W.push([127, [U]]);
    for (let k = 0; k < 60; k++)
      W.forEach(([b, d], i) => r.n(8 + k * 128 + b, d[0], { c: (i + k) % 5, ...(d[1] !== undefined ? { pair: d } : {}) }));
    if (live) {
      bus(0.8);
      coff = null;
      frozen = ac.currentTime;
      r.t0 = ac.currentTime + 0.15 - 8 * r.spb;
      r.step = 32;
      r.from0 = 8;
    } else r.t0 = now() - 8 * r.spb;
    r.born = same ? run.born : now();
    r.fresh = !same;
    return r;
  }
  const LET = {
    S: [
      [54, 14],
      [30, 0],
      [6, 16],
      [12, 38],
      [46, 50],
      [54, 72],
      [30, 90],
      [4, 76],
    ],
    C: [
      [56, 18],
      [34, 0],
      [8, 18],
      [2, 46],
      [10, 76],
      [34, 90],
      [57, 74],
    ],
    R: [
      [6, 90],
      [6, 2],
      [40, 4],
      [54, 24],
      [40, 44],
      [8, 48],
      [56, 90],
    ],
    I: [
      [8, 0],
      [8, 90],
    ],
    B: [
      [6, 48],
      [40, 45],
      [50, 22],
      [36, 2],
      [6, 2],
      [6, 90],
      [44, 88],
      [58, 68],
      [40, 46],
    ],
    L: [
      [6, 0],
      [6, 90],
      [48, 86],
    ],
    E: [
      [50, 2],
      [6, 4],
      [6, 46],
      [42, 44],
      [6, 46],
      [6, 90],
      [52, 86],
    ],
    D: [
      [6, 90],
      [6, 2],
      [36, 6],
      [56, 30],
      [54, 62],
      [34, 86],
      [6, 90],
    ],
    O: [
      [30, 0],
      [6, 20],
      [2, 52],
      [16, 84],
      [40, 88],
      [58, 60],
      [54, 22],
      [30, 0],
    ],
    G: [
      [56, 16],
      [32, 0],
      [8, 18],
      [2, 50],
      [14, 82],
      [40, 88],
      [56, 70],
      [56, 50],
      [34, 50],
    ],
  };
  const WORD = (() => {
    let x = 0;
    const a = [];
    [...'SCRIBBLE DOG'].forEach((c, i) => {
      if (c === ' ') {
        x += 36;
        return;
      }
      const p = LET[c],
        w = max(...p.map((q) => q[0])) + 2;
      let l = 0;
      p.forEach((q, j) => {
        if (j) l += Math.hypot(q[0] - p[j - 1][0], q[1] - p[j - 1][1]);
      });
      a.push({ p, w, l, x: x + w / 2, g: i < 5 ? 0 : i < 8 ? 1 : 2 });
      x += w + 33;
    });
    a.forEach((q) => (q.x -= (x - 33) / 2));
    return a;
  })();
  /* called before the drawing: which part of the song is it, and is his mouth open? */
  function titleTick(r, b) {
    const s = r.s,
      m = (((b - 8) % 128) + 128) % 128,
      sec = b < 8 ? 0 : m >> 5,
      at = top1();
    r.m = m;
    r.vox = b < 8 || choosing() ? [] : OP.vox.filter((v) => m >= v.b - 0.02 && m < v.b + v.d + 1.6);
    const n = r.vox.filter((v) => m < v.b + v.d).pop();
    if (!s.pz) s.px = runPx() || 470;
    s.h = 8;
    s.dance = choosing() ? 0 : sec === 1 ? 1 : n?.how ? 2 : 1;
    s.sing = n && !n.hum ? now() + 0.05 : 0;
    if (r.kind === 'demo' && titleMusic() && mode === 'levels') preview();
  }
  /* how a letter gets to its place, by opening. Gives the distance to that place, and what it brings along */
  const HURRY = [3, 8, 0, 5, 10, 1, 6, 2, 9, 4, 7];
  function arrive(r, i, w, t, m, b) {
    const a = OP.arrive,
      art = r.s.art,
      X = 640 + w.x,
      g = 470,
      none = { x: 0, y: 0, r: 0 };
    if (!art) return a === 'pen' ? none : null;
    if (a === 'pen') return none;
    if (a === 'bees') {
      // a bee carries it in, puts it down and flies off
      const u = (t - 0.1 - i * 0.21) / 1.05;
      if (u <= 0) return null;
      const e = 1 - (1 - clamp(u)) ** 3,
        x = (1 - e) * (X1 - X + 140),
        y = (1 - e) * -120 + Math.sin(u * 9 + i) * 16 * (1 - e),
        q = u - 1;
      return {
        x,
        y,
        r: 0.22 * (1 - e) * Math.sin(u * 11),
        over: (px, py) => {
          if (q < 1.3)
            at(
              px + (q > 0 ? q * q * 260 * (i % 2 ? 1 : -1) : 0),
              py - 62 - (q > 0 ? q * q * 420 : 0) + 4 * Math.sin(now() * 13 + i),
              () => {
                if (q <= 0) {
                  C.lineWidth = 3;
                  C.strokeStyle = PEN;
                  C.beginPath();
                  C.moveTo(-8, 14);
                  C.lineTo(-10, 34);
                  C.moveTo(8, 14);
                  C.lineTo(10, 34);
                  C.stroke();
                }
                art.bee(0.95);
              },
            );
        },
      };
    }
    if (a === 'balloons') {
      // it floats up on a balloon of its own. Near the end of the song they pop, one after the other
      const G = (r.s.gone ||= {}),
        u = clamp((t - 0.15 - i * 0.13) / 2.3),
        e = 1 - (1 - u) ** 3;
      if (u <= 0) return null;
      const fl = G[i] ? 0 : 1,
        y = (1 - e) * (Y1 - 60) + fl * 9 * Math.sin((b * PI) / 2 + i * 0.8),
        z = 24;
      if (b >= 8 && m >= 96 + i && m < 120 && !G[i]) {
        G[i] = now();
        art.emit({
          n: 14,
          x: X,
          y: 62,
          c: [CRAY[(i + 2) % 5]],
          vx: (r.s.px || 470) * 0.9,
          sx: 330,
          vy: -120,
          sy: 300,
          z: 7,
          d: 0,
          sp: 0.02,
        });
        if (r.kind === 'prev' && ac && B) {
          const T = ac.currentTime;
          hiss(T, 0.05, 0.16, 2600, 'highpass', B.all);
          tone(700, T, 0.06, 0.08, 'square', 220, B.all);
        }
      }
      const d = G[i] ? now() - G[i] : 0,
        drop = d && d < 0.5 ? 26 * Math.sin((d / 0.5) * PI) : 0;
      return {
        x: fl * 6 * Math.sin((b * PI) / 4 + i),
        y: y + drop,
        r: fl * 0.05 * Math.sin((b * PI) / 2 + i),
        over: (px, py) => {
          if (!G[i]) at(px, py - 88, () => art.balloon(CRAY[(i + 2) % 5], z, 30), 0.08 * Math.sin((b * PI) / 2 + i));
        },
      };
    }
    if (a === 'dig') {
      // it shoots out of the ground, turning over and over
      const G = (r.s.gone ||= {}),
        k = HURRY[i],
        u = (t - 0.35 - k * 0.19) / 0.62;
      if (u <= 0) return null;
      if (!G[i]) {
        G[i] = 1;
        art.emit({
          n: 15,
          x: X,
          y: g - 8,
          c: ['#b98252', '#9c6b40', '#8a6038'],
          vx: (r.s.px || 470) * 0.9,
          sx: 210,
          vy: -380,
          sy: 200,
          z: 6,
          d: 0,
          sp: 0.12,
          ro: 1,
        });
      }
      const v = clamp(u),
        e = 1 - (1 - v) ** 2,
        o = u > 1 ? Math.exp(-(u - 1) * 4) * Math.sin((u - 1) * 11) * 26 : 0;
      return { x: 0, y: (1 - e) * 330 - 60 * Math.sin(v * PI) + o, r: (1 - e) * (i % 2 ? 6.28 : -6.28) };
    }
    // the parade: they march in on little legs and jump up when it is their turn
    const hx = Math.max(X, 520),
      far = X1 + 80 - hx,
      walk = far / 620,
      q = t - 0.1 - i * 0.27,
      ph = now() * 13 + i;
    if (q <= 0) return null;
    const jp = clamp((q - walk) / 0.5),
      on = q < walk,
      x = on ? hx + far * (1 - q / walk) - X : (hx - X) * (1 - jp),
      y = on ? g - 228 - 7 * abs(Math.sin(ph)) : (g - 228) * (1 - jp) - 150 * Math.sin(jp * PI) * (jp < 1 ? 1 : 0);
    return {
      x,
      y,
      r: on ? 0.07 * Math.sin(ph) : 0,
      legs: () => {
        const sw = on ? Math.sin(ph) * 13 : jp < 1 ? 16 : 9 * Math.sin(b * PI + i * PI),
          k = w.w / 2;
        C.lineCap = 'round';
        C.lineWidth = 7;
        C.strokeStyle = PEN;
        for (const d of [-1, 1]) {
          const fx = k + d * 9 + sw * d,
            fy = (on ? 31 : 27) - (on ? 0 : 3 * d * Math.sin(b * PI));
          C.beginPath();
          C.moveTo(k + d * 9, 92);
          C.lineTo(fx, 92 + fy);
          C.lineTo(fx + 9, 92 + fy);
          C.stroke();
        }
      },
    };
  }
  function titleWords(r, b) {
    const dt = min(0.05, now() - (r.s.lt || now()));
    r.s.lt = now();
    const s = r.s,
      m = r.m,
      A = opt.calm ? 0.35 : 1,
      t = now() - r.born,
      T0 = Math.floor(now() * 2.5),
      Tu = ease2(now() * 2.5 - T0),
      J = (i, k) => (mix(rough(i, T0), rough(i, T0 + 1), Tu) - 0.5) * k * 2,
      al = 1;
    if (al > 0.02)
      WORD.forEach((w, i) => {
        const born = OP.arrive === 'pen' || opt.calm ? clamp((t - 0.12 - i * 0.1) / 0.45) : 1;
        if (born <= 0) return;
        const v0 = opt.calm ? { x: 0, y: 0, r: 0 } : arrive(r, i, w, t, m, b);
        if (!v0) return;
        let hop = 0,
          tilt = 0,
          big = 0;
        for (const v of r.vox) {
          const e = (m - v.b) * OP.spb;
          if (v.how) {
            const q = clamp(e * 2) * clamp((v.b + v.d + 0.6 - m) * 2);
            hop += q * (16 + 15 * sin(b * PI - i * 0.55));
            tilt -= 0.12 * q;
            big += 0.1 * q;
            continue;
          }
          const mine =
            v.g === w.g || (v.g === 3 && !v.hum && i % 3 === Math.round(v.b * 4) % 3) || (v.hum && i % 4 === Math.floor(v.b) % 4);
          if (!mine) continue;
          const q = (e - (v.g < 3 ? 0.02 * (i % 5) : 0)) / 0.34;
          if (q > 0 && q < 1) hop += (v.hum ? 16 : 40) * 4 * q * (1 - q);
          if (q > 0 && q < 0.8) big += 0.07 * sin((q * PI) / 0.8);
        }
        // the dance itself is one smooth wave; the hops of the song go on top, on a soft spring, so that nothing can snap
        const be = 0.5 + 0.5 * cos(b * PI * 2),
          wk = b >= 8 && m >= 32 && m < 64 ? 1 : 0;
        hop += 7 * be;
        tilt += 0.035 * sin((b * PI) / 2 + i * 0.7);
        const L = ((s.let ||= [])[i] ||= { h: hop, r: tilt, z: big, k: wk }),
          go = 1 - Math.exp(-dt * 30);
        L.h += (hop - L.h) * go;
        L.r += (tilt - L.r) * go;
        L.z += (big - L.z) * go;
        L.k += (wk - L.k) * (1 - Math.exp(-dt * 3));
        const y = 150 - (L.h + L.k * 9 * sin(b * PI + i * PI)) * A + J(i, 0.6),
          sq = 1 + L.z * A,
          g = (1 - be) * 0.025 * A;
        tilt = L.r;
        C.save();
        C.globalAlpha = al;
        C.translate(640 + w.x + v0.x, y + 45 + v0.y);
        C.rotate(tilt * A + v0.r);
        C.scale(sq * (1 + g), sq * (1 - g));
        C.translate(-w.w / 2, -90);
        if (v0.legs) v0.legs();
        C.beginPath();
        w.p.forEach(([x, z], j) => {
          const e = i * 31 + x * 3 + z * 7,
            q = x + J(e, 1.2),
            n = z + J(e + 500, 1.2);
          j ? C.lineTo(q, n) : C.moveTo(q, n);
        });
        C.lineCap = C.lineJoin = 'round';
        if (born < 1) C.setLineDash([w.l * born * 1.02, 999]);
        C.lineWidth = 27;
        C.strokeStyle = PEN;
        C.stroke();
        C.lineWidth = 16;
        C.strokeStyle = CRAY[i % 5];
        C.stroke();
        C.restore();
        v0.over?.(640 + w.x + v0.x, y + v0.y, L.r);
      });
    // little notes come out of his mouth
    const P = s.P;
    if (P)
      for (const v of r.vox) {
        const e = m - v.b,
          u = e / (v.d + 1.5);
        if (u < 0 || u > 1) continue;
        const k = v.how ? 3 : 1;
        for (let i = 0; i < k; i++) {
          const q = u * 1.25 - i * 0.14;
          if (q < 0 || q > 1) continue;
          const x = DOGX + P.hx + 78 + q * 120 + 14 * sin(q * 9 + v.b),
            y = 467 + P.hy - 14 - q * 105 - i * 8;
          C.save();
          C.globalAlpha = clamp((1 - q) * 2.5);
          C.translate(x, y);
          C.rotate(0.2 * sin(q * 8));
          C.lineCap = 'round';
          C.lineWidth = 4;
          C.strokeStyle = PEN;
          C.beginPath();
          C.moveTo(6, 0);
          C.lineTo(8, -26);
          C.lineTo(20, -20);
          C.stroke();
          C.beginPath();
          C.ellipse(0, 1, 7.5, 5.5, -0.3, 0, 7);
          C.fillStyle = CRAY[Math.floor(v.b * 2 + i) % 5];
          C.fill();
          C.lineWidth = 3;
          C.stroke();
          C.restore();
        }
      }
  }
  function titleHud(r) {
    if (titleMusic() || opt.song === 0 || !top1()?.home) return;
    const s = 'Press any arrow for the music';
    C.font = '600 27px Outfit,sans-serif';
    const w = C.measureText(s).width + 52,
      y = Y1 - 84;
    rr(636 - w / 2, y - 4, w + 8, 66, 19, PEN);
    rr(640 - w / 2, y, w, 58, 16, '#fff');
    txt(s, 640, y + 30, 27, PEN, 'center', 'Outfit,sans-serif', 600);
  }
  /* the next song joins on where the picture ends: what is already on the way still comes, at the same place, and after that the new song begins */
  function extend(r, o) {
    const bo = beat(o),
      bn = beat(r),
      E = o.s.edge,
      g0 = ground(o, bo),
      p0 = o.s.px || 470,
      p1 = r.s.px || 470;
    r.s.pz = { b: bn, p0, p1, k: 1.1 };
    r.s.px = p0;
    const at3 = (d) => {
      let x = d / (p0 * r.spb);
      if (d > 0)
        for (let i = 0; i < 8; i++) {
          const t = x * r.spb,
            e = Math.exp(-1.1 * t);
          x -= (p1 * t + ((p0 - p1) * (1 - e)) / 1.1 - d) / ((p1 + (p0 - p1) * e) * r.spb);
        }
      return bn + x;
    }; // at which beat of the new song is he there?
    const on = [];
    for (const x of o.notes) {
      const d = ground(o, x.b) - g0;
      if (d > -900 && d < E) on.push({ ...x, live: 0, b: at3(d), sd: x.sd ?? x.b });
    }
    on.sort((a, z) => a.b - z.b);
    const from = max(on.length ? on[on.length - 1].b + 0.45 / r.spb : 0, at3(E));
    r.notes = [...on, ...r.notes.filter((x) => x.b >= from)];
  }
  /* in the menus one walk goes on for ever: a new song takes over the dog, the scenery and the colours where they are */
  function carry(r) {
    const o = run;
    if (o && o.g === r.g && o !== r) {
      if (o.s.edge && !o.dead) extend(r, o);
      if (r.fresh) {
        r.s.pt = o.s.pt;
        delete o.s.let;
        delete o.s.gone;
      }
      const a = o.s,
        s = r.s;
      for (const k of ['pt', 'gone', 'let', 'lt', 'wv', 'trip', 'dm', 'P', 'howl', 'lq', 'od', 'lph', 'edge'])
        if (a[k] !== undefined) s[k] = a[k];
      const bo = beat(o),
        bn = beat(r);
      r.sb = bo + (o.sb || 0) - bn;
      s.fx = a.fx;
      if (a.act && !o.dead) s.act = { ...a.act, b: bn - ((bo - a.act.b) * o.spb) / r.spb, du: (a.act.du * o.spb) / r.spb };
    }
    return r;
  }
  /* the music stops, the walk does not */
  function hush(r) {
    if (r.kind === 'prev') {
      const t = clock() - lat() - r.t0;
      r.kind = 'demo';
      r.t0 = now() - t;
    }
    r.title = 0;
    r.s.dance = r.s.sing = 0;
    return r;
  }
  const TRACK = /\.(mod|xm|it|s3m|mptm|stm|mtm|669|med|okt|ult|far|amf|dbm|umx|mo3)$/i,
    MIDI = /\.(mid|midi|kar)$/i;
  /* ---------- where songs come from. Sources that stream need the downloaded file: a claude.ai page may not contact other sites ---------- */
  const NET = !!window.NET,
    LOCAL = window.SONGFILES || [],
    GH = (n, p) =>
      'https://raw.githubusercontent.com/zuujis-cc0/opengameart-music' +
      (n ? '-' + n : '') +
      '/HEAD/' +
      p.split('/').map(encodeURIComponent).join('/'),
    OGA = (p) => 'https://opengameart.org/content/' + p.split('/')[0],
    PD = 'public domain (CC0)',
    AU = 'https://api.audius.co/v1',
    APP = 'app_name=ScribbleDog';
  const DISK = location.protocol === 'file:'; // opened with a double click: then a browser lets no page read the files next to it, until you open the folder yourself
  const near = {};
  for (const f of LOCAL) near[f.id] = f; // songs.js lists the files that sit beside the game
  const beside = (d, id) => {
    const f = near[id];
    return f
      ? DISK && !/\.js$/.test(f.file)
        ? { ...d, folder: f.file.split('/').pop() }
        : { ...d, url: f.file, far: 0, js: /\.js$/.test(f.file) }
      : d;
  };
  const INC =
    SOLO || NET || LOCAL.length
      ? SONGS.map((s) =>
          beside(
            {
              key: 's-' + s.id,
              t: s.t,
              a: s.a,
              id: s.id,
              url: NET ? GH(s.n, s.p) : 'songs/' + s.id + '.mp3',
              far: NET,
              lic: PD,
              page: OGA(s.p),
            },
            s.id,
          ),
        )
      : [];
  const TUNES = MODS.map((m) =>
    beside(
      {
        key: 'm-' + m.f,
        t: m.t,
        a: m.a,
        mod: 1,
        id: m.f,
        url: NET ? GH(m.n, m.p) : 'tunes/' + m.f,
        far: NET,
        lic: PD,
        page: OGA(m.p),
      },
      m.f,
    ),
  );
  const NOTES = MIDIS.map((m) =>
    beside(
      { key: 'n-' + m.f, t: m.t, a: m.a, id: m.f, url: NET ? GH(m.n, m.p) : 'midi/' + m.f, far: NET, lic: PD, page: OGA(m.p) },
      m.f,
    ),
  );
  const known = new Set([...SONGS.map((s) => s.id), ...MODS.map((m) => m.f), ...MIDIS.map((m) => m.f)]),
    EXTRA = LOCAL.filter((f) => !known.has(f.id)).map((f) => ({
      key: 'x-' + f.id,
      t: f.t || f.id,
      a: f.a || 'songs folder',
      id: f.id,
      url: f.file,
      folder: DISK ? f.file.split('/').pop() : undefined,
      js: /\.js$/.test(f.file),
      mod: TRACK.test(f.file.replace(/\.js$/, '')),
      lic: f.lic || 'from your songs folder',
    }));
  const FREE = NET
    ? LIB.map(([n, p, t, a, b, c]) => ({ key: 'l-' + n + p, t, a, b, c, url: GH(n, p), far: 1, lic: PD, page: OGA(p) }))
    : [];
  const arch = (id, t, a) => ({
    key: 'a-' + id,
    t,
    a: a || 'The Mod Archive',
    mod: 1,
    far: 1,
    url: 'https://api.modarchive.org/downloads.php?moduleid=' + id,
    lic: 'from The Mod Archive',
    link: 'https://modarchive.org/module.php?' + id,
  });
  const ARCH = CLASSICS.map((c) => arch(...c)),
    mine = [];
  const surprise = () => {
    const id = 33000 + Math.floor(Math.random() * 179000),
      d = arch(id, 'Mystery tune', 'Number ' + id);
    d.rnd = 6;
    return d;
  };
  const GENRES = [
    'Electronic',
    'House',
    'Techno',
    'Trance',
    'Drum & Bass',
    'Dubstep',
    'Disco',
    'Funk',
    'Hip-Hop/Rap',
    'Pop',
    'Rock',
    'Metal',
    'Jazz',
    'Lo-Fi',
  ];
  /* one page of Audius songs: what is trending in a style, or a search */
  async function audius(q, g, off) {
    const N = 20,
      r = await fetch(
        q
          ? `${AU}/tracks/search?${APP}&query=${encodeURIComponent(q)}&limit=${N}&offset=${off}`
          : `${AU}/tracks/trending?${APP}&time=month${g ? '&genre=' + encodeURIComponent(g) : ''}&limit=${N}&offset=${off}`,
      );
    if (!r.ok) throw 0;
    const d = (await r.json()).data || [];
    return {
      end: !d.length,
      next: off + N,
      L: d
        .filter(
          (t) =>
            t.is_streamable !== false &&
            !t.is_stream_gated &&
            t.access?.stream !== false &&
            t.duration >= 60 &&
            t.duration <= 420,
        )
        .map((t) => ({
          key: 'u-' + t.id,
          t: String(t.title).slice(0, 60),
          a: String(t.user?.name || '').slice(0, 40),
          b: t.bpm,
          url: `${AU}/tracks/${encodeURIComponent(t.id)}/stream?${APP}`,
          far: 1,
          lic: 'streamed from Audius',
          link: /^\/[^/]/.test(t.permalink || '') ? 'https://audius.co' + t.permalink : '',
        })),
    };
  }
  /* a file wrapped in a small script loads even when the game is opened by double click, where browsers refuse to read neighbours */
  const boxed = {};
  window.SONG = (id, b64) => {
    boxed[id] = b64;
  };
  const viaScript = (d) =>
    new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = d.url;
      s.onload = () => {
        s.remove();
        const t = boxed[d.id];
        delete boxed[d.id];
        if (!t) return no(4);
        const z = atob(t),
          b = new Uint8Array(z.length);
        for (let i = 0; i < z.length; i++) b[i] = z.charCodeAt(i);
        ok(b.buffer);
      };
      s.onerror = () => no(4);
      document.head.append(s);
    });
  /* ---------- hear a song as soon as there is any sound of it ----------
   Picking a song is about the music, not about steps. So the sound starts with the first piece that arrives: a part of the download, or the first seconds
   that the tracker or MIDI player has made. Finding the beat and making steps goes on behind it, and then the dog joins in without a break in the music */
  let ear = null; // {key, t0: when second 0 of the song was or would have been, g: volume, src: what plays now}
  const mayHear = (k) =>
    mode === 'levels' &&
    ac &&
    ac.state === 'running' &&
    playWhen !== k &&
    curD()?.key === k &&
    !(run?.kind === 'prev' && run.song?.sid === k);
  function earNew(key, from = 0) {
    bus(0.75, 0.16);
    const g = ac.createGain();
    g.gain.value = 0.85;
    g.connect(B.all);
    if (run?.demo) {
      hush(run);
      run.mh = 0.22;
      run.dmg = 0;
    }
    return (ear = { key, g, t0: ac.currentTime + 0.05 - from, src: null });
  }
  /* one piece of a song that is being made, at its own second */
  function hearPart(key, l, r, at, sr) {
    if (ear?.key !== key) {
      if (at > 0 || !mayHear(key)) return;
      earNew(key);
    }
    const b = ac.createBuffer(2, l.length, sr),
      s = ac.createBufferSource(),
      w = ear.t0 + at,
      n = ac.currentTime;
    b.copyToChannel(l, 0);
    b.copyToChannel(r, 1);
    if (n > w + b.duration - 0.05) return;
    s.buffer = b;
    s.connect(ear.g);
    s.start(max(w, n), max(0, n - w));
    toast('');
  }
  /* a whole song, or everything of it that has come in. It takes over from what plays now, at the same place */
  function hearAll(key, buf, part) {
    if (ear?.key !== key) {
      if (!mayHear(key)) return;
      earNew(key, part ? 0 : min(16, buf.duration / 4));
    }
    const o = ear.g,
      g = ac.createGain(),
      n = ac.currentTime + 0.03,
      p = n - ear.t0;
    if (p > buf.duration - 0.1) return;
    const s = ac.createBufferSource();
    s.buffer = buf;
    s.connect(g);
    g.connect(B.all);
    g.gain.setValueAtTime(ear.used ? 0 : 0.85, n);
    if (ear.used) {
      g.gain.linearRampToValueAtTime(0.85, n + 0.06);
      o.gain.setValueAtTime(0.85, n);
      o.gain.linearRampToValueAtTime(0, n + 0.06);
      ear.src?.stop(n + 0.1);
    }
    s.start(max(n, ear.t0), max(0, p));
    ear.g = g;
    ear.src = s;
    ear.used = 1;
    toast('');
  }
  /* what you heard before, also a random song, so that you can find it again */
  const RECENT = load('recent', []).filter((d) => d && d.key && d.t);
  function heard(d) {
    const i = RECENT.findIndex((x) => x.key === d.key);
    if (i === 0) return;
    if (i > 0) RECENT.splice(i, 1);
    RECENT.unshift(d);
    if (RECENT.length > 40) RECENT.pop();
    save(
      'recent',
      RECENT.filter((x) => !x.file || x.folder).map(({ key, t, a, url, far, mod, id, lic, link, b, c, folder, js }) => ({
        key,
        t,
        a,
        url,
        far,
        mod,
        id,
        lic,
        link,
        b,
        c,
        folder,
        js,
      })),
    );
  }
  const ALLS = () => [...INC, ...NOTES, ...TUNES, ...EXTRA, ...FREE, ...ARCH, ...mine],
    recentL = () => {
      const m = new Map(ALLS().map((d) => [d.key, d]));
      return RECENT.map((d) => m.get(d.key) || d).filter((d) => (NET || !d.far) && (!opt.vid || vidOk(d)));
    };
  const whereIs = (d) =>
    ({
      s: 'Default songs, Recorded songs',
      n: 'Default songs, MIDI songs',
      m: 'Default songs, Tracker songs',
      x: 'Your music, Songs folder',
      l: 'Free library' + (d.ok ? ', Checked songs' : '') + (d.c ? ', ' + d.c : ''),
      a: 'The Mod Archive' + (ARCH.some((x) => x.key === d.key) ? ", Members' favourites" : ', a surprise'),
      o: ['Your music', ...(d.dir || [])].join(', '),
    })[d.key.split('-')[0][0]] || '';
  /* ---------- the song lab: look inside a song ----------
   The sound, the beats, everything the game heard, which of it became a step, and why the rest did not.
   It asks the same code that makes the steps in the game (LAB collects what that code decides), so it always shows the truth */
  const WHY = {
    on: ['Became a step', '#27408b'],
    fine: ['Too fine for this difficulty', '#a9b4cf'],
    close: ['Too close to a stronger note', '#ff8a1f'],
    full: ['Enough notes around here already', '#8a63d2'],
    peak: ['Busiest second is full', '#e0355a'],
    quick: ['Too many quick notes', '#1f9fd0'],
    few: ['Enough quick ones already', '#1f9fd0'],
    plan: ['Not needed in this step of the career', '#a9b4cf'],
    quiet: ['The song is nearly silent here', '#cfc6b4'],
  };
  const MARKS = ['Note missing', 'Wrong note', 'Beat is off'],
    LARW = ['◀', '▼', '▲', '▶'],
    labMarks = load('marks', {});
  const LABCSS = `#lab{position:fixed;inset:0;z-index:8;background:var(--bg);display:flex;flex-direction:column;font-size:15px}#lab .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 14px}#lab h2{font-size:32px;margin-right:6px}
#lab button,#lab select{min-height:38px;padding:6px 12px;font:600 15px Outfit,system-ui,sans-serif;color:var(--ink);background:var(--btn);border:0;border-radius:10px}#lab select{max-width:290px}#lab button[aria-pressed=true],#lab .go{background:var(--acc);color:var(--on)}#lab label{display:flex;gap:6px;align-items:center}#lab input[type=range]{width:110px;accent-color:var(--ink)}#lab input[type=checkbox]{width:18px;height:18px;accent-color:var(--ink)}
#lab .cv{flex:1;min-height:180px;position:relative;border-block:2px solid var(--ink);cursor:grab}#lab .map{flex:0 0 46px;position:relative;cursor:pointer}#lab .leg{padding:6px 14px 0;gap:4px 16px;font-size:14px}#lab .leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
#lab .inf{min-height:46px;padding:4px 14px;color:var(--dim)}#lab .inf b{color:var(--ink)}#lab .mk{padding-top:0;max-height:92px;overflow:auto}#lab .mk span{background:var(--btn);border-radius:8px;display:inline-flex;align-items:center}#lab .mk span button{min-height:32px;padding:4px 9px;background:none;font-weight:400}#lab textarea{position:absolute;inset:12%;width:76%;height:70%;z-index:3;font:14px/1.45 ui-monospace,monospace;padding:14px;border:3px solid var(--ink);border-radius:12px;background:var(--bg);color:var(--ink)}#lab #toast{position:absolute;top:64px}
@media(max-width:760px){#lab h2{font-size:24px}#lab .bar{padding:5px 8px;gap:5px}#lab .leg{font-size:12px}}`;
  let lab = null;
  /* a built-in tune, all of it in one piece, so that you can jump around in it */
  async function recordTune(r) {
    const k = band(r.mus, r.spb);
    await k.full;
    const sr = k.sr,
      o = Math.round(0.05 * sr),
      n = k.parts.reduce((s, p) => s + p.a.length, 0),
      b = ac.createBuffer(2, n + o, sr);
    for (const p of k.parts) for (const c of [0, 1]) b.copyToChannel(p.a.getChannelData(c), c, o + Math.round(p.at * sr));
    return b;
  }
  function openLab(d, i) {
    const was = nav.length ? top1() : null;
    audio();
    eng.stop();
    job++;
    if (ac) bus(1);
    run = null;
    mode = 'lab';
    clearTimeout(later);
    clearTimeout(pvT);
    if (!$('labcss')) {
      const s = document.createElement('style');
      s.id = 'labcss';
      s.textContent = LABCSS;
      document.head.append(s);
    }
    const el = document.createElement('div');
    el.id = 'lab';
    el.innerHTML = `<div class="bar"><h2>Song lab</h2><select aria-label="Song"></select><button data-a="file">Load a song</button><span class="bar" style="padding:0" data-df>${DN.map((n, i) => `<button data-d="${i}">${n}</button>`).join('')}</span><span class="bar" style="padding:0" data-own hidden>${[
      ['q', OWNQ],
      ['a', [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6].map((v) => [v, v + ' a second'])],
      ['d', OWND.map((x) => 'Doubles: ' + x.toLowerCase())],
      ['f', FTN.map((x) => x + ' footing')],
    ]
      .map(
        ([k, L]) =>
          `<select data-o="${k}" aria-label="My own steps">${L.map((v, i) => (Array.isArray(v) ? `<option value="${v[0]}">${v[1]}</option>` : `<option value="${i}">${v}</option>`)).join('')}</select>`,
      )
      .join('')}</span><button data-a="close" style="margin-left:auto">Close</button></div>
<div class="bar" style="padding-top:0"><button class="go" data-a="play">▶ Play</button><button data-a="start">To the start</button><select data-r aria-label="Playing speed"><option value="1">100% speed</option><option value=".75">75%</option><option value=".5">50%</option></select><label>Zoom <input type="range" min="0" max="100" value="45" data-z></label><label><input type="checkbox" data-k="beat">Click on beats</label><label><input type="checkbox" data-k="note" checked>Pop on steps</label><label><input type="checkbox" data-k="fol" checked>Follow</label></div>
<div class="map"><canvas></canvas></div><div class="cv"><canvas></canvas></div><div class="bar leg"></div><div class="inf"></div><div class="bar mk"></div>`;
    document.body.append(el);
    el.append($('toast'));
    const q = (s) => el.querySelector(s);
    lab = {
      el,
      was,
      q,
      z: 120,
      x: -1,
      pos: 0,
      on: 0,
      rate: 1,
      df: opt.diff,
      beat: 0,
      note: 1,
      fol: 1,
      taps: [],
      sel: null,
      cv: q('.cv canvas'),
      map: q('.map canvas'),
      box: q('.cv'),
    };
    const o = (v, t) => `<option value="${v}">${esc(t)}</option>`,
      sel = q('select');
    lab.fill = () => {
      const own = [...mine, ...EXTRA];
      sel.innerHTML =
        (own.length ? `<optgroup label="Your music">${own.map((d) => o('s:' + d.key, d.t)).join('')}</optgroup>` : '') +
        (lab.d && ![...own, ...INC, ...NOTES, ...TUNES].some((x) => x.key === lab.d.key)
          ? `<optgroup label="Chosen in the game">${o('s:' + lab.d.key, lab.d.t)}</optgroup>`
          : '') +
        `<optgroup label="Career">${CAREER.map((c, i) => o('c:' + i, carNm(i))).join('')}</optgroup><optgroup label="Built-in tunes">${ribbon.lv.map((l, i) => o('t:' + i, l[0])).join('')}</optgroup>` +
        [
          ['Recorded songs', INC],
          ['MIDI songs', NOTES],
          ['Tracker songs', TUNES],
        ]
          .map(([n, L]) => (L.length ? `<optgroup label="${n}">${L.map((d) => o('s:' + d.key, d.t)).join('')}</optgroup>` : ''))
          .join('');
      sel.value = lab.v || '';
    };
    sel.onchange = () => {
      const v = sel.value,
        k = v.slice(2);
      sel.blur();
      labStop();
      v[0] === 's'
        ? labSong([...mine, ...EXTRA, ...INC, ...NOTES, ...TUNES, ...(lab.d ? [lab.d] : [])].find((d) => d.key === k))
        : labTune(+k, v[0] === 'c');
    };
    q('[data-r]').onchange = (e) => {
      const on = lab.on;
      labStop();
      lab.rate = +e.target.value;
      e.target.blur();
      if (on) labPlay();
    };
    q('[data-z]').oninput = (e) => {
      const c = lab.on && lab.fol ? lab.pos : lab.x + lab.w / 2 / lab.z;
      lab.z = 20 * 40 ** (e.target.value / 100);
      lab.x = c - lab.w / 2 / lab.z;
    };
    el.querySelectorAll('[data-k]').forEach(
      (c) =>
        (c.onchange = () => {
          lab[c.dataset.k] = c.checked;
          c.blur();
        }),
    );
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      b.blur();
      const a = b.dataset;
      if (a.d) return ((lab.df = +a.d), labChart());
      if (a.m !== undefined) return labMark(+a.m);
      if (a.g !== undefined) {
        const m = labList()[a.g];
        lab.pos = m.t;
        labStop();
        lab.pos = m.t;
        lab.x = m.t - lab.w / 2 / lab.z;
        return;
      }
      if (a.x !== undefined) {
        labList().splice(a.x, 1);
        save('marks', labMarks);
        return labInfo();
      }
      ({
        file: () => $('file').click(),
        close: closeLab,
        play: () => (lab.on ? labStop() : labPlay()),
        start: () => {
          const on = lab.on;
          labStop();
          lab.pos = 0;
          lab.x = -1;
          if (on) labPlay();
        },
        copy: labCopy,
        taps: () => {
          lab.taps = [];
          labInfo();
        },
      })[a.a]?.();
    });
    el.querySelectorAll('[data-o]').forEach(
      (s) =>
        (s.onchange = () => {
          setOwn(ownKey(lab.trk, lab.lv), { [s.dataset.o]: +s.value });
          s.blur();
          labChart();
        }),
    );
    // drag to scroll, wheel too, press to pick something or to move the playing line
    let dn = null;
    const X = (e) => {
      const r = lab.box.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    lab.box.onpointerdown = (e) => {
      lab.box.setPointerCapture(e.pointerId);
      dn = [e.clientX, lab.x, 0];
    };
    lab.box.onpointermove = (e) => {
      if (!dn) {
        const c = labAt(...X(e));
        if (c !== lab.hov) {
          lab.hov = c;
          labInfo();
        }
        return;
      }
      const d = e.clientX - dn[0];
      if (abs(d) > 5) dn[2] = 1;
      if (dn[2]) {
        lab.x = dn[1] - d / lab.z;
        if (lab.on) lab.hold = now() + 2;
      }
    };
    lab.box.onpointerup = (e) => {
      const m = dn?.[2];
      dn = null;
      if (m) return;
      const [x, y] = X(e),
        c = labAt(x, y);
      if (c) {
        lab.sel = c;
        return labInfo();
      }
      lab.sel = null;
      const on = lab.on;
      labStop();
      lab.pos = clamp(lab.x + x / lab.z, 0, lab.len || 0);
      if (on) labPlay();
      labInfo();
    };
    lab.box.onpointerleave = () => {
      lab.hov = null;
    };
    lab.box.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        if (e.ctrlKey) {
          const x = X(e)[0],
            t = lab.x + x / lab.z;
          lab.z = clamp(lab.z * Math.exp(-e.deltaY * 0.004), 20, 800);
          q('[data-z]').value = (100 * Math.log(lab.z / 20)) / Math.log(40);
          lab.x = t - x / lab.z;
        } else {
          lab.x += (abs(e.deltaX) > abs(e.deltaY) ? e.deltaX : e.deltaY) / lab.z;
          if (lab.on) lab.hold = now() + 2;
        }
      },
      { passive: false },
    );
    const mp = q('.map');
    let md = 0;
    const jump = (e) => {
      const r = mp.getBoundingClientRect(),
        t = clamp((e.clientX - r.left) / r.width) * (lab.len || 0),
        on = lab.on;
      labStop();
      lab.pos = t;
      lab.x = t - lab.w / 2 / lab.z;
      if (on) labPlay();
    };
    mp.onpointerdown = (e) => {
      mp.setPointerCapture(e.pointerId);
      md = 1;
      jump(e);
    };
    mp.onpointermove = (e) => {
      if (md) jump(e);
    };
    mp.onpointerup = () => (md = 0);
    if (d) labSong(d);
    else if (i !== undefined) labTune(i);
    else labTune(0, 1);
    labDraw();
  }
  function closeLab() {
    labStop();
    $('stage').append($('toast'));
    toast('');
    lab.el.remove();
    lab = null;
    job++;
    offStage();
    mode = 'levels';
    draw();
  }
  function labKey(e) {
    const c = e.code;
    if (e.target.tagName === 'TEXTAREA') {
      if (c === 'Escape') e.target.remove();
      return true;
    }
    if (e.target.tagName === 'SELECT' && c !== 'Escape') return true;
    if (c === 'Space') {
      e.preventDefault();
      if (!e.repeat) lab.on ? labStop() : labPlay();
      return true;
    }
    if (c === 'Escape') {
      closeLab();
      return true;
    }
    if (!lab.on && (c === 'ArrowLeft' || c === 'ArrowRight')) {
      e.preventDefault();
      lab.x += ((c === 'ArrowLeft' ? -1 : 1) * 90) / lab.z;
      return true;
    }
    if (/^Digit[123]$/.test(c)) {
      labMark(+c[5] - 1);
      return true;
    }
    return false;
  }
  /* the arrows, also those of the mat: while the song plays, every press is written down next to the steps */
  function labTap(a) {
    if (DIR[a] === undefined) return;
    if (lab.on) {
      lab.taps.push({ t: labNow() - (opt.off / 1000) * lab.rate, d: DIR[a] });
      labInfo();
    }
  }
  async function labSong(d) {
    if (!d) return;
    const me = lab;
    labStop();
    lab.d = d;
    lab.v = 's:' + d.key;
    lab.name = d.t + ' by ' + d.a;
    lab.data = null;
    lab.fill();
    const t = await loadSong(d);
    if (lab !== me || lab.d !== d) return;
    if (!t) {
      labInfo('This song could not be loaded.');
      return;
    }
    lab.trk = t;
    lab.car = undefined;
    lab.pos = 0;
    lab.x = -1;
    lab.taps = [];
    labSound(t.buf);
    labChart();
  }
  async function labTune(i, car) {
    const me = lab;
    labStop();
    job++;
    abortF?.abort();
    busyK = null;
    lab.v = (car ? 'c:' : 't:') + i;
    lab.trk = null;
    lab.car = car ? i : undefined;
    lab.lv = car ? CAREER[i].lv : i;
    lab.name = (car ? 'Career ' + carNm(i) + ': ' : '') + ribbon.lv[lab.lv][0];
    lab.pos = 0;
    lab.x = -1;
    lab.taps = [];
    lab.buf = null;
    lab.fill();
    await labChart();
  }
  /* the outline of the sound, and its attacks: where the high part suddenly gets louder */
  function labSound(b) {
    lab.buf = b;
    lab.q('[data-a=play]').textContent = '▶ Play';
    lab.len = b.duration;
    const x = b.getChannelData(0),
      y = b.numberOfChannels > 1 ? b.getChannelData(1) : x,
      H = 256,
      n = Math.floor(x.length / H),
      pk = new Float32Array(n),
      at = new Float32Array(n);
    let hp = 0,
      lv = 0,
      mx = 0.01,
      ma = 1e-6;
    const fps = b.sampleRate / H,
      L = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let m = 0,
        e = 0;
      for (let j = i * H, z = j + H; j < z; j++) {
        const v = (x[j] + y[j]) / 2,
          a = v < 0 ? -v : v;
        if (a > m) m = a;
        const h = v - hp;
        hp = v;
        e += h * h;
      }
      pk[i] = m;
      if (m > mx) mx = m;
      L[i] = Math.log(1 + (3e3 * e) / H);
    }
    for (let i = 3; i < n; i++) {
      const v = Math.max(0, (L[i] + L[i - 1] - L[i - 2] - L[i - 3]) / 2);
      at[i] = v;
      if (v > ma) ma = v;
    }
    lab.snd = { pk, at, fps, mx, ma };
    void lv;
  }
  async function labChart() {
    const me = lab,
      el4 = [...lab.el.querySelectorAll('[data-o]')];
    if (!ac) audio();
    const song = lab.trk,
      car = lab.car,
      df = car === undefined ? lab.df : CAREER[car].df;
    lab.sel = lab.hov = null;
    LAB = { c: [] };
    let r, log;
    try {
      r = fullSpeed(() => newRun(ribbon, song ? songLv(ribbon) : lab.lv, df, 'stat', song || undefined, car));
      log = LAB;
    } finally {
      LAB = null;
    }
    lab.q('[data-df]').hidden = car !== undefined;
    lab.q('[data-own]').hidden = !(r.own && !r.cs);
    if (r.own && !r.cs)
      el4.forEach((s) => {
        const v = r.own[s.dataset.o];
        if (![...s.options].some((x) => +x.value === v)) s.add(new Option(v + ' a second', v));
        s.value = v;
      });
    lab.el.querySelectorAll('[data-d]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.d === df));
    const z = tOf(r, r.main),
      o = song ? song.bt[0] : 0.05,
      T = (b) => tOf(r, b) - z + o,
      n = song ? song.bt.length : 128,
      bar = song ? song.bar : 0,
      beats = [];
    for (let i = 0; i < n; i++)
      beats.push({ t: song ? song.bt[i] : o + i * r.spb, k: (((i - bar) % 4) + 4) % 4, n: Math.floor((i - bar) / 4) + 1 });
    labStop();
    const st = r.notes.filter((n) => n.live && !n.no).map((n) => ({ t: T(n.b), b: n.b, d: n.pair || [n.dir] })),
      ft = st.length ? footing(st.map((s) => ({ t: s.t, dir: s.d[0], pair: s.d.length > 1 ? s.d : 0 }))) : null;
    ft && st.forEach((s, i) => (s.f = ft.feet[i]));
    const by = new Map(st.map((s) => [s.b.toFixed(3), s])),
      c = log.c.map((n) => ({ ...n, t: T(n.b), by: n.by && T(n.by.b), st: by.get(n.b.toFixed(3)) })).sort((a, b) => a.t - b.t),
      ps = st.flatMap((s) => s.d.map(() => s.t)),
      em = Math.max(0.5, ...c.map((x) => x.e || 0));
    lab.r = r;
    lab.data = {
      beats,
      st,
      c,
      ps,
      em,
      ft,
      X: log.X,
      bpm: 60 / r.spb,
      lvl: levelOf(
        st.map((s) => s.t),
        beats[beats.length - 1].t - beats[0].t,
        st.filter((s) => s.d.length > 1).length,
        ft ? ft.n.cross : 0,
      ),
      hits: song?.hits,
      cnt: c.reduce((a, x) => ((a[x.why] = (a[x.why] || 0) + 1), a), {}),
    };
    lab.df0 = df;
    // the sound of a built-in tune comes a few seconds later than its notes
    if (song) {
      lab.bk = null;
      return labInfo();
    }
    const k = [r.lv, r.spb].join();
    if (lab.bk === k && lab.buf) return labInfo();
    const old = lab.len;
    lab.buf = lab.snd = null;
    lab.len = 128 * r.spb + 1.5;
    if (lab.bk && old) lab.pos *= lab.len / old;
    lab.bk = k;
    labInfo();
    lab.q('[data-a=play]').textContent = 'Recording the tune…';
    const b = await recordTune(r);
    if (lab !== me || lab.trk || lab.bk !== k) return;
    labSound(b);
    lab.q('[data-a=play]').textContent = '▶ Play';
    if (lab.want) {
      lab.want = 0;
      labPlay();
    }
  }
  const labNow = () => (lab.on ? clamp(lab.p0 + (clock() - lat() - lab.t0) * lab.rate, 0, lab.len) : lab.pos);
  function labPlay() {
    if (lab.on) return;
    if (!lab.buf) {
      lab.want = 1;
      return;
    }
    audio();
    if (lab.pos >= lab.len - 0.05) lab.pos = 0;
    const s = ac.createBufferSource(),
      g = ac.createGain();
    g.gain.value = 0.85;
    s.buffer = lab.buf;
    s.playbackRate.value = lab.rate;
    s.connect(g);
    bus(1);
    g.connect(B.all);
    frozen = ac.currentTime;
    coff = null;
    lab.t0 = ac.currentTime + 0.08;
    lab.p0 = lab.pos;
    s.start(lab.t0, lab.pos);
    lab.src = s;
    lab.on = 1;
    lab.sk = lab.pos - 0.001;
    lab.hold = 0;
    s.onended = () => {
      if (lab?.src === s && lab.on) labStop();
    };
    lab.q('[data-a=play]').textContent = '❚❚ Pause';
  }
  function labStop() {
    if (lab) lab.want = 0;
    if (!lab?.on) return;
    lab.pos = labNow();
    lab.on = 0;
    try {
      lab.src.stop();
    } catch {}
    bus(1);
    lab.q('[data-a=play]').textContent = '▶ Play';
  }
  const labId = () => lab.v + '|' + lab.df0,
    labList = () => (labMarks[labId()] ||= []);
  function labMark(k) {
    if (!lab.data) return;
    const t = lab.sel ? lab.sel.t : labNow();
    const L = labList();
    L.push({ t: +t.toFixed(3), k });
    L.sort((a, b) => a.t - b.t);
    save('marks', labMarks);
    labInfo();
  }
  const tm = (t) => Math.floor(t / 60) + ':' + (t % 60).toFixed(2).padStart(5, '0');
  /* where in the music a moment is: the bar, the beat, and how far behind it */
  function labWhere(t) {
    const B = lab.data.beats;
    let i = B.findIndex((b) => b.t > t + 0.02) - 1;
    if (i === -2) i = B.length - 1;
    if (i < 0) return 'before the first beat';
    const l = (B[i + 1]?.t || B[i].t + 60 / lab.data.bpm) - B[i].t,
      u = (t - B[i].t) / l,
      s = Math.round(u * 4) / 4,
      off = (u - s) * l * 1000;
    return `bar ${B[i].n}, beat ${B[i].k + 1}${['', ' and a quarter', ' and a half', ' and three quarters', ' and a whole'][Math.round(s * 4)]}${abs(off) > 12 ? ` (${off > 0 ? '+' : ''}${off.toFixed(0)} ms)` : ''}`;
  }
  const labDf = () => (lab.car !== undefined ? 'career step ' + (lab.car + 1) : DN[lab.df0]);
  function labWhy(c) {
    if (c.st && c.why === 'on')
      return `<b>${c.st.d.map((d) => LARW[d]).join(' ')}</b>, ${c.st.d.length > 1 ? 'a double' : 'a step'}${c.st.f !== undefined ? ', ' + ['left foot', 'right foot', 'both feet'][min(2, c.st.f)] : ''}.`;
    const x = c;
    return (
      `<b>No step.</b> ${WHY[c.why]?.[0] || ''}` +
      (x.why === 'close'
        ? `: that one is ${abs(x.by - x.t).toFixed(2)} s away, the least is ${x.need.toFixed(2)} s.`
        : x.why === 'full'
          ? `: ${x.have} presses in these 4 seconds, room for ${x.max.toFixed(1)}.`
          : x.why === 'peak'
            ? `: it would be ${x.have} in one second, the most is ${x.max}.`
            : x.why === 'fine'
              ? `: it falls between the beats.`
              : '.')
    );
  }
  function labInfo(msg) {
    const D = lab.data,
      q = lab.q;
    if (msg || !D) {
      q('.inf').textContent = msg || 'Loading…';
      if (!D) q('.leg').innerHTML = q('.mk').innerHTML = '';
      return;
    }
    q('.leg').innerHTML = Object.entries(WHY)
      .filter(([k]) => D.cnt[k])
      .map(([k, [n, c]]) => `<span><i style="background:${c}"></i>${n}: ${D.cnt[k]}</span>`)
      .join('');
    const c = lab.sel || lab.hov,
      t = lab.trk,
      s = D.ps.length / max(1, D.beats[D.beats.length - 1].t - D.beats[0].t);
    q('.inf').innerHTML = c
      ? `${tm(c.t)}, ${labWhere(c.t)}. ${c.e !== undefined ? `Strength ${c.e.toFixed(2)}. ` : ''}${labWhy(c)}`
      : `<b>${esc(lab.name)}</b>, ${labDf()}: level ${D.lvl.toFixed(1)}, ${D.bpm.toFixed(1)} beats a minute, ${D.st.length} steps, ${s.toFixed(1)} presses a second${D.ft ? `, footing ${D.ft.lvl.toFixed(1)} of 10` : ''}. ${!t ? 'The page plays this tune itself, so the beats are exact.' : t.exact ? 'Beats read from the file.' : `Beats found by listening, ${t.conf > 0.8 ? 'quite sure' : t.conf > 0.5 ? 'fairly sure' : 'not sure'}${t.steady ? ', steady tempo' : ', the tempo moves'}.`}${t?.notes ? ' Steps come from the notes in the file.' : ''} Point at a coloured bar to see why. Press the arrows while it plays to compare your own steps.`;
    const L = labList();
    q('.mk').innerHTML =
      MARKS.map((m, i) => `<button data-m="${i}">${i + 1}. ${m}</button>`).join('') +
      (L.length || lab.taps.length ? '<button class="go" data-a="copy">Copy my marks</button>' : '') +
      (lab.taps.length ? `<button data-a="taps">Clear ${lab.taps.length} own presses</button>` : '') +
      L.map(
        (m, i) =>
          `<span><button data-g="${i}">${tm(m.t)} ${MARKS[m.k]}</button><button data-x="${i}" aria-label="Remove">✕</button></span>`,
      ).join('');
  }
  /* everything somebody needs to see what you mean, as text */
  function labText() {
    const D = lab.data,
      near = (t) => D.c.filter((c) => abs(c.t - t) < 0.09).sort((a, b) => abs(a.t - t) - abs(b.t - t))[0],
      strip = (h) => h.replace(/<[^>]+>/g, ''),
      tp = lab.taps,
      hit = tp.filter((x) => D.st.some((s) => abs(s.t - x.t) < 0.135)).length,
      un = D.st.filter(
        (s) => tp.length && s.t >= tp[0].t - 0.2 && s.t <= tp[tp.length - 1].t + 0.2 && !tp.some((x) => abs(s.t - x.t) < 0.135),
      ).length;
    return [
      `Scribble dog, song lab: ${lab.name}, ${labDf()}${lab.car !== undefined ? ' (Career)' : ''}`,
      `${D.bpm.toFixed(2)} bpm, first beat at ${D.beats[0].t.toFixed(3)} s, ${D.beats.length} beats, ${D.st.length} steps, level ${D.lvl.toFixed(1)}${lab.trk ? `, exact ${+!!lab.trk.exact}, sure ${lab.trk.conf?.toFixed(2)}, bar ${lab.trk.bar}` : ''}`,
      `Rules: space ${GPN[opt.gap]}, doubles ${opt.dbl ? 'on' : 'off'}, footing ${FTN[lab.r.ft]}${lab.r.own && !lab.r.cs ? ', my own ' + ownId(lab.r.own) : ''}, most in a second ${D.X[0]}, average ${D.X[1]}, least gap ${D.X[2].toFixed(2)}`,
      `Heard ${D.c.length}: ` +
        Object.entries(D.cnt)
          .map(([k, v]) => `${WHY[k][0].toLowerCase()} ${v}`)
          .join(', '),
      '',
      'Marks:',
      ...labList().map((m) => {
        const c = near(m.t);
        return `- ${tm(m.t)} ${MARKS[m.k]}. ${labWhere(m.t)}. ${c ? `Heard here: strength ${c.e?.toFixed(2)}, ${strip(labWhy(c))}` : 'Nothing heard here.'}`;
      }),
      ...(tp.length
        ? [
            '',
            `Own presses: ${tp.length}. ${hit} fall on a step, ${tp.length - hit} where there is none, ${un} steps were not pressed.`,
            tp
              .map((x) => {
                const c = near(x.t);
                return (
                  tm(x.t) +
                  LARW[x.d] +
                  (D.st.some((s) => abs(s.t - x.t) < 0.135) ? '' : c ? '(' + c.why + ' ' + c.e?.toFixed(2) + ')' : '(nothing)')
                );
              })
              .join(' '),
          ]
        : []),
    ].join('\n');
  }
  async function labCopy() {
    const s = labText();
    try {
      await navigator.clipboard.writeText(s);
      toast('Copied. You can paste it into the chat');
    } catch {
      const a = document.createElement('textarea');
      a.value = s;
      lab.el.append(a);
      a.focus();
      a.select();
      a.onblur = () => a.remove();
      toast('Copy this text, and press Esc to close it');
    }
  }
  /* the lanes from top to bottom. h is a share of the height */
  function labLanes(H) {
    const L = [
        ['top', 24],
        ['Sound', 0.2],
        ...(lab.data?.hits ? [['Notes in the file', 0.09]] : []),
        ['What it hears', 0.24],
        ...LARW.map((a) => [a, 0.075]),
        ['You', 0.06],
        ['Presses a second', 0.12],
      ],
      px = H - 24,
      sum = L.slice(1).reduce((a, l) => a + l[1], 0);
    let y = 0;
    return Object.fromEntries(
      L.map(([n, h], i) => {
        const g = i ? (h / sum) * px : h,
          o = [n, { y, h: g }];
        y += g;
        return o;
      }),
    );
  }
  function labAt(x, y) {
    const D = lab.data;
    if (!D || !lab.L) return null;
    const h = lab.L['What it hears'],
      a = lab.L['◀'],
      z = lab.L['▶'],
      t = lab.x + x / lab.z;
    let b = null,
      bd = 9;
    if (y > h.y && y < h.y + h.h)
      for (const c of D.c) {
        const d = abs(c.t - t) * lab.z;
        if (d < bd) {
          bd = d;
          b = c;
        }
      }
    else if (y > a.y && y < z.y + z.h) {
      const w = Math.floor((y - a.y) / a.h);
      bd = 16;
      for (const s of D.st) {
        const d = abs(s.t - t) * lab.z;
        if (d < bd && s.d.includes(w)) {
          bd = d;
          b = D.c.find((c) => c.st === s) || { t: s.t, st: s, why: 'on' };
        }
      }
    }
    return b;
  }
  function labDraw() {
    if (!lab) return;
    requestAnimationFrame(labDraw);
    const D = lab.data,
      dp = min(devicePixelRatio || 1, 2),
      w = lab.box.clientWidth,
      h = lab.box.clientHeight,
      c = lab.cv,
      mw = lab.map.parentNode.clientWidth,
      mh = lab.map.parentNode.clientHeight;
    lab.w = w;
    fit(c, w * dp, h * dp);
    fit(lab.map, mw * dp, mh * dp);
    const x = c.getContext('2d'),
      m = lab.map.getContext('2d');
    x.setTransform(dp, 0, 0, dp, 0, 0);
    m.setTransform(dp, 0, 0, dp, 0, 0);
    x.clearRect(0, 0, w, h);
    m.clearRect(0, 0, mw, mh);
    const p = labNow();
    if (lab.on && lab.fol && now() > (lab.hold || 0)) {
      const to = p - (w * 0.35) / lab.z;
      lab.x = abs(to - lab.x) * lab.z > w ? to : lab.x + (to - lab.x) * 0.25;
    }
    lab.x = clamp(lab.x, -1, max(-1, (lab.len || 0) - w / lab.z + 1));
    if (lab.on && D) {
      const e = p + lat() * lab.rate + 0.12 * lab.rate,
        at = (t) => lab.t0 + (t - lab.p0) / lab.rate;
      if (lab.beat)
        for (const b of D.beats) if (b.t > lab.sk && b.t <= e) tone(b.k ? 1100 : 1650, at(b.t), 0.05, b.k ? 0.2 : 0.32, 'square');
      if (lab.note)
        for (const s of D.st)
          if (s.t > lab.sk && s.t <= e) {
            tone(520, at(s.t), 0.09, 0.4, 'triangle', 240);
            hiss(at(s.t), 0.02, 0.35, 3500);
          }
      lab.sk = max(lab.sk, e);
    }
    const L = (lab.L = labLanes(h)),
      X = (t) => (t - lab.x) * lab.z,
      t0 = lab.x - 0.2,
      t1 = lab.x + w / lab.z + 0.2,
      ink = '#27408b',
      R = (a, b, q, s, f) => {
        x.fillStyle = f;
        x.fillRect(a, b, q, s);
      };
    let odd = 0;
    for (const k in L) {
      if (k !== 'top') {
        if (odd++ % 2) R(0, L[k].y, w, L[k].h, '#27408b0b');
      }
    }
    if (!D) return;
    // beats: a line through everything, thick on the first of a bar
    x.textBaseline = 'middle';
    x.font = '600 13px Outfit,sans-serif';
    for (const b of D.beats) {
      if (b.t < t0 || b.t > t1 || (lab.z < 34 && b.k)) continue;
      const u = X(b.t);
      R(u - (b.k ? 0.5 : 1.2), b.k ? 20 : 4, b.k ? 1 : 2.4, h, b.k ? '#27408b38' : '#27408b8c');
      if (!b.k && (lab.z > 55 || b.n % 4 === 1)) {
        x.fillStyle = ink;
        x.fillText(b.n + (lab.z > 150 ? '  ' + tm(b.t) : ''), u + 5, 12);
      }
    }
    if (lab.snd) {
      const l = L.Sound,
        s = lab.snd,
        mid = l.y + l.h * 0.45;
      x.fillStyle = '#7f96d6';
      const st = max(1, Math.floor(s.fps / lab.z));
      for (let i = max(0, Math.floor((t0 * s.fps) / st) * st); i < min(s.pk.length, t1 * s.fps); i += st) {
        let v = 0,
          a = 0;
        for (let j = i; j < i + st && j < s.pk.length; j++) {
          if (s.pk[j] > v) v = s.pk[j];
          if (s.at[j] > a) a = s.at[j];
        }
        const u = X(i / s.fps),
          bw = max(1, (st / s.fps) * lab.z);
        v = (v / s.mx) * l.h * 0.42;
        x.fillStyle = '#8ea3dc';
        x.fillRect(u, mid - v, bw, v * 2);
        a = a / s.ma;
        if (a > 0.12) {
          x.fillStyle = '#e0355a';
          const g = a * l.h * 0.5;
          x.fillRect(u, l.y + l.h - g, bw, g);
        }
      }
    }
    if (D.hits) {
      const l = L['Notes in the file'],
        mx = (D.hm ||= Math.max(...D.hits.map((h) => h[1])));
      for (const q of D.hits) {
        if (q[0] < t0) continue;
        if (q[0] > t1) break;
        const g = max(3, (q[1] / mx) * (l.h - 4));
        R(X(q[0]) - 1, l.y + l.h - g - 2, 2, g, '#1f8a3b');
      }
    }
    {
      const l = L['What it hears'],
        bw = clamp(lab.z * 0.05, 3, 12);
      for (const q of D.c) {
        if (q.t < t0 || q.t > t1) continue;
        const g = max(4, ((q.e || 0.1) / D.em) * (l.h - 10)),
          u = X(q.t) - bw / 2,
          on = q.why === 'on';
        x.globalAlpha = on ? 1 : 0.75;
        R(u, l.y + l.h - g - 2, bw, g, WHY[q.why]?.[1] || '#999');
        if (q === lab.sel || q === lab.hov) {
          x.globalAlpha = 1;
          x.strokeStyle = '#111';
          x.lineWidth = 2;
          x.strokeRect(u - 2, l.y + l.h - g - 4, bw + 4, g + 4);
        }
      }
      x.globalAlpha = 1;
    }
    {
      const CR = ['#3aa0e8', '#8a63d2', '#ff6b57', '#e09400'],
        a = L['◀'];
      x.textAlign = 'center';
      for (const s of D.st) {
        if (s.t < t0 || s.t > t1) continue;
        const u = X(s.t),
          z = min(a.h * 0.42, lab.z * 0.13 + 4, 17);
        if (s.d.length > 1) {
          const y = s.d.map((d) => L[LARW[d]].y + a.h / 2);
          R(u - 2.5, Math.min(...y), 5, abs(y[0] - y[1]), ink);
        }
        for (const d of s.d) {
          const y = L[LARW[d]].y + a.h / 2;
          x.fillStyle = CR[d];
          x.beginPath();
          x.arc(u, y, z, 0, 7);
          x.fill();
          if (s.t <= p && s.t > p - 0.15 && lab.on) {
            x.strokeStyle = '#111';
            x.lineWidth = 3;
            x.stroke();
          }
          if (z > 9) {
            x.fillStyle = '#fff';
            x.font = `800 ${z}px Outfit,sans-serif`;
            x.fillText(LARW[d], u, y + 1);
          }
        }
      }
      const l = L.You;
      for (const q of lab.taps) {
        if (q.t < t0 || q.t > t1) continue;
        const ok = D.st.some((s) => abs(s.t - q.t) < 0.135);
        x.fillStyle = ok ? '#1f8a3b' : '#d2264a';
        x.font = '800 15px Outfit,sans-serif';
        x.fillText(LARW[q.d], X(q.t), l.y + l.h / 2);
      }
      x.textAlign = 'left';
    }
    {
      const l = L['Presses a second'],
        top = max(4, D.X[0] + 1);
      x.fillStyle = '#ffb52e';
      let i = 0,
        j = 0;
      const P = D.ps,
        sp = max(2, Math.ceil(w / 500));
      for (let u = 0; u < w; u += sp) {
        const t = lab.x + u / lab.z;
        while (i < P.length && P[i] < t - 0.5) i++;
        while (j < P.length && P[j] < t + 0.5) j++;
        const g = ((j - i) / top) * (l.h - 6);
        x.fillRect(u, l.y + l.h - g, sp, g);
      }
      const y = l.y + l.h - (D.X[0] / top) * (l.h - 6);
      R(0, y, w, 1.5, '#e0355a');
      x.font = '600 12px Outfit,sans-serif';
      x.fillStyle = '#b01f42';
      x.textAlign = 'right';
      x.fillText('most: ' + D.X[0], w - 8, y - 8);
      x.textAlign = 'left';
    }
    for (const k of labList()) {
      if (k.t < t0 || k.t > t1) continue;
      const u = X(k.t);
      R(u - 1, 20, 2, h, '#d2264a');
      x.fillStyle = '#d2264a';
      x.beginPath();
      x.arc(u, L.Sound.y + 10, 10, 0, 7);
      x.fill();
      x.fillStyle = '#fff';
      x.font = '800 13px Outfit,sans-serif';
      x.textAlign = 'center';
      x.fillText(k.k + 1, u, L.Sound.y + 11);
      x.textAlign = 'left';
    }
    x.font = '600 12.5px Outfit,sans-serif';
    for (const k in L) {
      if (k === 'top') continue;
      const t = k === 'Sound' ? 'Sound, attacks in red' : k,
        tw = x.measureText(t).width;
      R(6, L[k].y + 3, tw + 12, 18, '#fdfdf9d9');
      x.fillStyle = ink;
      x.fillText(t, 12, L[k].y + 12);
    }
    {
      const u = X(p);
      R(u - 1.5, 0, 3, h, '#111');
      x.fillStyle = '#111';
      x.beginPath();
      x.moveTo(u - 8, 0);
      x.lineTo(u + 8, 0);
      x.lineTo(u, 11);
      x.fill();
    }
    // the whole song at a glance: how busy it is, and the part that is shown below
    {
      const s = lab.snd,
        k = mw / lab.len;
      m.fillStyle = '#b7c4ea';
      if (s)
        for (let u = 0; u < mw; u += 2) {
          let v = 0;
          const a = Math.floor((u / k) * s.fps),
            b = min(s.pk.length, a + Math.ceil((2 / k) * s.fps));
          for (let i = a; i < b; i += 4) if (s.pk[i] > v) v = s.pk[i];
          v = (v / s.mx) * mh * 0.46;
          m.fillRect(u, mh / 2 - v, 2, v * 2);
        }
      m.fillStyle = ink;
      for (const q of D.st) m.fillRect(q.t * k, mh - (q.d.length > 1 ? 14 : 8), 1.2, 14);
      for (const q of labList()) {
        m.fillStyle = '#d2264a';
        m.fillRect(q.t * k - 1.5, 0, 3, mh);
      }
      m.fillStyle = '#ffb52e55';
      m.fillRect(max(0, lab.x * k), 0, (w / lab.z) * k, mh);
      m.fillStyle = '#111';
      m.fillRect(p * k - 1, 0, 2, mh);
    }
  }
  /* ---------- choosing music: sources, folders, categories and search ---------- */
  const LAB_ = (h) => ({ lab: 1, h }); // a line of text between the choices. The cursor steps over it
  /* a random song that is already chosen, and plays, when the cursor gets here. Move away and back for another one */
  const rndIt = (L, s, h = 'Random') => ({
    h,
    s,
    v: '▶',
    roll: () => any(L),
    go() {
      this.lv !== undefined
        ? pickLv(this.lv)
        : pickSong(
            this.d,
            L.filter((d) => d.key),
          );
    },
  });
  function land() {
    const s = top1(),
      x = s.X?.[s.i];
    if (!x?.roll) {
      if (x) s.rl = null;
      return;
    }
    if (!s.rl || s.rl.i !== s.i || s.rl.h !== x.h) s.rl = { i: s.i, h: x.h, p: x.roll() };
    const p = s.rl.p;
    if (p === undefined) return;
    let t;
    if (typeof p === 'number') {
      x.lv = p;
      t = GAMES[cur].lv[p][0];
    } else {
      x.d = p;
      t = p.t + (p.a ? ', ' + p.a : '');
    }
    const e = $('list').children[s.i]?.querySelector('small');
    if (e) e.textContent = '♪ ' + t;
  }
  /* lists stay short: a long one is cut into parts by the alphabet */
  const SPLIT = 50,
    bare = (t) => String(t).replace(/^[^\p{L}\p{N}]+/u, '') || String(t),
    byName = (a, b) => bare(a.t).localeCompare(bare(b.t), undefined, { numeric: true, sensitivity: 'base' }),
    ini = (t) => {
      const x = bare(t).slice(0, 3).trim();
      return x[0]?.toUpperCase() + x.slice(1).toLowerCase();
    };
  function parts(L, sub, row) {
    if (L.length <= SPLIT) return L.map((d) => row(d));
    const n = min(12, Math.ceil(L.length / 40)),
      o = [];
    for (let i = 0; i < n; i++) {
      const c = L.slice(Math.round((i * L.length) / n), Math.round(((i + 1) * L.length) / n)),
        h = `${ini(c[0].t)} to ${ini(c[c.length - 1].t)}`;
      o.push({
        h,
        vid: c[0].l ? vidMin(c.flatMap((x) => x.l)) : vidMin(c),
        s: c.length + (c[0].key ? ' songs' : ' artists'),
        go: () =>
          go({
            t: h,
            sub,
            i: c[0].key ? 1 : 0,
            L: () => [...(c[0].key ? [rndIt(c, 'Any of these ' + c.length)] : []), ...parts(c, sub, row)],
          }),
      });
    }
    return o;
  }
  const songRows = (L, sub) =>
    parts(L.length > SPLIT ? [...L].sort(byName) : L, sub, (d) =>
      d.lv !== undefined
        ? { lv: d.lv, h: d.t, s: d.a, go: () => pickLv(d.lv) }
        : songIt(
            d,
            L.filter((x) => x.lv === undefined),
          ),
    );
  const songs = (t, sub, L) => ({
    t,
    sub,
    i: 1,
    L: () => {
      const l = L();
      return [
        ...(l.length
          ? [
              rndIt(
                l.filter((d) => d.lv === undefined),
                'Any of these ' + l.length,
              ),
            ]
          : []),
        ...songRows(l, t),
      ];
    },
  });
  const group = (L, f) => {
    const m = new Map();
    for (const d of L) {
      const k = f(d);
      if (k !== undefined) m.has(k) ? m.get(k).push(d) : m.set(k, [d]);
    }
    return m;
  };
  const catRows = (L, f, sub, order) => {
    const m = group(L, f);
    return [...m]
      .sort(order ? (a, b) => order.indexOf(a[0]) - order.indexOf(b[0]) : () => 0)
      .map(([k, l]) => ({
        h: k,
        vid: vidMin(l),
        s: l.length + (l.length === 1 ? ' song' : ' songs'),
        go: () => go(songs(k, sub, () => l)),
      }));
  };
  /* a song from anywhere. Of the big library only the checked ones, so that a random song always has a good beat */
  /* may somebody play this song in a video? 2: yes, it was looked at one by one. 1: it is listed as public domain, but nobody looked. 0: it belongs to someone */
  const vidOk = (d) => (/^t\d/.test(d.key) ? 2 : { s: 2, n: 2, m: 2, l: 1 }[d.key.split('-')[0]] || 0);
  const vidTxt = (d) => {
    const v = vidOk(d);
    return v === 2
      ? `<p class="dim">Videos: yes, free for everyone.${d.page ? ` <a href="${esc(d.page)}" target="_blank" rel="noopener">See the licence</a>` : ''}</p>`
      : v
        ? `<p class="dim">Videos: listed as public domain, but not checked one by one.${d.page ? ` <a href="${esc(d.page)}" target="_blank" rel="noopener">See the licence</a>` : ''}</p>`
        : `<p class="dim">Videos: ${d.key[0] === 'o' || d.key[0] === 'x' ? 'only if you may use this song yourself.' : 'ask the artist first.'}</p>`;
  };
  /* the chip behind the title of a group: the worst one of the songs in it. Only for who asked for free songs */
  const VID = ['Maybe copyright', 'Maybe copyright', 'No copyright'],
    vidMin = (l) => l.reduce((m, d) => min(m, d.lv !== undefined ? 2 : vidOk(d)), 2);
  const VQ = ["All songs, I don't care", 'Only free songs, I want to make a video'];
  const vidSet = (v) => {
    opt.vid = v;
    save1();
    save('vidq', 1);
  };
  const vidMsg = () =>
    toast(opt.vid ? 'Now you only see free music. “No copyright” is the safest choice' : 'All music is there', 4500);
  /* the question. It comes once by itself, at the very first start, and it is in the main menu, the settings and Choose the music */
  const vidS = (first) => ({
    t: 'Which songs?',
    sub: first ? 'You can change this later in Settings' : 'For videos and streams',
    vq: 1,
    first,
    i: first ? 0 : opt.vid ? 1 : 0,
    L: () =>
      [0, 1].map((v) => ({
        h: v ? 'Only free songs' : 'All songs',
        s: v ? 'I want to make a video or stream' : "I don't care about that",
        v: !first && !!opt.vid === !!v ? '✓' : '',
        go: () => {
          vidSet(v);
          if (first) {
            save('tutq', 1);
            nav.pop();
            go(tutS());
            return;
          }
          if (nav.length > 1) leave();
          vidMsg();
        },
        info: v
          ? 'Hides music that belongs to someone: The Mod Archive and Audius. Every group of songs gets a label: No copyright, or Maybe copyright. Your own files stay under Your music, but not in Random and Search. YouTube can still make a mistake: then dispute the claim with the link on the card of the song.'
          : 'You see everything, without labels. The card of a song still says if you may use it in a video.',
      })),
  });
  /* the second question for a new player */
  const tutS = () => ({
    t: 'Do you want to play the tutorial?',
    first: 1,
    vq: 1,
    i: 0,
    L: () => [
      {
        h: 'Yes',
        s: 'Learn the 10 moves in about 2 minutes',
        go: () =>
          play(3, 'prac').then(() => {
            if (mode === 'play') {
              save('tutq', 0);
              nav.pop();
            }
          }),
      },
      {
        h: 'I already know how to play',
        s: 'It is also in the main menu',
        act: 1,
        v: '▶',
        go: () => {
          save('tutq', 0);
          leave();
        },
      },
    ],
  });
  const vidL = () => ({ h: 'Songs for videos', s: VQ[opt.vid ? 1 : 0], v: opt.vid ? 'Free only' : 'All', go: () => go(vidS()) });
  /* the legend under the list */
  function vidLeg(s) {
    const on = !!opt.vid && s.X.some((x) => x.vid !== undefined),
      e = $('leg');
    e.hidden = !on;
    if (on) e.textContent = 'No copyright: fine to use in a video';
  }
  let wildL = null;
  const wildD = () => {
    const V = opt.vid,
      F = FREE.filter((d) => d.ok),
      I1 = good(INC),
      T1 = good(TUNES),
      N1 = good(NOTES),
      p = (V ? [I1, T1, N1] : [I1, I1, T1, N1, F, F, ARCH, mine, EXTRA]).filter((l) => l.length);
    wildL = p.length ? any(p) : TUNES;
    return any(wildL);
  };
  function wild() {
    const d = wildD();
    pickSong(d, wildL);
  }

  /* ---------- pages of songs from a service on the web ---------- */
  const pager = (ask1) => {
    const a = {
      L: [],
      n: undefined,
      busy: 0,
      err: 0,
      end: 0,
      show() {
        if (mode === 'levels' && top1().pg?.includes(a)) draw();
      },
      async get() {
        if (a.busy) return;
        a.busy = 1;
        a.err = 0;
        a.show();
        try {
          const r = await ask1(a.n);
          a.n = r.next;
          a.end = r.end;
          const have = new Set(a.L.map((d) => d.key));
          a.L.push(...r.L.filter((d) => !have.has(d.key)));
        } catch (e) {
          a.err = e === 'key' ? 2 : 1;
        }
        a.busy = 0;
        a.show();
      },
    };
    return a;
  };
  const pgRows = (a, who) => [
    ...a.L.map((d) => songIt(d, a.L)),
    a.busy
      ? { h: 'Looking…', s: 'Asking ' + who, go() {}, act: 1 }
      : a.err === 2
        ? { h: 'The key does not work', s: who + ' does not know it', go: () => go(keyS1()), act: 1 }
        : a.err
          ? { h: 'Try again', s: who + ' did not answer. Are you online?', go: a.get, act: 1 }
          : a.end
            ? { h: a.L.length ? 'That is all' : 'Nothing found', s: who, go() {}, act: 1 }
            : { h: 'More from ' + who, s: 'The next songs', go: a.get, act: 1 },
  ];
  const remS = (t, who, f) => {
    const a = pager(f),
      s = { t, sub: who, pg: [a], i: 0, L: () => [...(a.L.length ? [rndIt(a.L, 'One of these')] : []), ...pgRows(a, who)] };
    setTimeout(async () => {
      await a.get();
      if (a.L.length && s.i === s.bk) {
        s.i++;
        s.rl = null;
        a.show();
      }
    });
    return s;
  };
  const audP = (q, g) => (n) => audius(q, g, n || 0);

  /* The Mod Archive searches for you when you have a key of your own. They give one to who asks on their forum. It stays in this browser */
  let modKey = load('mak', '');
  const MODG = [
    ['Chiptune', 54],
    ['Demo style', 55],
    ['Electronic', 1],
    ['House', 10],
    ['Techno', 7],
    ['Trance', 71],
    ['Drum and bass', 6],
    ['Breakbeat', 9],
    ['Dance', 3],
    ['Ambient', 2],
    ['Chillout', 106],
    ['Synth pop', 61],
    ['Pop', 12],
    ['Disco', 58],
    ['Funk', 32],
    ['Jazz', 29],
    ['Rock', 13],
    ['Metal', 36],
    ['Hip-hop', 22],
    ['Reggae', 27],
    ['Ska', 24],
    ['Orchestral', 50],
    ['Piano', 59],
    ['Video game', 8],
    ['Comedy', 45],
    ['Christmas', 72],
    ['Halloween', 82],
  ];
  const modP =
    (type, q) =>
    async (n = 1) => {
      const r = await fetch(
        `https://modarchive.org/data/xml-tools.php?key=${encodeURIComponent(modKey)}&request=search&type=${type}&query=${encodeURIComponent(q)}&page=${n}`,
      );
      if (!r.ok) throw 0;
      const x = new DOMParser().parseFromString(await r.text(), 'text/xml'),
        one = (e, t) => e.getElementsByTagName(t)[0]?.textContent.trim() || '',
        er = one(x, 'error');
      if (er) {
        if (/key/i.test(er)) throw 'key';
        if (/no results|not found/i.test(er)) return { L: [], end: 1 };
        throw 0;
      }
      const L = [];
      for (const m of x.getElementsByTagName('module')) {
        const f = one(m, 'filename'),
          id = +one(m, 'id'),
          A = m.getElementsByTagName('artist')[0],
          a = A ? one(A, 'alias') : one(m, 'alias');
        if (id && (!f || TRACK.test(f))) L.push(arch(id, (one(m, 'songtitle') || f).slice(0, 60), a.slice(0, 40)));
      }
      return { L, next: n + 1, end: n >= (+one(x, 'totalpages') || 1) };
    };
  const openWeb = (u) => {
    if (!window.open(u, '_blank', 'noopener')) toast('Open this page yourself: ' + u.replace('https://', ''), 9000);
  };
  const modWeb = (q) => ({
    h: 'Search on their website',
    s: 'Download a song there, then drop it here',
    go: () =>
      openWeb(
        'https://modarchive.org/index.php?request=search&search_type=filename_or_songtitle&submit=Find&query=' +
          encodeURIComponent(q || ''),
      ),
  });
  const keyRow = () => ({
    h: modKey ? 'Your search key' : 'Search the whole archive in here',
    s: modKey ? 'Change it or take it out' : 'Needs a key from The Mod Archive',
    go: () => go(keyS1()),
    act: 1,
  });
  const keyS1 = () => ({
    t: 'Search key',
    sub: 'The Mod Archive',
    find: 'Paste your key, then Enter',
    i: 0,
    run(v) {
      modKey = v.replace(/[^\w-]/g, '').slice(0, 80);
      save('mak', modKey);
      $('q').value = '';
      toast(modKey ? 'Saved in this browser. Search is ready to try' : 'That is not a key', 4000);
      if (modKey) leave();
      else draw();
    },
    card: () =>
      '<h2>A key for The Mod Archive</h2><p>They only let programs search with a personal key. Ask for one on their forum: say it is a dance pad game that you play yourself, and that it is not for sale. Someone there looks at it by hand.</p><p class="dim">The key stays in this browser and only goes to The Mod Archive.</p>',
    L: () => [
      { h: 'Ask for a key', s: 'Opens their forum', go: () => openWeb('https://modarchive.org/forums/index.php?topic=1950.0') },
      ...(modKey
        ? [
            {
              h: 'Take my key out',
              s: 'Searching here stops working',
              act: 1,
              go: () => {
                modKey = '';
                save('mak', '');
                toast('Your key is gone');
                leave();
              },
            },
          ]
        : []),
    ],
  });

  /* ---------- search. What is known here shows while you type, the services answer after Enter ---------- */
  const hits = (P, q) => {
    const w = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!w.length) return [];
    const o = [];
    for (const d of P) {
      const t = String(d.t).toLowerCase(),
        s = t + ' ' + String(d.a || '').toLowerCase() + ' ' + String(d.k || d.c || '').toLowerCase();
      if (w.every((x) => s.includes(x))) o.push([t.startsWith(w[0]) ? 0 : w.every((x) => t.includes(x)) ? 1 : 2, o.length, d]);
    }
    return o.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
  };
  function findS(sub, o) {
    let q = '',
      H1 = [],
      pg = [],
      pn = [],
      done = 0;
    const ask = (v) => {
      pg = [];
      pn = [];
      if (o.aud) {
        pg.push(pager(audP(v, '')));
        pn.push('Audius');
      }
      if (o.mod && modKey) {
        pg.push(pager(modP('filename_or_songtitle', v)));
        pn.push('The Mod Archive');
      }
      s.pg = pg;
      pg.forEach((a) => a.get());
    };
    const s = {
      t: 'Search',
      sub,
      find: 'Artist, song or style',
      i: 0,
      get qv() {
        return q;
      },
      type(v) {
        v = v.trim().slice(0, 80);
        if (v === q) return;
        q = v;
        H1 = o.loc ? hits(o.loc(), q) : [];
        pg = [];
        pn = [];
        s.pg = [];
        done = 0;
        s.i = s.bk || 0;
        draw();
      },
      run(v) {
        s.type(v);
        if (q && !done) {
          done = 1;
          ask(q);
          draw();
        }
      },
      L() {
        if (!q) return [{ h: 'Type what you look for', s: 'Then press Enter', act: 1, go: () => $('q').focus() }];
        const far = o.aud || (o.mod && modKey),
          many = pg.length + (o.loc ? 1 : 0) > 1,
          r = [];
        if (o.loc) {
          if (many && H1.length) r.push(LAB_(o.name || 'In the game'));
          const cap = many || (far && !done) ? 8 : 40;
          r.push(...songRows(H1.slice(0, cap)));
          if (H1.length > cap)
            r.push({ h: `${H1.length - cap} more`, s: 'See all of them', go: () => go(songs('“' + q + '”', sub, () => H1)) });
        }
        pg.forEach((a, i) => {
          if (many) r.push(LAB_(pn[i]));
          r.push(...pgRows(a, pn[i]));
        });
        if (far && !done)
          r.push({
            h: 'Search ' + [o.aud ? 'Audius' : '', o.mod && modKey ? 'The Mod Archive' : ''].filter(Boolean).join(' and '),
            s: 'Or press Enter',
            act: 1,
            go: () => s.run(q),
          });
        if (o.mod && !modKey) {
          if (r.length && o.only) r.push(LAB_('The whole archive'));
          if (o.only) r.push(modWeb(q), ...(NET ? [keyRow()] : []));
        }
        if (!r.length) r.push({ h: 'Nothing found', s: 'Try fewer letters', act: 1, go: () => $('q').focus() });
        return r;
      },
    };
    return s;
  }
  const findRow = (sub, s, o) => ({ h: 'Search', s, v: '🔍', go: () => go(findS(sub, o)) });
  const tuneL = () => GAMES[cur].lv.map((l, i) => ({ lv: i, key: 't' + i, t: l[0], a: 'Built-in tune, ' + (STYN[l[1]] || '') }));

  /* ---------- the first choice ---------- */
  const MOREINFO =
    'This web page may not fetch music from other sites. The downloaded game can: it streams a big free library, The Mod Archive and Audius, and all of them can be searched.';
  const sources = () => ({
    t: 'Choose the music',
    sub: SOLO ? '' : GAMES[cur].name,
    i: mine.length + EXTRA.length ? 0 : 1,
    L: () => [
      {
        h: 'Your music',
        vid: 0,
        s: mine.length + EXTRA.length ? mine.length + EXTRA.length + ' songs' : 'Nothing yet, add some at the bottom',
        go: () => go(mineS()),
        info: 'Your own songs, sorted by the folders they came from.',
      },
      {
        h: 'Default songs',
        vid: 2,
        s: INC.length + NOTES.length + TUNES.length + GAMES[cur].lv.length + ' that come with the game',
        go: () => go(defS()),
        info: 'Recorded songs, MIDI songs, tracker songs and built-in tunes, by mood or by kind.',
      },
      LAB_('API'),
      ...(NET
        ? [
            {
              h: 'Free library',
              vid: 1,
              s: FREE.length.toLocaleString('en') + ' public domain songs',
              go: () => go(freeS()),
              info: 'Streamed as you pick them. Browse by style or artist, or search.',
            },
            ...(opt.vid
              ? []
              : [
                  {
                    h: 'The Mod Archive',
                    vid: 0,
                    s: 'Tracker music since the Amiga',
                    go: () => go(archS()),
                    info: "The members' favourites from the biggest collection of tracker music, a surprise out of the whole archive, or your own search.",
                  },
                  {
                    h: 'Audius',
                    vid: 0,
                    s: 'New music, by style or search',
                    go: () => go(audS()),
                    info: 'Independent artists share their music here. See what is trending, or search for an artist, song or mood.',
                  },
                ]),
          ]
        : [
            ...(opt.vid
              ? []
              : [
                  {
                    h: 'The Mod Archive',
                    vid: 0,
                    s: ARCH.length + ' tracker classics, to download there',
                    go: () =>
                      go({
                        t: 'The Mod Archive',
                        sub: 'Opens their page. Download it, then drop it here',
                        L: () => [modWeb(), ...ARCH.map((d) => ({ song: 1, h: d.t, s: d.a, go: () => openWeb(d.link) }))],
                      }),
                    info: 'These classics may be downloaded, but not packed into this game. In the downloaded game they play by themselves.',
                  },
                ]),
            { h: 'Free library and Audius', s: 'In the downloaded game', go: () => toast(MOREINFO, 9000), info: MOREINFO },
          ]),
      LAB_('Anywhere'),
      findRow('Everywhere', 'In all the music above', {
        loc: () => [
          ...(opt.vid ? [] : [...mine, ...EXTRA]),
          ...INC,
          ...NOTES,
          ...TUNES,
          ...tuneL(),
          ...FREE,
          ...(NET && !opt.vid ? ARCH : []),
        ],
        aud: NET && !opt.vid,
        mod: NET && !opt.vid,
      }),
      {
        h: 'Random song',
        s: 'From anywhere',
        v: '▶',
        roll: wildD,
        go() {
          pickSong(this.d, wildL?.includes(this.d) ? wildL : [this.d]);
        },
      },
      ...(recentL().length
        ? [
            {
              h: 'Recently heard',
              s: 'Find a song again, also a random one',
              go: () =>
                go({
                  ...songs('Recently heard', 'The last one first', recentL),
                  i: 0,
                  L: () => recentL().map((d) => songIt(d, recentL())),
                }),
            },
          ]
        : []),
      vidL(),
      addRow(),
    ],
  });
  /* the songs that come with the game. The moods are a first guess from their names and styles */
  const MOOD = {
    'Synthwave and night':
      's-runner s-eighties s-collisions s-robotic s-daydreams s-prowler s-danced s-cyber s-drama s-retro m-midnight_drive.xm n-vaporwave.mid n-andromeda.mid n-neutron_stars.mid n-the_berggren_malde_complex.mid',
    'Dance and electronic':
      's-skytrance s-discobits s-happy s-boogie s-breath n-gods_of_trance.mid n-rhythmove.mid m-PCM_AKKORD3.mptm m-headspin.xm m-Brute_VII_2.it m-SketchB_1.mptm',
    'Chiptune and games':
      's-meowsic s-misty s-hardmode s-legends m-8bitMelody.xm m-puppylandCLEAN.it m-doggoCLEAN.it m-haydenCLEAN.it m-Menu_Song.xm m-the_fridge_is_hungry.xm m-which_brand_of_mustard_shall_i_buy.xm m-raspberry_jam.xm n-theme_song.mid',
    'Adventure and battle':
      's-lobsters n-airship.mid n-battle_2.mid n-chase.mid n-pirates.mid n-town.mid n-the_journey_continues.mid n-fountain_of_the_fairies.mid n-history.mid m-Evil_boss.xm m-Wander_in_a_dungeon.xm m-CaveHubTrash2Game.mptm s-puppet',
    Chill:
      'm-my_street.xm m-blue_intermission.xm m-napping_on_a_cloud.xm n-casual_afternoon.mid n-rainy_streets.mid n-chrissy.mid n-valentin.mid n-the_invisible_gardener.mid',
  };
  for (const k in MOOD) {
    const s = new Set(MOOD[k].split(' '));
    for (const d of [...INC, ...NOTES, ...TUNES]) if (s.has(d.key)) d.c = k;
  }
  /* every song was measured: how clear and steady is the beat, do the beats sit on the sound, are there empty stretches?
   LOW did badly there, so those songs have a list of their own and never come up by chance. BEST did well and has some speed, in an order that alternates */
  const LOW = new Set(
      's-solitude s-universe s-danced s-retro s-cyber n-pirates.mid n-theme_song.mid n-ambiguity.mid n-casual_afternoon.mid n-the_invisible_gardener.mid n-rainy_streets.mid n-gods_of_trance.mid m-midnight_drive.xm m-doggoCLEAN.it m-CaveHubTrash2Game.mptm m-puppylandCLEAN.it m-Brute_VII_2.it m-The_Great_Hazelnut_Disaster.it m-ChildMaurice.mptm m-SketchB_1.mptm m-PCM_AKKORD3.mptm'.split(
        ' ',
      ),
    ),
    BESTL =
      's-runner s-skytrance t15 s-meowsic s-drama s-discobits m-which_brand_of_mustard_shall_i_buy.xm s-lobsters t13 s-eighties n-chase.mid s-boogie s-hardmode m-headspin.xm t8 s-happy s-misty m-raspberry_jam.xm s-robotic t18 n-rhythmove.mid s-collisions m-haydenCLEAN.it s-daydreams t23 s-prowler n-battle_2.mid s-legends m-the_fridge_is_hungry.xm t7 m-Wander_in_a_dungeon.xm s-puppet'.split(
        ' ',
      );
  const good = (L) => L.filter((d) => !LOW.has(d.key)),
    bestL = () => {
      const m = new Map([...INC, ...NOTES, ...TUNES, ...tuneL()].map((d) => [d.key, d]));
      return BESTL.map((k) => m.get(k)).filter(Boolean);
    };
  const defS = () => {
    const all = good([...INC, ...NOTES, ...TUNES]),
      low = [...INC, ...NOTES, ...TUNES].filter((d) => LOW.has(d.key)),
      top = bestL(),
      MO = [...Object.keys(MOOD), 'Odd ones'];
    return {
      t: 'Default songs',
      sub: SOLO ? '' : GAMES[cur].name,
      i: 0,
      L: () => [
        {
          h: 'Best to play',
          vid: 2,
          s: top.length + ' songs with a beat you can feel',
          info: 'Every song in the game was measured. These have the clearest, steadiest beat, and some speed.',
          go: () =>
            go({
              ...songs('Best to play', 'Default songs', () => top),
              L: () => [
                rndIt(
                  [...top.filter((d) => d.lv === undefined), ...top.filter((d) => d.lv !== undefined).map((d) => d.lv)],
                  'Any of these ' + top.length,
                ),
                ...songRows(top, 'Best to play'),
              ],
            }),
        },
        findRow('Default songs', 'By name or artist', { loc: () => [...all, ...low, ...tuneL()] }),
        rndIt([...all, ...GAMES[cur].lv.keys()], 'Any of the ' + (all.length + GAMES[cur].lv.length)),
        LAB_('By mood'),
        ...catRows(all, (d) => d.c || 'Odd ones', 'Default songs', MO),
        LAB_('By kind'),
        ...(INC.length
          ? [
              {
                h: 'Recorded songs',
                vid: 2,
                s: good(INC).length + ' songs, synthwave and beats',
                info: 'Ordinary recordings. The game finds the beat by listening.',
                go: () => go(songs('Recorded songs', 'Default songs', () => good(INC))),
              },
            ]
          : []),
        {
          h: 'MIDI songs',
          vid: 2,
          s: good(NOTES).length + " songs, played by the page's own band",
          info: 'The file holds the notes, and the game plays them on sampled instruments. Everything you press is checked against those notes.',
          go: () => go(songs('MIDI songs', 'Default songs', () => good(NOTES))),
        },
        {
          h: 'Tracker songs',
          vid: 2,
          s: good(TUNES).length + ' songs, like on the Amiga',
          info: 'The file holds the notes and the instruments. Everything you press is checked against those notes.',
          go: () => go(songs('Tracker songs', 'Default songs', () => good(TUNES))),
        },
        ...(SOLO
          ? [
              {
                h: 'Built-in tunes',
                vid: 2,
                s: GAMES[cur].lv.length + ' tunes, played by the page itself',
                go: () => go(levelsS()),
                info: 'No download at all: the page has a band of its own that plays these.',
              },
            ]
          : []),
        LAB_('Less steady'),
        {
          h: 'Slower and odd ones',
          vid: 2,
          s: low.length + ' songs, never picked by chance',
          info: 'Songs with a vague beat, long quiet parts or a loose tempo. Nice to hear, harder to play.',
          go: () => go(songs('Slower and odd ones', 'Default songs', () => low)),
        },
      ],
    };
  };

  /* ---------- your own songs, in the folders they came from ---------- */
  const addRow = () => ({
    h: 'Add your own songs',
    s: 'Files or whole folders',
    add: 1,
    v: '+',
    go: () => go(addS()),
    info: 'MP3, WAV, OGG, FLAC, MIDI and tracker files. You can also drop files and folders anywhere on the page.',
  });
  const addS = () => ({
    t: 'Add your own songs',
    sub: 'They stay on this device',
    L: () => [
      {
        h: 'Add a folder',
        s: 'With all the folders inside it',
        add: 1,
        v: '+',
        go: () => $('dir').click(),
        info: 'Every folder becomes a category under Your music. Add as many as you like, one after another, or drop several on the page at once.',
      },
      { h: 'Add songs', s: 'Pick one or more files', add: 1, v: '+', go: () => $('file').click() },
      ...(DISK && Object.keys(near).length
        ? [
            {
              h: 'Play the default songs offline',
              s: [...INC, ...TUNES, ...NOTES].some((d) => d.file) ? 'They are ready' : 'Pick the folder “songs” next to the game',
              go: () => $('dir').click(),
              info: 'A browser may not read files next to a page by itself. Pick that folder once, and no internet is needed.',
            },
          ]
        : []),
    ],
  });
  const dirOf = (d) => d.dir || [],
    inDir = (p) => mine.filter((d) => p.every((x, i) => dirOf(d)[i] === x));
  function mineS(p = []) {
    return {
      t: p.length ? p[p.length - 1] : 'Your music',
      sub: p.length > 1 ? p.slice(0, -1).join(' / ') : p.length ? 'Your music' : 'Stays on this device',
      mine: 1,
      dir: p,
      i: mine.length ? 1 : 0,
      L: () => {
        const all = inDir(p),
          n = p.length,
          subs = [
            ...group(
              all.filter((d) => dirOf(d).length > n),
              (d) => dirOf(d)[n],
            ),
          ].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true, sensitivity: 'base' })),
          loose = all.filter((d) => dirOf(d).length === n),
          X = n ? [] : EXTRA;
        return [
          ...(all.length > 9 ? [findRow(n ? p[n - 1] : 'Your music', 'By name or folder', { loc: () => inDir(p) })] : []),
          ...(all.length > 1 ? [rndIt(all, 'Any of these ' + all.length)] : []),
          ...(X.length
            ? [
                {
                  h: 'Songs folder',
                  vid: 0,
                  s: X.length + ' listed in songs.js',
                  go: () => go(songs('Songs folder', 'Your music', () => X)),
                },
              ]
            : []),
          ...subs.map(([k, l]) => {
            const q = new Set(l.filter((d) => dirOf(d).length > n + 1).map((d) => dirOf(d)[n + 1])).size;
            return {
              h: k,
              vid: 0,
              s: l.length + (l.length === 1 ? ' song' : ' songs') + (q ? `, ${q} ${q === 1 ? 'folder' : 'folders'} inside` : ''),
              go: () => go(mineS([...p, k])),
            };
          }),
          ...(subs.length && loose.length ? [LAB_('Songs')] : []),
          ...songRows(loose, n ? p[n - 1] : 'Your music'),
          ...(all.length || X.length
            ? []
            : [{ h: 'Nothing here yet', s: 'Add a file or a whole folder', act: 1, go: () => go(addS()) }]),
          addRow(),
        ];
      },
    };
  }

  /* ---------- the free library: thousands of songs, sorted by the words in their names ---------- */
  const LC = [
    'Jazz and swing',
    'Lo-fi and chill',
    'Synthwave and electronic',
    'Chiptune',
    'Rock and metal',
    'Battle and boss',
    'Dungeon and spooky',
    'Town, fields and adventure',
    'Happy and funny',
    'Piano and orchestra',
    'All the others',
  ];
  for (const d of FREE) d.ok = 1;
  if (NET)
    eng.lib = async () => {
      try {
        const z = atob((typeof BIN === 'undefined' ? $('lib').textContent : BIN.lib).trim()),
          b = new Uint8Array(z.length);
        for (let i = 0; i < z.length; i++) b[i] = z.charCodeAt(i);
        const T = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text(),
          have = new Map(FREE.map((d) => [d.key, d]));
        for (const l of T.split('\n')) {
          const [n, p, t, a, c] = l.split('\t'),
            k = 'l-' + n + p,
            o = have.get(k);
          if (o) o.k = LC[c];
          else
            FREE.push({
              key: k,
              t,
              a,
              k: LC[c],
              c: LC[c],
              url: GH(n, p),
              far: 1,
              lic: PD,
              page: OGA(p),
              mod: TRACK.test(p) ? 1 : undefined,
            });
        }
        for (const d of FREE) d.k ||= LC[10];
        if (mode === 'levels' && nav.length > 1 && document.activeElement !== $('q')) draw();
      } catch (e) {
        console.warn('library', e);
      }
    };
  const freeS = () => {
    const ok = FREE.filter((d) => d.ok);
    return {
      t: 'Free library',
      sub: 'Public domain, streamed from the web',
      i: 0,
      L: () => [
        findRow('Free library', 'By song, artist or style', { loc: () => FREE }),
        rndIt(ok, 'One of the checked songs'),
        {
          h: 'Checked songs',
          vid: 1,
          s: ok.length + ' with a clear beat',
          info: 'Songs that the beat finder follows well.',
          go: () =>
            go({
              t: 'Checked songs',
              sub: 'Free library',
              i: 1,
              L: () => [rndIt(ok, 'Any of the ' + ok.length), ...catRows(ok, (d) => d.c, 'Checked songs')],
            }),
        },
        {
          h: 'Artists',
          s: 'From A to Z',
          go: () =>
            go({
              t: 'Artists',
              sub: 'Free library',
              L: () =>
                parts([...group(FREE, (d) => d.a || 'Unknown')].map(([t, l]) => ({ t, l })).sort(byName), 'Artists', (x) => ({
                  h: x.t,
                  vid: vidMin(x.l),
                  s: x.l.length + (x.l.length === 1 ? ' song' : ' songs'),
                  go: () => go(songs(x.t, 'Artists', () => x.l)),
                })),
            }),
        },
        LAB_('By style'),
        ...catRows(FREE, (d) => d.k, 'Free library', LC),
      ],
    };
  };
  const archS = () => ({
    t: 'The Mod Archive',
    sub: 'Tracker music since the Amiga',
    i: 1,
    L: () => [
      findRow('The Mod Archive', modKey ? 'The whole archive' : 'The favourites here, or their website', {
        loc: () => ARCH,
        mod: 1,
        only: 1,
        name: 'Favourites',
      }),
      {
        h: 'Surprise me',
        s: 'Any tune out of the archive',
        v: '▶',
        roll: surprise,
        go() {
          pickSong(this.d, [this.d]);
          loadSong(this.d);
        },
      },
      {
        h: "Members' favourites",
        vid: 0,
        s: ARCH.length + ' classics',
        go: () => go(songs('Favourites', 'The Mod Archive', () => ARCH)),
      },
      ...(modKey
        ? [
            LAB_('By style'),
            ...MODG.map(([h, id]) => ({
              h,
              vid: 0,
              s: 'From the archive',
              go: () => go(remS(h, 'The Mod Archive', modP('genre', id))),
            })),
          ]
        : []),
      keyRow(),
    ],
  });
  const audS = () => ({
    t: 'Audius',
    sub: 'Music by independent artists',
    i: 1,
    L: () => [
      findRow('Audius', 'Artist, song or mood', { aud: 1 }),
      { h: 'Trending now', vid: 0, s: 'In every style', go: () => go(remS('Trending now', 'Audius', audP('', ''))) },
      LAB_('By style'),
      ...GENRES.map((g) => ({ h: g, vid: 0, s: 'Trending this month', go: () => go(remS(g, 'Audius', audP('', g))) })),
    ],
  });

  /* ---------- three sliders that you hear and see at once: song speed, run speed and zoom ---------- */
  const slS = (t, sub, vol, o = {}) => ({ t, sub, vol, ...o, L: () => [{ h: 'Back', go: leave }] });
  const speedL = (o) => ({
      h: 'Song speed',
      s: 'Slower or faster music',
      v: (opt.rate || 100) + '%',
      go: () => go(slS('Song speed', '100% is normal. The music keeps its pitch', 'rate', o)),
    }),
    runL = (o) => ({
      h: 'Run speed',
      s: 'How fast the dog goes, not the music',
      v: opt.spd ? opt.spd + '%' : 'Auto',
      go: () => go(slS('Run speed', 'A faster dog puts more space between the notes', 'spd', o)),
    }),
    zoomL = (o) => ({
      h: 'Zoom',
      s: 'How much of the road you see',
      v: opt.zoom ? opt.zoom + '%' : 'Auto',
      go: () => go(slS('Zoom', 'Auto looks further ahead in fast songs', 'zoom', o)),
    }),
    slidersL = (o) => [speedL(o), ...(SOLO ? [runL(o), zoomL(o)] : [])];
  /* which doubles come, and how they are mixed. Career keeps its own order, because it teaches them one after another */
  const PRN = [
    ['▲ ▶', 'Balloon up high'],
    ['◀ ▼', 'Bee in the sand'],
    ['▲ ◀', 'Hornet from the top'],
    ['▼ ▶', 'Balloon on the ground'],
    ['◀ ▶', 'A balloon and a bee'],
    ['▲ ▼', 'Treasure in the pit'],
  ];
  const dblS = (o = {}) => ({
    t: 'Kinds of doubles',
    sub: 'Two arrows at once',
    ...o,
    card() {
      const s = o.d || o.lv !== undefined ? stOf(curDf(), o.lv, o.d) : null;
      return `<h2>Kinds of doubles</h2>${!opt.dbl ? '<p>Doubles are off now. Tick or change something here and they come back.</p>' : s ? (s.nd ? `<p>In this song on ${DN[curDf()] || 'this level'}: ${s.nd}</p><ul>${PRN.map(([k, n], i) => `<li><span>${k} ${n}</span><b>${s.kinds[i]}</b></li>`).join('')}</ul>` : `<p>No doubles in this song on ${DN[curDf()] || 'this level'}.</p>`) : ''}<p class="dim">For Quick play and your own steps. Career teaches them in its own order.</p>`;
    },
    L: () => {
      const set = (f) => () => {
        f();
        opt.dbl = 1;
        save1();
        ui(1);
        draw();
      };
      return [
        val(
          'How they are mixed',
          opt.dmix ? 'Mostly the ones close to your feet' : 'Every kind about equally often',
          opt.dmix ? 'Easy on the feet' : 'Evenly',
          set(() => {
            opt.dmix = opt.dmix ? 0 : 1;
          }),
        ),
        LAB_('Which ones'),
        ...PRN.map(([k, n], i) => ({
          h: k,
          s: n,
          v: (opt.dset >> i) & 1 ? '☑' : '☐',
          go: () =>
            opt.dset === 1 << i
              ? toast('One kind has to stay. Switch doubles off under Settings, Rules')
              : set(() => {
                  opt.dset ^= 1 << i;
                })(),
        })),
        {
          h: 'All kinds',
          s: 'Tick them all again',
          act: 1,
          go: set(() => {
            opt.dset = 63;
          }),
        },
      ];
    },
  });
  const dblL = (o) => ({
    h: 'Kinds of doubles',
    s: opt.dmix ? 'Mostly the ones close to your feet' : 'Every kind about equally often',
    v: opt.dbl ? PRN.filter((_, i) => (opt.dset >> i) & 1).length + ' of 6' : 'Off',
    go: () => go(dblS(o)),
  });
  /* the song at the chosen speed. Until the stretched sound is ready the plain one plays faster or slower, so you hear the change right away */
  const ready = (T) =>
    T.buf
      ? Promise.resolve(T.buf)
      : (T.wait ||= stretch(T.src0.buf, T.rate, () => T.src0.fast !== T).then((b) => {
          T.wait = null;
          if (b) T.buf = b;
          return b;
        }));
  let warmT;
  function slowUp(T) {
    clearTimeout(warmT);
    if (T && !T.buf)
      warmT = setTimeout(async () => {
        await ready(T);
        if (T.buf && run?.kind === 'prev' && run.song === T && B.src) {
          const o = B.src;
          run.src = 0;
          try {
            o.stop(ac.currentTime + 0.05);
          } catch {}
        }
      }, 320);
  }
  /* ---------- screens: one vertical list at a time. ▲ ▼ move, ▶ goes in, ◀ goes back ---------- */
  let tt;
  function toast(s, ms = 3500) {
    $('toast').textContent = s;
    $('toast').hidden = !s;
    clearTimeout(tt);
    if (ms) tt = setTimeout(() => ($('toast').hidden = true), ms);
  }
  const accent = () => document.documentElement.style.setProperty('--acc', GAMES[cur].acc),
    panel = (on) => {
      document.body.classList.toggle('playing', !on);
      document.body.classList.toggle('pads', !!opt.pads);
      $('esc').hidden = on;
    };
  const wrap = (i, n) => ((i % n) + n) % n,
    key = (g, k, df) => g.id + '.' + k + '.' + df + (df === 4 ? '.' + ownId(ownOf(typeof k === 'number' ? 't' + k : k)) : ''),
    btnName = (g) => (g.btn === 1 ? '1 button' : '4 buttons'),
    songLv = (g) => (g.free ? 1 : 3),
    save1 = () => save('opt', opt);
  const medal = (g, v) => (v === undefined ? '' : g.free ? (v < 0 ? '★★' : '★') : v >= 85 ? '★★' : v >= 60 ? '★' : '');
  const score = (g, k, df) => {
    const v = best[key(g, k, df)];
    return v === undefined ? '' : (g.free ? abs(v).toFixed(1) + ' s ' : v + '% ') + medal(g, v);
  };
  const quiet = () => {
    if (ac) {
      bus(1);
      if (ac.state === 'suspended') ac.resume().catch(() => {});
    }
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const any = (L) => L[Math.floor(Math.random() * L.length)];
  const nav = [],
    top1 = () => nav[nav.length - 1];
  let shown = null;
  const curIt = () => {
      const s = top1();
      return s && s.X ? s.X[s.i] : null;
    },
    curD = () => top1()?.d || curIt()?.d;
  function go(s) {
    $('q').blur();
    nav.push('qv' in s ? s : { i: 0, ...s });
    ui(1);
    draw();
    if (s.find && !coarse) {
      $('q').focus();
      clearTimeout(later);
    }
  }
  const coarse = matchMedia('(pointer:coarse)').matches;
  function leave() {
    if (nav.length > 1) {
      nav.pop();
      ui(2);
      draw();
    }
  }
  const ui = (k) => {
    if (!ac || ac.state !== 'running' || opt.sfx === 3) return;
    const t = ac.currentTime;
    k === 0
      ? (tone(620, t, 0.05, 0.07, 'triangle', 820), hiss(t, 0.02, 0.05, 5000))
      : k === 1
        ? (tone(520, t, 0.07, 0.1, 'triangle'), tone(780, t + 0.05, 0.12, 0.1, 'triangle'))
        : tone(480, t, 0.1, 0.09, 'triangle', 300);
  };
  let rowH = 66;
  const H = () => rowH,
    rowSize = () => {
      rowH = parseFloat(getComputedStyle($('win')).getPropertyValue('--row')) || 66;
    }; // how high a line is, the style sheet decides
  /* every page below the main menu starts with a line to go back. The cursor still begins on the first real choice.
   Not on a slider, and not where one of the choices already goes back */
  const rowI = (s = top1()) => s.i - (s.bk ? 1 : 0),
    pickAt = (s) => {
      if (s.pick && rowI(s) >= 0) s.pick(rowI(s));
    };
  function rowsOf(s) {
    const X = s.L();
    if (s.bk === undefined) {
      s.bk = nav.length > 1 && !s.vol && !s.over && !s.first && !X.some((x) => x.go === leave && /^(Back|No)/.test(x.h)) ? 1 : 0;
      s.i += s.bk;
    }
    if (s.bk) {
      const p = nav[nav.length - 2];
      X.unshift({ h: '◀ Back', s: p?.home ? 'Main menu' : p?.t || '', go: leave, act: 1, bk: 1 });
    }
    return X;
  }
  /* a song: a click chooses it, so that you can hear it. The next click takes it. Every other line goes at the first click */
  const isSong = (x) => !!(x.song || x.roll || x.d || (x.lv !== undefined && x.car === undefined));
  function draw() {
    // the list on the right, details of the chosen line on the left
    const s = top1();
    s.X = rowsOf(s);
    s.i = clamp(s.i, 0, s.X.length - 1);
    if (s.X[s.i]?.lab) s.i += s.i + 1 < s.X.length ? 1 : -1;
    pickAt(s);
    paused = false;
    if (mode !== 'levels') lock = now() + 0.12;
    mode = 'levels';
    panel(1);
    accent();
    $('win').classList.toggle('v', !!s.vol);
    $('side').classList.toggle('wide', !!s.wide);
    if (s.vol) showVol();
    $('ttl').textContent = s.t;
    $('sub').textContent = s.sub || '';
    const q = $('q');
    q.hidden = !s.find;
    if (s.find && shown !== s) {
      q.placeholder = s.find;
      q.setAttribute('aria-label', s.find);
      q.value = s.qv || '';
    }
    const l = $('list'),
      fresh = shown !== s;
    shown = s;
    if (l.children.length !== s.X.length || fresh)
      l.replaceChildren(
        ...s.X.map((_, i) => {
          const b = document.createElement('button');
          b.dataset.i = i;
          b.innerHTML =
            '<span><b></b><small></small><em hidden></em></span><i></i><svg class="nt" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><ellipse cx="6" cy="18" rx="3.2" ry="2.6"/><ellipse cx="17" cy="16" rx="3.2" ry="2.6"/></svg>';
          return b;
        }),
      );
    s.X.forEach((x, i) => {
      const b = l.children[i],
        [a, c, e] = b.firstChild.children;
      a.textContent = x.h;
      c.textContent = x.s || '';
      b.classList.toggle('lk', !!x.lock);
      b.classList.toggle('lab', !!x.lab);
      b.classList.toggle('add', !!x.add);
      e.hidden = x.vid === undefined || !opt.vid;
      if (!e.hidden) {
        e.dataset.v = x.vid;
        e.textContent = VID[x.vid];
      }
      const nt = isSong(x),
        r = b.children[1];
      b.classList.toggle('song', nt);
      b.classList.toggle('bk', !!x.bk);
      r.textContent =
        x.v !== undefined
          ? nt && x.v === '▶'
            ? ''
            : x.v
          : x.d
            ? score(GAMES[cur], x.d.key, curDf())
            : x.go && !x.act && !nt
              ? '▶'
              : '';
      r.style.fontSize = x.v === '☑' || x.v === '☐' ? '30px' : '';
    });
    clearTimeout(pvT);
    if (SOLO) vidLeg(s);
    document.body.classList.toggle('ask', !!s.first);
    if ($('toast').textContent.startsWith('Tap the top')) toast('');
    if (fresh) {
      roll.c = null;
      roll.hold = 0;
    }
    mark();
    if (document.activeElement === $('q')) clearTimeout(later);
    else preview();
  }
  /* one marker for the whole list. Its place follows from one number, the cursor, that glides to the chosen line. So nothing can go back and forth */
  const roll = { c: null, t: 0, n: 0 };
  let pvT;
  function rollTo(c, hold) {
    const l = $('list'),
      h = H(),
      w = $('win'),
      n = l.children.length;
    $('hl').style.transform = `translateY(${c * h}px)`;
    if (!hold) {
      const y = clamp(c * h + h / 2 - w.clientHeight / 2, 0, max(0, w.scrollHeight - w.clientHeight));
      if (abs(w.scrollTop - y) > 0.5) w.scrollTop = y;
    }
    for (let i = max(0, Math.floor(c) - 9); i < min(n, c + 10); i++) {
      const d = abs(i - c);
      l.children[i].style.setProperty('--x', (d < 1 ? 13.4 * d : min(40, 12 + d * d * 1.4)).toFixed(1) + 'px');
    }
  }
  function glide() {
    const s = top1(),
      t = now(),
      dt = min(0.05, t - roll.t);
    roll.t = t;
    if (!s?.X || roll.c === null || roll.c === s.i || mode !== 'levels') return;
    roll.c += (s.i - roll.c) * (1 - Math.exp(-dt * 24));
    if (abs(s.i - roll.c) < 0.012) roll.c = s.i;
    rollTo(roll.c, roll.hold);
  }
  function mark(quick) {
    land();
    rowSize();
    const s = top1(),
      n = s.X.length,
      same = roll.c === s.i;
    [...$('list').children].forEach((b, i) => b.setAttribute('aria-current', i === s.i));
    if (roll.c === null || abs(s.i - roll.c) > 6 || opt.calm) {
      roll.c = s.i;
      for (const b of $('list').children) b.style.setProperty('--x', '40px');
    }
    rollTo(roll.c, roll.hold || same);
    if (!quick) side(curIt());
    $('more').textContent =
      n > 8
        ? `${s.X.slice(0, s.i + 1).filter((x) => !x.lab && !x.bk).length} of ${s.X.filter((x) => !x.lab && !x.bk).length}`
        : '';
  }
  /* the marker goes first. The card and the music follow a moment later, when the cursor rests */
  function move(v) {
    const s = top1();
    if (ask) return;
    if (s.vol) return nudge(-5 * Math.sign(v));
    roll.hold = 0;
    do s.i = wrap(s.i + v, s.X.length);
    while (s.X[s.i].lab);
    ui(0);
    pickAt(s);
    mark(1);
    clearTimeout(pvT);
    pvT = setTimeout(() => {
      if (mode === 'levels' && top1() === s) {
        side(curIt());
        preview();
      }
    }, 150);
  }
  const enter = () => {
    const x = curIt();
    x?.go && x.go();
  };
  /* the card on the left */
  function side(x) {
    const s = top1(),
      g = GAMES[cur],
      el = $('side');
    let h = '',
      info = 0;
    if (s.vol);
    else if (s.card) h = s.card();
    else {
      const d = s.d || x?.d;
      if (x?.card) h = x.card();
      else if (d) {
        const k = trk?.sid === d.key;
        h = `<h2>${esc(d.t)}</h2><p>${esc(d.a)}</p><p class="dim">${[d.b ? Math.round(d.b) + ' beats a minute' : '', d.exact ? 'beat read from the file' : '', k || ear?.key === d.key ? '' : 'starts when you stop here'].filter(Boolean).join(', ')}</p>${k ? numbers(d) : ''}${bests(d.key)}${top1().hard && whereIs(d) ? `<p class="dim">Find it under: ${esc(whereIs(d))}</p>` : ''}${d.lic && !s.hard ? `<p class="dim">${esc(d.lic[0].toUpperCase() + d.lic.slice(1))}</p>` : ''}${s.hard ? '' : vidTxt(d)}`;
      } else if ((s.lv ?? x?.lv) !== undefined) {
        const i = s.lv ?? x.lv;
        h = `<h2>${esc(g.lv[i][0])}</h2><p>${Math.round(g.lv[i][4] * TEMPO[curDf()])} beats a minute, played by the page itself</p>${numbers(null, i)}${bests(i)}`;
      } else if (x?.info) ((info = 1), (h = `<h2>${esc(x.h)}</h2><p>${esc(x.info)}</p>`));
    }
    el.innerHTML = h;
    el.hidden = !h;
    el.classList.toggle('info', !!info);
  }
  const bests = (k) => {
    const g = GAMES[cur];
    return DN.some((_, i) => score(g, k, i)) && !top1().hard
      ? `<ul>${DN.map((n, i) => `<li${i === opt.diff ? ' class="on"' : ''}><span>${n}</span><b>${score(g, k, i) || 'not yet'}</b></li>`).join('')}</ul>`
      : '';
  };

  /* ---------- the menus ---------- */
  const homeCard = () => (SOLO ? '' : `<h2>${esc(GAMES[cur].name)}</h2><p>${esc(GAMES[cur].text)}</p>`);
  function home() {
    nav.length = 0;
    nav.push({
      i: 0,
      t: SOLO ? 'Scribble dog' : 'Four arrow arcade',
      sub: SOLO ? 'Take a doodled dog through a notebook, to any song' : 'Seven rhythm games for a dance pad',
      home: 1,
      L: () => [
        { h: SOLO ? 'Quick play' : 'Start', s: SOLO ? 'Play songs' : 'Pick a game', go: () => go(SOLO ? sources() : games()) },
        ...(SOLO
          ? [
              {
                h: 'Career',
                s: carNext() < 0 ? 'Every step done' : carN() || carOk(0) ? 'Next: ' + carNm(carNext()) : 'Start here',
                go: () => go(careerS()),
              },
            ]
          : []),
        ...(SOLO
          ? [
              { h: 'Practice', s: 'Eighths, doubles, footing and more', go: () => go(drillsS()) },
              { h: 'Tutorial', s: 'Learn all the moves', go: () => play(3, 'prac') },
              vidL(),
            ]
          : [
              {
                h: 'Random game',
                s: 'Any game, any song',
                go: () => {
                  cur = Math.floor(Math.random() * GAMES.length);
                  wild();
                },
              },
            ]),
        { h: 'Settings', s: 'Controls, failing, looks and sounds', go: () => go(settingsS()) },
        {
          h: 'Thanks',
          s: 'Everyone who made this possible',
          go: () => go({ t: 'Thank you', card: () => $('thx').innerHTML, L: () => [{ h: 'Back', go: leave, act: 1 }] }),
        },
      ],
    });
    draw();
  }
  const games = () => ({
    t: 'Pick a game',
    i: cur,
    pick: (i) => {
      if (i !== cur) {
        cur = i;
        accent();
      }
    },
    card: homeCard,
    L: () => GAMES.map((g) => ({ h: g.name, s: btnName(g) + ', ' + g.tag.toLowerCase(), go: () => go(sources()) })),
  });
  const songIt = (d, L) => ({ d, h: d.t, s: d.a + (d.b ? ', ' + Math.round(d.b) + ' bpm' : ''), go: () => pickSong(d, L) });
  let ctx = null; // the list the song came from, for Next song
  function pickSong(d, L) {
    ctx = { L: L || [d], d };
    if (drillOf()) return go(drillGo(d, undefined, () => start(d)));
    go({
      t: 'How hard?',
      hard: 1,
      sub: d.t + ' by ' + d.a,
      d,
      i: opt.diff,
      pick: (i) => {
        if (i < 5 && opt.diff !== i) {
          opt.diff = i;
          save1();
        }
      },
      L: () => [
        ...diffs(() => start(d), d.key, d),
        ownL(d.key, d.t, () => start(d), undefined, d),
        { h: 'Tap the beat', s: 'If the timing feels off', go: startTap },
        ...slidersL({ d }),
        dblL({ d }),
        { h: 'Look inside', s: 'See how the steps are made', go: () => openLab(d) },
      ],
    });
  }
  function pickLv(i) {
    ctx = { lv: i };
    if (drillOf()) return go(drillGo(null, i, () => play(i)));
    go({
      t: 'How hard?',
      hard: 1,
      sub: GAMES[cur].lv[i][0],
      lv: i,
      i: opt.diff,
      pick: (i) => {
        if (i < 5 && opt.diff !== i) {
          opt.diff = i;
          save1();
        }
      },
      L: () => [
        ...diffs(() => play(i), i),
        ownL('t' + i, GAMES[cur].lv[i][0], () => play(i), i),
        ...slidersL({ lv: i }),
        ...(SOLO ? [dblL({ lv: i })] : []),
        ...(SOLO ? [{ h: 'Look inside', s: 'See how the steps are made', go: () => openLab(null, i) }] : []),
      ],
    });
  }
  /* the chart in numbers, once the song is loaded */
  const stOf = (i, k, d) =>
    d ? (trk?.sid === d.key ? stats(GAMES[cur], songLv(GAMES[cur]), i, atSpeed(trk)) : null) : stats(GAMES[cur], k, i);
  const mmss = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  function numbers(d, lv) {
    const s = stOf(curDf(), lv, d);
    if (!s) return '';
    return statBox(s, max(4, s.peak, ...DN.map((_, i) => stOf(i, lv, d).peak)), d);
  }
  function statBox(s, top, d) {
    return `<dl><div><dt>Level</dt><dd>${Math.round(s.lvl)}</dd></div><div><dt>Presses</dt><dd>${s.presses}</dd></div><div><dt>Most in a second</dt><dd>${s.peak}</dd></div><div><dt>Average</dt><dd>${s.avg.toFixed(1)}</dd></div></dl>${statGraph(s, top)}<p class="dim">${mixT(s)}</p>${s.foot ? `<p class="dim">Footing: ${esc(s.foot.name.toLowerCase())}, ${s.foot.lvl.toFixed(1)} of 10${s.foot.n.cross ? `, legs crossed ${s.foot.n.cross} ${s.foot.n.cross > 1 ? 'times' : 'time'}` : ''}</p>` : ''}${s.real !== null ? `<p class="dim">${Math.floor(s.real * 100)}% of the presses land on a note in the file</p>` : ''}`;
  }
  const lvT = (q) => 'Level ' + Math.round(q.lvl);
  /* the kinds of notes in a chart, in words */
  const mixT = (q) => {
    const n = q.steps || 1,
      p = (v) => Math.round((100 * v) / n) + '%';
    return [
      p(q.nq[0]) + ' on the beat',
      q.nq[1] ? p(q.nq[1]) + ' eighths' : '',
      q.nq[2] ? p(q.nq[2]) + ' sixteenths' : '',
      q.nd ? p(q.nd) + ' doubles' : 'no doubles',
    ]
      .filter(Boolean)
      .join(', ');
  };
  const ownT = (o) =>
    `${OWNQ[o.q]}, ${o.a} a second, ${o.d ? OWND[o.d].toLowerCase() + ' doubles' : 'no doubles'}, ${FTN[o.f].toLowerCase()} footing`;
  /* steps of your own: which notes, how many, how many doubles, and what your feet have to do. Kept for each song */
  let ownK = null;
  const ownS = (k, name, f, lv, d) => ({
    t: 'My own steps',
    sub: name,
    ow: 1,
    card: () => `<h2>${esc(name)}</h2>${numbers(d, lv) || '<p>The numbers come when the song has loaded.</p>'}`,
    L: () => {
      ownK = k;
      const o = ownOf(k),
        c = (q, n) => () => {
          setOwn(k, { [q]: wrap(o[q] + 1, n) });
          ui(1);
          draw();
        };
      return [
        val('Notes', OWNQS[o.q], OWNQ[o.q], c('q', 6)),
        {
          h: 'How many',
          s: 'Steps a second, if the song has them',
          v: o.a + ' a second',
          go: () => go({ t: 'How many', sub: 'Steps a second', vol: 'own', d, lv, L: () => [{ h: 'Back', go: leave }] }),
        },
        val('Doubles', 'Two arrows at the same time', OWND[o.d], c('d', 5)),
        val('Footing', OWNFS[o.f], FTN[o.f], c('f', 3)),
        ...slidersL({ d, lv }),
        dblL({ d, lv }),
        {
          h: 'Play',
          s: name,
          go: () => {
            opt.diff = 4;
            save1();
            f();
          },
        },
        {
          h: 'Use this for every song',
          s: 'Songs that you have changed keep their own',
          act: 1,
          go: () => {
            const q = ownOf(k);
            owns.def = q;
            delete owns[k];
            save('own', owns);
            ui(1);
            draw();
            toast('Every song starts with these now');
          },
        },
        {
          h: 'Back to standard',
          s: ownT(OWN0),
          act: 1,
          go: () => {
            owns[k] = { ...OWN0 };
            save('own', owns);
            ui(1);
            draw();
          },
        },
      ];
    },
  });
  const ownL = (k, name, f, lv, d) => ({
    h: 'Change my own steps',
    s: ownT(ownOf(k)),
    go: () => {
      opt.diff = 4;
      save1();
      go(ownS(k, name, f, lv, d));
    },
  });
  const diffs = (f, k, d) =>
    DN.map((n, i) => {
      const q = stOf(i, k, d);
      return {
        h: n,
        s: q
          ? `${lvT(q)}. ${q.presses} presses, up to ${q.peak} a second`
          : ['Fewer presses', 'More presses', 'Busy', 'Every note it can find', 'You decide what comes'][i],
        v: score(GAMES[cur], k, i) || '▶',
        go: f,
      };
    });
  function start(d) {
    if (trk?.sid === d.key) return play(songLv(GAMES[cur]), 'play', trk);
    playWhen = d.key;
    toast('Loading ' + d.t + '…', 0);
    clearTimeout(later);
    loadSong(d);
  }
  /* the career: a page of chapters, and a page with the five steps of one chapter */
  const carDots = (c) =>
    [0, 1, 2, 3, 4].map((t) => (car.done[c * TIERS + t] ? '●' : car.skip[c * TIERS + t] ? '◐' : '○')).join('');
  const carCard = (i) => {
    const c = CAREER[i],
      g = GAMES[cur],
      q = stats(g, c.lv, c.df, undefined, i),
      nw = c.learn.filter((m) => !car.seen[m]);
    return `<h2>${esc(c.name)}</h2><p>${esc(DIFN[c.t])}. ${esc(c.what)}</p>${nw.length && !opt.noex ? `<p>New: ${esc(nw.map((m) => MOVN[m]).join(' and '))}. You learn it before the song starts.</p>` : ''}${statBox(q, max(4, q.peak))}${car.done[i] ? `<p>${stars(car.done[i])} Best: ${car.pct[i]}%</p>` : car.pct[i] ? `<p>Best try: ${car.pct[i]}%</p>` : ''}${c.safe ? '<p class="dim">You cannot fail this one.</p>' : ''}`;
  };
  const carRow = (i, h) => {
    const c = CAREER[i],
      q = stats(GAMES[cur], c.lv, c.df, undefined, i),
      open = carOpen(i);
    return {
      lv: c.lv,
      car: i,
      lock: !open,
      h: h || DIFN[c.t],
      s: `${GAMES[cur].lv[c.lv][0]}, ${pace(q.avg)}`,
      v: car.done[i] ? stars(car.done[i]) : !open ? 'Locked' : car.skip[i] ? 'Skipped' : '▶',
      card: () => carCard(i),
      go: () =>
        open
          ? carPlay(i)
          : toast(chOpen(c.ch) ? `First finish ${DIFN[c.t - 1]}` : `First finish ${carNm((c.ch - 1) * TIERS + PASS)}`),
    };
  };
  const careerS = () => ({
    t: 'Career',
    i: 0,
    L() {
      const n = carNext(),
        k = carN();
      this.sub = n < 0 ? 'You did every single step. What a dog!' : `${k} of ${CHAP.length} chapters`;
      const o = [];
      if (n >= 0) o.push({ ...carRow(n, k || carOk(0) ? 'Go on' : 'Start here'), s: carNm(n), v: '▶' });
      CHAP.forEach(([name, what], c) => {
        const p = PARTS.find((p) => p[0] === c);
        if (p) o.push(LAB_(p[1]));
        const i = c * TIERS,
          op = chOpen(c);
        let t = 0;
        while (t < TIERS - 1 && carOk(i + t)) t++;
        o.push({
          lv: CAREER[i + t].lv,
          car: i + t,
          lock: !op,
          h: `${c + 1}. ${name}`,
          s: what,
          v: op ? carDots(c) : 'Locked',
          card: () => carCard(i + t),
          go: () => (op ? go(chapS(c)) : toast(`First finish ${carNm(i - TIERS + PASS)}`)),
        });
      });
      return o.concat(slidersL({ lv: CAREER[max(0, n)].lv }), carResetL());
    },
  });
  /* start the career over. The marker that the old career was taken over stays, or it would open the same chapters again */
  const carAny = () => [car.done, car.pct, car.skip].some((l) => l.some(Boolean)) || Object.keys(car.seen).length > 0;
  function carReset() {
    car.done = [];
    car.pct = [];
    car.skip = [];
    car.seen = {};
    carTest = -1;
    carSave();
    for (const k in best) if (k.startsWith(ribbon.id + '.car2.')) delete best[k];
    save('best2', best);
  }
  const carResetL = () => ({
    h: 'Reset career',
    s: carAny() ? 'Start again from the first chapter' : 'Nothing to reset yet',
    act: 1,
    go: () =>
      carAny()
        ? go({
            t: 'Reset career?',
            sub: 'This cannot be undone',
            still: 1,
            L: () => [
              { h: 'No, keep it', s: 'Nothing changes', go: leave },
              {
                h: 'Yes, reset career',
                s: 'Chapters, stars and career scores are gone',
                act: 1,
                go: () => {
                  carReset();
                  ui(1);
                  nav.pop();
                  const t = top1();
                  if (t.t === 'Career') t.i = t.bk || 0;
                  draw();
                  toast('Career starts from the beginning again');
                },
              },
            ],
          })
        : toast('Nothing to reset yet'),
  });
  const chapS = (c) => {
    const i = c * TIERS;
    let t = 0;
    while (t < TIERS - 1 && carOk(i + t)) t++;
    return {
      t: CHAP[c][0],
      sub: CHAP[c][1],
      ch: c,
      i: t,
      L() {
        const o = [];
        for (let k = 0; k < TIERS; k++) {
          if (k === PASS + 1) o.push(LAB_('If you want more'));
          o.push(carRow(i + k));
        }
        if (!carOpen(i + PASS))
          o.push(LAB_('Too easy?'), {
            h: 'Skip to ' + DIFN[PASS].toLowerCase(),
            s: `With ${GOODP}% you may go on to the next chapter`,
            lv: CAREER[i + PASS].lv,
            car: i + PASS,
            card: () => carCard(i + PASS),
            go: () => carPlay(i + PASS, 1),
          });
        return o.concat(slidersL({ lv: CAREER[i].lv }));
      },
    };
  };
  const carPlay = (i, test) => {
    ctx = null;
    carTest = test ? i : -1;
    play(CAREER[i].lv, 'play', undefined, i);
  };
  const STYN = {
    swing: 'Swing',
    bossa: 'Bossa nova',
    latin: 'Latin',
    brk: 'Breakbeat',
    ska: 'Ska',
    lofi: 'Lo-fi',
    reggae: 'Reggae',
    funk: 'Funk',
    disco: 'Disco',
    chip: 'Chiptune',
    barn: 'Barn dance',
    march: 'March',
    box: 'Lullaby',
    synth: 'Synth',
    samba: 'Samba',
    house: 'House',
    rock: 'Rock',
    tech: 'Techno',
  };
  const levelsS = () => ({
    t: SOLO ? 'Built-in tunes' : 'Built-in levels',
    sub: SOLO ? '' : GAMES[cur].name,
    i: 1,
    L: () => [
      {
        h: 'Random',
        s: 'Any of these ' + GAMES[cur].lv.length,
        v: '▶',
        roll: () => Math.floor(Math.random() * GAMES[cur].lv.length),
        go() {
          pickLv(this.lv);
        },
      },
      ...GAMES[cur].lv.map((l, i) => ({
        lv: i,
        h: l[0],
        s: (SOLO ? STYN[l[1]] + ', ' : '') + Math.round(l[4] * TEMPO[curDf()]) + ' beats a minute',
        v: score(GAMES[cur], i, curDf()) || '▶',
        go: () => pickLv(i),
      })),
      ...(SOLO ? [] : [{ h: 'Practice', s: 'Learn the moves', go: () => play(GAMES[cur].free ? 0 : 3, 'prac') }]),
    ],
  });
  /* settings, in three short lists. Each can go back to how it came, after a question. Songs, scores and the career are never touched */
  const RESETS = {
    ctl: ['the controls', 'You may have to set up your mat again', ['off', 'pads']],
    rule: [
      'the rules',
      'Failing, speeds, zoom, spacing, doubles, timing, help',
      ['fail', 'spd', 'zoom', 'gap', 'dbl', 'dmix', 'dset', 'jump', 'foot', 'rate', 'tight', 'noex', 'help'],
    ],
    look: [
      'looks and sounds',
      'Effects, camera, opening, volume, sounds',
      ['calm', 'cam', 'drift', 'song', 'opn', 'vol', 'sfx', 'dogfx'],
    ],
  };
  const keysNew = () => Object.keys({ ...DEF, ...keys }).some((k) => keys[k] !== DEF[k]),
    moved = (g) =>
      RESETS[g][2].filter((k) => +(opt[k] || 0) !== +(OPT0[k] || 0)).length +
      (g === 'ctl' && (keysNew() || Object.keys(songOff).length) ? 1 : 0);
  function reset(gs) {
    for (const g of gs) {
      for (const k of RESETS[g][2]) opt[k] = OPT0[k];
      if (g === 'ctl') {
        keys = { ...DEF };
        saveKeys();
        for (const k in songOff) delete songOff[k];
        save('soff', songOff);
      }
    }
    save1();
    if (ac) finG.gain.setTargetAtTime(0.82 * volG(), ac.currentTime, 0.02);
    if (gs.includes('look') && run?.title) run.title = 0;
  }
  const askReset = (gs, name, what) => ({
    t: 'Reset?',
    sub: name[0].toUpperCase() + name.slice(1),
    L: () => [
      { h: 'No, keep it', s: 'Nothing changes', go: leave },
      {
        h: 'Yes, reset ' + name,
        s: what,
        act: 1,
        go: () => {
          reset(gs);
          ui(1);
          leave();
          toast('Done, ' + name + (/s$/.test(name) ? ' are' : ' is') + ' back to standard');
        },
      },
    ],
  });
  const resetL = (gs, name, what) => {
      const n = gs.reduce((a, g) => a + moved(g), 0);
      return {
        h: 'Reset ' + name,
        s: n ? 'Back to standard' : 'Everything is standard already',
        act: 1,
        go: () => (n ? go(askReset(gs, name, what)) : toast('Nothing to reset, everything is standard already')),
      };
    },
    resetG = (g) => resetL([g], RESETS[g][0], RESETS[g][1]);
  const cyc = (k, n) => () => {
      opt[k] = wrap((opt[k] || 0) + 1, n);
      save1();
      ui(1);
      draw();
    },
    flip = (k) => () => {
      opt[k] = !opt[k];
      save1();
      ui(1);
      draw();
    },
    on = (b) => (b ? 'On' : 'Off'),
    val = (h, s, v, go, info) => ({ h, s, v, go, info });
  const settingsS = () => ({
    t: 'Settings',
    L: () => [
      { h: 'Controls', s: 'Buttons, timing', go: () => go(ctlS()) },
      { h: 'Rules', s: 'Failing, speed, spacing', go: () => go(ruleS()) },
      { h: 'Looks and sounds', s: 'Camera, effects, sounds of the presses, full screen', go: () => go(lookS()) },
      ...(SOLO ? [vidL(), { h: 'Song lab', s: 'Debug: see the beats and why there is a step', go: () => openLab() }] : []),
      resetL(['ctl', 'rule', 'look'], 'all settings', 'Songs, scores and Career stay'),
      ...(SOLO ? [carResetL()] : []),
    ],
  });
  const ctlS = () => ({
    t: 'Controls',
    sub: 'Settings',
    card: () =>
      gpBlocked
        ? '<h2>Controllers</h2><p>This page may not read controllers here. Set yours to its keyboard mode, or use the downloaded game.</p>'
        : '',
    L: () => [
      { h: 'Buttons', s: 'See and change every button', go: () => go(keysS()) },
      { h: 'Set up the arrows quickly', s: 'Press the four arrows one after another', go: startMap },
      { h: 'Calibrate the timing', s: 'Press along with a beat', go: startCal },
      { h: 'Timing by hand', s: 'Shift it bit by bit', v: opt.off + ' ms', go: () => go(offS()) },
      val(
        'Arrow buttons on the screen',
        opt.pads ? 'You get four buttons while you play' : 'You tap the sides of the screen',
        on(opt.pads),
        cyc('pads', 2),
      ),
      resetG('ctl'),
    ],
  });
  const keysS = () => ({
    t: 'Buttons',
    sub: 'Controls',
    card: () => {
      const a = ACTS[rowI()];
      return rowI() < 0
        ? ''
        : a
          ? `<h2>${esc(a[1])}</h2><p>${
              of(a[0])
                .map((k) => esc(keyN(k)))
                .join('<br>') || 'No button yet'
            }</p>`
          : '<h2>Standard buttons</h2><p>Undo all changes.</p>';
    },
    L: () => [
      ...ACTS.map(([a, n]) => ({ h: n, s: of(a).map(keyN).join(', ') || 'No button yet', go: () => go(keyS(a)) })),
      {
        h: 'Standard buttons',
        s: 'Undo all changes',
        act: 1,
        go: () => {
          keys = { ...DEF };
          saveKeys();
          ui(1);
          draw();
          toast('The standard buttons are back');
        },
      },
    ],
  });
  const keyS = (a) => ({
    t: ACTN[a],
    sub: 'Buttons',
    card: () =>
      ask
        ? `<h2>${esc(ACTN[a])}</h2><p>Press the button you want on your keyboard, controller or mat. Esc changes nothing.</p>`
        : '',
    L: () =>
      ask
        ? [{ h: 'Waiting for a button', s: 'Esc to stop', act: 1, go: () => {} }]
        : [
            { h: 'Add a button', s: 'Next to the ones below', act: 1, go: () => listen(a) },
            { h: 'Use one button only', s: 'Replaces the ones below', act: 1, go: () => listen(a, 1) },
            ...of(a).map((k) => ({
              h: keyN(k),
              s: 'Remove',
              v: '✕',
              go: () => {
                if (k === 'Escape') return toast('Esc always goes back, so you can never get stuck');
                if ('UDLR'.includes(a) && of(a).length === 1)
                  return toast('This is the only button for ' + ACTN[a] + '. Add another one first.');
                delete keys[k];
                saveKeys();
                ui(1);
                draw();
              },
            })),
          ],
  });

  const volS = () => ({ t: 'Volume', sub: 'Looks and sounds', vol: 'vol', L: () => [{ h: 'Back', go: leave }] });
  function setVol(d, abs1) {
    opt.vol = clamp(abs1 ?? (opt.vol ?? 100) + d, 0, 100);
    save1();
    if (ac) finG.gain.setTargetAtTime(0.82 * volG(), ac.currentTime, 0.02);
    showVol();
    ui(0);
    if (!top1()?.vol) toast('Volume ' + opt.vol + '%', 1200);
  }
  /* one slider for the volume, the song speed and the number of steps */
  const auto = (k, lo, x) => ({
    get: () => opt[k] || lo,
    set: (v) => {
      opt[k] = v > lo ? v : 0;
      save1();
      follow();
    },
    f: (v) => (v > lo ? v + '%' : 'Auto'),
    lo,
    ...x,
  });
  /* a slider moved: the scene behind it follows */
  function follow() {
    if (run && run.g === ribbon && mode === 'levels') {
      const p = runPx();
      run.s.px = p || run.s.apx || run.s.px;
    }
  }
  let slT;
  const SLD = {
    spd: auto('spd', 50, { hi: 240, st: 10, n: 'Run speed', up: 'faster', dn: 'slower' }),
    zoom: auto('zoom', 45, { hi: 100, st: 5, n: 'Zoom', up: 'closer', dn: 'further' }),
    vol: {
      lo: 0,
      hi: 100,
      st: 5,
      n: 'Volume',
      get: () => opt.vol ?? 100,
      set: (v) => setVol(0, v),
      f: (v) => v + '%',
      up: 'louder',
      dn: 'quieter',
    },
    rate: {
      lo: 50,
      hi: 150,
      st: 5,
      n: 'Song speed',
      get: () => opt.rate || 100,
      set: (v) => {
        opt.rate = v;
        save1();
        clearTimeout(slT);
        slT = setTimeout(() => {
          if (mode === 'levels' && top1()?.vol === 'rate') preview();
        }, 140);
      },
      f: (v) => v + '%',
      up: 'faster',
      dn: 'slower',
    },
    own: {
      lo: 0.5,
      hi: 6,
      st: 0.25,
      n: 'Steps a second',
      get: () => ownOf(ownK).a,
      set: (v) => setOwn(ownK, { a: v }),
      f: (v) => v,
      up: 'more',
      dn: 'fewer',
    },
  };
  const sld = () => SLD[top1()?.vol],
    slide = (v) => {
      const s = sld();
      s.set(clamp(Math.round(v / s.st) * s.st, s.lo, s.hi));
      showVol();
      ui(0);
    },
    nudge = (d) => {
      const s = sld();
      slide(s.get() + Math.sign(d) * s.st);
    },
    grab = (f) => {
      const s = sld();
      slide(s.lo + (s.hi - s.lo) * clamp(f));
    };
  function showVol() {
    const s = sld() || SLD.vol,
      v = s.get();
    $('vfill').style.height = (100 * (v - s.lo)) / (s.hi - s.lo) + '%';
    $('vnum').textContent = s.f(v);
    $('vbar').setAttribute('aria-valuenow', v);
    $('vbar').setAttribute('aria-label', s.n);
    $('vup1').textContent = '▲ ' + s.up;
    $('vdn1').textContent = '▼ ' + s.dn;
  }
  const nud = (v) => () => {
    opt.off = clamp(opt.off + v, -150, 250);
    save1();
    ui(0);
    draw();
  };
  const offS = () => ({
    t: 'Timing: ' + opt.off + ' ms',
    sub: 'Controls',
    L() {
      this.t = 'Timing: ' + opt.off + ' ms';
      $('ttl').textContent = this.t;
      return [
        { h: 'I am called late', s: 'Move it 5 ms', act: 1, v: '+5', go: nud(5) },
        { h: 'I am called early', s: 'Move it 5 ms', act: 1, v: '−5', go: nud(-5) },
        {
          h: 'Back to zero',
          act: 1,
          go: () => {
            opt.off = 0;
            save1();
            draw();
          },
        },
      ];
    },
  });
  const ruleS = () => ({
    t: 'Rules',
    sub: 'Settings',
    L: () => [
      val(
        'Failing',
        [
          'An empty life bar ends the song',
          'Only if the life bar is empty when the song ends',
          'You always pass, there is no life bar',
          'An empty life bar is a fail, but you play on',
        ][opt.fail],
        FAILN[opt.fail],
        () => {
          opt.fail = [3, 2, 0, 1][opt.fail];
          save1();
          ui(1);
          draw();
        },
      ),
      ...(SOLO
        ? [
            runL({ lv: 1 }),
            zoomL({ lv: 1 }),
            val(
              'Space between notes',
              opt.gap ? 'At least ' + GAP[opt.gap] + ' seconds' : 'Set by the difficulty',
              GPN[opt.gap],
              cyc('gap', 5),
            ),
            val('Doubles', opt.dbl ? 'Sometimes both arrows at once' : 'One arrow at a time', on(opt.dbl), cyc('dbl', 2)),
            ...(opt.dbl
              ? [
                  dblL(),
                  val(
                    'Pressing doubles',
                    opt.jump ? 'You have to press both arrows' : 'One of the two is enough',
                    opt.jump ? 'Both' : 'One',
                    flip('jump'),
                  ),
                ]
              : []),
          ]
        : []),
      val(
        'Footing',
        opt.foot ? OWNFS[opt.foot - 1] : 'Easy at first, trickier in harder songs',
        opt.foot ? FTN[opt.foot - 1] : 'Auto',
        cyc('foot', 4),
      ),
      speedL({ lv: 1 }),
      val(
        'Timing',
        (([a, b, c]) => `Perfect ${a}, Great ${b}, Good ${c} ms`)(win().map((v) => Math.round(v * 1000))),
        WINN[opt.tight || 0],
        cyc('tight', 4),
      ),
      val(
        'Explain new moves',
        opt.noex ? 'Career goes straight into the song too' : 'In Career, before a song with a new move',
        on(!opt.noex),
        flip('noex'),
      ),
      val('Show the arrows', opt.help ? 'Always, below the game' : 'Only while learning', on(opt.help), flip('help')),
      resetG('rule'),
    ],
  });
  const lookS = () => ({
    t: 'Looks and sounds',
    sub: 'Settings',
    L: () => [
      val(
        'Effects',
        opt.calm ? 'Gentle, no shaking or flashing' : SOLO ? 'The page goes wild when you do well' : 'Shake, sparks and punch',
        opt.calm ? 'Calm' : 'Full',
        cyc('calm', 2),
      ),
      val(
        'Camera',
        ['The page lies still', 'Leans a little with each part of the song', 'Swings right into the page, like Vib-Ribbon'][
          opt.cam
        ],
        CAMN[opt.cam],
        cyc('cam', 3),
      ),
      val(
        'Slow turn',
        opt.calm ? 'Needs full effects' : 'The view keeps turning a little around the dog',
        on(opt.drift),
        cyc('drift', 2),
      ),
      val('Title song', 'The dog sings on the first screen', opt.song === 0 ? 'Off' : 'On', () => {
        cyc('song', 2)();
        preview();
      }),
      val('Opening', 'How the first screen begins', opt.opn ? OPEN[opt.opn - 1].name : 'Random', () => {
        cyc('opn', OPEN.length + 1)();
        if (run?.title) run.title = 0;
        preview();
      }),
      { h: 'Volume', s: 'Music and sounds together', v: (opt.vol ?? 100) + '%', go: () => go(volS()) },
      val('Press sounds', 'What you hear on every press', SFXN[opt.sfx || 0], () => {
        cyc('sfx', 4)();
        demoSfx();
      }),
      val('Dog sounds', 'Bark, pop, jump and dig', on(opt.dogfx), () => {
        cyc('dogfx', 2)();
        if (opt.dogfx && ac) DOGFX.yap(ac.currentTime + 0.05);
      }),
      { h: 'Full screen', s: 'Or press F', act: 1, go: () => act('full') },
      resetG('look'),
    ],
  });
  /* the beats of the calibration are planned ahead, so leaving it has to cut them. The menu then starts its own music again */
  const offStage = () => {
      if (ac) bus(1);
      run = null;
    },
    settings = () => draw(),
    levels = () => draw(),
    menu = () => home();

  /* ---------- loading songs ---------- */
  const bytes = {},
    found = {};
  let trk = null,
    job = 0,
    later;
  let abortF = null;
  async function fetchBytes(d) {
    if (d.file) return d.file.arrayBuffer();
    if (bytes[d.key]) return bytes[d.key].slice(0);
    if (d.folder && DISK && !d.far) throw 6;
    const t9 = now();
    let b,
      next = 2e5;
    if (d.js) b = await viaScript(d);
    else {
      abortF = new AbortController();
      const r = await fetch(d.url, { signal: abortF.signal }).catch(() => {
        throw 4;
      });
      if (!r.ok) throw 4;
      const n = +r.headers.get('Content-Length') || 0,
        rd = r.body.getReader(),
        p = [];
      let got = 0;
      for (;;) {
        const { done, value } = await rd.read().catch(() => {
          throw 4;
        });
        if (done) break;
        p.push(value);
        got += value.length;
        if (got > 6e7) throw 5;
        if (got > next && !d.mod && !MIDI.test(d.url) && n !== got && now() - t9 > 0.15) {
          next = got * 3.5;
          new Blob(p)
            .arrayBuffer()
            .then((x) => ac.decodeAudioData(x))
            .then(
              (x) => x.duration > 1 && want === d.key && busyK === d.key && !ear?.full && hearAll(d.key, x, 1),
              () => {},
            );
        } // the first part can be heard while the rest comes in
        if (d.key === want && ear?.key !== d.key)
          toast(
            'Loading ' + d.t + (n && n >= got ? ' ' + Math.round((100 * got) / n) + '%' : ' ' + (got / 1e6).toFixed(1) + ' MB'),
            0,
          );
      }
      b = await new Blob(p).arrayBuffer();
    }
    {
      bytes[d.key] = b;
      kept.push(d.key);
      while (kept.length > 10) delete bytes[kept.shift()];
    }
    return b.slice(0);
  }
  const kept = [];
  let want = null,
    playWhen = null,
    busyK = null;
  const ERR = {
    1: 'I could not find a steady beat in that song.',
    3: 'That tune is too short to play.',
    4: 'That song did not arrive. Check the internet connection, or pick another one.',
    5: 'That file is too big.',
    6: 'A page that was opened with a double click may not read this file by itself. Pick “Add your own songs” first, and there the folder “songs”.',
  };
  /* long jobs in short bites, so that the walk never stops */
  const breath = () =>
    new Promise((r) => {
      const z = setTimeout(r, 120);
      requestAnimationFrame(() => {
        clearTimeout(z);
        setTimeout(r);
      });
    });
  async function calmly(n, f) {
    for (let a = 0; a < n;) {
      const t = now();
      do {
        f(a, min(n, a + 65536));
        a += 65536;
      } while (a < n && now() - t < 0.004);
      await breath();
    }
  }
  async function loadSong(d, again) {
    // fetch and decode here, everything heavy in the worker, then preview it
    want = d.key;
    if (trk?.sid === d.key) return trk;
    if (busyK === d.key && !again) return;
    busyK = d.key;
    const me = ++job,
      gone = () => me !== job;
    audio();
    eng.stop();
    abortF?.abort();
    abortF = null;
    const say = (s) => {
      if (!gone() && (ear?.key !== d.key || playWhen === d.key)) toast(s, 0);
    };
    try {
      say('Fetching ' + d.t + '…');
      const raw = await fetchBytes(d);
      if (gone()) return;
      const nm = d.file?.name || '',
        H = new Uint8Array(raw, 0, min(4, raw.byteLength)),
        midi = MIDI.test(nm) || String.fromCharCode(...H) === 'MThd',
        mod = !midi && (d.mod || TRACK.test(nm)),
        known = found[d.key];
      let buf, o;
      const prog = (p) => say(p === 'beat' ? 'Finding the beat…' : 'Playing the notes… ' + Math.round(p * 100) + '%');
      if (midi || mod) {
        say('Playing the notes…');
        o = await eng.load(
          { key: d.key, kind: midi ? 'midi' : 'mod', raw, sr: ac.sampleRate, known: !!known },
          [raw],
          prog,
          (l, r, at) => {
            if (!gone()) hearPart(d.key, l, r, at, ac.sampleRate);
          },
        );
        if (!o || gone()) return;
        buf = ac.createBuffer(2, o.l.length, ac.sampleRate);
        for (const [i, x] of [o.l, o.r].entries()) await calmly(x.length, (a, z) => buf.copyToChannel(x.subarray(a, z), i, a));
        if (gone()) return;
      } else {
        say('Unpacking…');
        if (ear?.key !== d.key && raw.byteLength > 6e5 && mayHear(d.key)) {
          const x = await ac.decodeAudioData(raw.slice(0, 25e4)).catch(() => null);
          if (gone()) return;
          if (x && x.duration > 1) hearAll(d.key, x, 1);
        } // unpacking all of it takes a second, the first bit does not
        buf = await ac.decodeAudioData(raw);
        if (gone()) return;
        hearAll(d.key, buf);
        if (ear?.key === d.key) ear.full = 1;
        if (!known) {
          const ch = [];
          for (let i = 0; i < min(2, buf.numberOfChannels); i++) {
            const x = buf.getChannelData(i),
              y = new Float32Array(x.length);
            await calmly(x.length, (a, z) => y.set(x.subarray(a, z), a));
            ch.push(y);
          }
          if (gone()) return;
          o = await eng.load(
            { key: d.key, kind: 'pcm', ch, sr: buf.sampleRate },
            ch.map((c) => c.buffer),
            prog,
          );
          if (!o || gone()) return;
        }
      }
      const a = (found[d.key] = known || o.a);
      if (midi || mod) hearAll(d.key, buf);
      busyK = null;
      if (d.rnd) {
        d.rnd = 0;
        if (o?.title) d.t = o.title.slice(0, 40);
        if (o?.artist) d.a = o.artist.slice(0, 40);
      }
      d.len = buf.duration;
      d.b = a.bpm;
      d.exact = a.exact;
      trk = { ...a, buf, sid: d.key, name: d.t, artist: d.a, lic: d.lic, link: d.link, own: !!d.file && !d.folder };
      heard(d);
      toast(a.conf < 0.5 && !a.exact ? 'I am not sure about the beat here. If it feels off, use Tap the beat' : '', 5000);
      if (mode === 'levels' && curD()?.key === d.key) {
        if (playWhen !== d.key) {
          await breath();
          if (gone() && want !== d.key) return trk;
          const w = trk;
          newRun(GAMES[cur], songLv(GAMES[cur]), curDf(), 'stat', atSpeed(trk));
          await breath();
          if (trk === w) stOf(curDf(), undefined, d);
          await breath();
          if (trk !== w || mode !== 'levels' || curD()?.key !== d.key) return trk;
        }
        if (playWhen === d.key) {
          playWhen = null;
          return play(songLv(GAMES[cur]), 'play', trk);
        }
        draw();
      }
      return trk;
    } catch (e) {
      if (me === job) {
        if (e === 'redo' && !again) return loadSong(d, 1);
        busyK = null;
        if (d.rnd > 1 && ac) {
          const id = 33000 + Math.floor(Math.random() * 179000),
            n = arch(id, d.t, 'Number ' + id);
          Object.assign(d, n, { rnd: d.rnd - 1 });
          if (mode === 'levels') draw();
          return loadSong(d);
        }
        playWhen = null;
        toast(ERR[e] || 'That file could not be opened as music. Try MP3, WAV, OGG, FLAC, MIDI or a tracker file.', 6000);
      }
    }
  }
  const isMusic = (f) =>
    /^audio\//.test(f.type) ||
    /\.(mp3|wav|ogg|oga|opus|m4a|aac|flac|webm|mp4)$/i.test(f.name) ||
    TRACK.test(f.name) ||
    MIDI.test(f.name);
  function addSongs(fs) {
    const l = fs.filter(isMusic).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    if (!l.length) return toast('No music in there. MP3, WAV, OGG, FLAC, MIDI and tracker files work.', 5000);
    let one,
      home1 = 0;
    const tops = new Set();
    for (const f of l) {
      const k = [...INC, ...NOTES, ...TUNES, ...EXTRA].find((x) => x.folder === f.name);
      if (k) {
        k.file = f;
        k.far = 0;
        home1++;
        continue;
      }
      const dir = (f.webkitRelativePath || f.rel || '').split('/').slice(0, -1),
        pa = dir.join('/');
      let key = 'own-' + f.name;
      const m0 = mine.find((m) => m.key === key);
      if (m0 && dirOf(m0).join('/') !== pa) key = 'own-' + pa + '/' + f.name;
      const d = {
          key,
          t: f.name.replace(/\.[^.]+$/, '').slice(0, 60),
          a: dir[dir.length - 1] || 'Your music',
          c: pa,
          dir,
          file: f,
        },
        i = mine.findIndex((m) => m.key === d.key);
      i < 0 ? mine.push(d) : (mine[i] = d);
      delete found[d.key];
      delete bytes[d.key];
      if (trk?.sid === d.key) trk = null;
      tops.add(dir[0] || '');
      one = d;
    }
    if (home1 && !one) {
      toast(home1 + ' default songs are ready now');
      return mode === 'levels' ? draw() : 0;
    }
    if (lab) return labSong(one);
    wiz = calb = tap = null;
    audio();
    if (nav.length < 2 && !SOLO) go(games());
    while (nav.length > 1 && !['Choose the music', 'Pick a game'].includes(top1().t)) nav.pop();
    if (top1().home) go(sources());
    if (top1().t === 'Pick a game') go(sources());
    go(mineS());
    if (tops.size === 1 && ![...tops].includes('') && l.length > 1) go(mineS([...tops]));
    if (l.length === 1) pickSong(one, mine);
    else toast(l.length + ' songs added');
  }
  $('file').onchange = $('dir').onchange = (e) => {
    const f = [...e.target.files];
    e.target.value = '';
    if (f.length) addSongs(f);
  };
  const walk = async (e) => {
    if (e.isFile) {
      const f = await new Promise((r, j) => e.file(r, j)).catch(() => null);
      if (!f) return [];
      f.rel = e.fullPath.replace(/^\//, '');
      return [f];
    }
    const rd = e.createReader(),
      o = [];
    for (;;) {
      const l = await new Promise((r) => rd.readEntries(r, () => r([])));
      if (!l.length) break;
      for (const x of l) o.push(...(await walk(x)));
    }
    return o;
  };
  let dragT;
  const hasFile = (e) => [...(e.dataTransfer?.types || [])].includes('Files'),
    dropUI = (on) => {
      clearTimeout(dragT);
      $('drop').hidden = !on;
      if (on) dragT = setTimeout(() => dropUI(false), 700);
    }; // dragover repeats while hovering, so silence means it left
  for (const k of ['dragenter', 'dragover'])
    addEventListener(k, (e) => {
      if (!hasFile(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      dropUI(true);
    });
  addEventListener('drop', async (e) => {
    if (!hasFile(e)) return;
    e.preventDefault();
    dropUI(false);
    const it = [...e.dataTransfer.items].map((i) => i.webkitGetAsEntry?.()).filter(Boolean),
      fs = [...e.dataTransfer.files];
    addSongs(it.some((x) => x.isDirectory) ? (await Promise.all(it.map(walk))).flat() : fs);
  });

  /* the scene plays itself to the chosen song */
  /* does the preview still show the steps that would be played? */
  const stale = (r) => {
    const f = curDf();
    return (
      r.df !== f ||
      (r.car === undefined && !r.title && f !== 5 && r.dk !== opt.dmix + '.' + opt.dset) ||
      (!r.song && r.car === undefined && !r.title && r.rate !== rateNow()) ||
      (f > 3 && r.oid !== JSON.stringify(f === 5 ? drillR(drillOf()) : ownOf(ownKey(r.song, r.lv))))
    );
  };
  let pvN = 0;
  function preview() {
    const g = GAMES[cur],
      s = top1(),
      d = curD(),
      cr = curIt()?.car,
      lv = s.lv ?? curIt()?.lv,
      live = ac && ac.state === 'running',
      T0 = d && trk?.sid === d.key ? trk : null,
      t = T0 && (s.hard || s.vol || s.ow) ? atSpeed(T0) : T0,
      E = d && ear?.key === d.key ? ear : null,
      ok = live && (t || lv !== undefined),
      ok1 = live,
      me = ++pvN,
      goes =
        mode === 'levels' &&
        run &&
        !run.title &&
        !run.dead &&
        !(s.over || s.still) &&
        ((run.kind === 'prev' && beat(run) < run.end) || (run.demo && !!ear && ear.key !== d?.key));
    clearTimeout(later);
    document.body.classList.toggle('home', !!s.home);
    if (SOLO && !d && lv === undefined && !(s.over || s.still)) {
      // no song chosen here: the title song goes on
      // a song that plays stays on while you look through the lists
      if (choosing() && ok1 && run?.kind === 'prev' && !run.title && beat(run) < run.end) {
        job++;
        abortF?.abort();
        busyK = null;
        return;
      }
      const on = titleMusic();
      if (!run?.title || (run.kind === 'prev') !== on) {
        if (ac) bus(1);
        const n = titleRun(on);
        run = carry(n);
      }
      job++;
      abortF?.abort();
      busyK = null;
      return;
    }
    if (
      ok &&
      run?.kind === 'prev' &&
      !run.title &&
      (t ? run.song === t : !run.song && run.lv === lv) &&
      (t || (run.car === cr && (cr !== undefined || !stale(run))))
    ) {
      // this song is on already: let it play
      if (t && stale(run)) {
        const o = run,
          n = newRun(g, o.lv, curDf(), 'prev', t),
          px1 = n.s.px;
        run = o;
        n.t0 = o.t0;
        n.step = o.step;
        n.src = o.src;
        n.mh = o.mh;
        n.s = { ...o.s, px: px1, pz: 0, apx: n.s.apx };
        n.sb = o.sb;
        extend(n, o);
        n.ci = n.cues.length;
        run = n;
      }
      return queue();
    }
    if (!ok && live && goes) return queue(); // the walk and its music go on until the next song is there
    if (!ok && run?.demo) {
      hush(run);
      if (ac && !E) bus(1);
      if (!(s.over || s.still)) {
        run.mh = 0.22;
        run.dmg = 0;
      }
      queue();
      return;
    }
    const o = run,
      n = newRun(g, lv ?? songLv(g), curDf(), ok ? 'prev' : 'demo', ok && t ? t : undefined, cr);
    n.mh = 0.22;
    if (ok && !t && (goes || (o?.demo && !o.dead && mode === 'levels' && !(s.over || s.still)))) {
      const k = band(n.mus, n.spb);
      if (k.parts.length) n.bk = k;
      else if (!k.bad) {
        if (o.title && o.kind === 'prev') {
          hush(o);
          bus(1, 0.16);
        }
        k.first.then(() => {
          if (me === pvN && mode === 'levels') preview();
        });
        return queue();
      }
    }
    if (ac && ok) bus(0.75, E || !goes ? 0.03 : 0.16);
    run = n;
    if (ok) {
      if (!goes) {
        coff = null;
        frozen = ac.currentTime;
      }
      let from = run.main + (t ? 32 : 0);
      const w0 =
        o?.kind === 'prev' && !o.title && (t ? o.song && (o.song.src0 || o.song) === T0 : !o.song && o.lv === run.lv)
          ? beat(o)
          : 0;
      if (w0 > from - 32 && (t || band.has(n.mus, n.spb))) from = Math.ceil(w0);
      if (t) slowUp(t.src0 ? t : null);
      run.t0 = ac.currentTime + 0.12 - tOf(run, from);
      if (t && E && !w0 && !t.src0) {
        run.t0 = E.t0 - run.main * run.spb + t.bt[0];
        from = max(0, Math.ceil(bOf(run, ac.currentTime + 0.05 - run.t0) * 4) / 4);
      }
      run.step = from * 4;
      run.from0 = from;
      if (!t && run.bk?.parts.length) run.shown = 1;
      run.notes = run.notes.filter((n) => n.b >= from);
      run.ci = run.cues.length;
    }
    run = o;
    carry(n);
    run = n;
    queue();
    function queue() {
      if (d && !t) {
        want = d.key;
        if (busyK === want) return;
        job++;
        abortF?.abort();
        busyK = null;
        later = setTimeout(() => loadSong(d), d.far ? 300 : 120);
      } else if (!d) {
        job++;
        abortF?.abort();
        busyK = null;
      }
    }
  }
  async function play(lv, kind = 'play', song, car1) {
    clearTimeout(pvT);
    paused = false;
    audio();
    song = atSpeed(song);
    if (ac.state !== 'running') await Promise.race([ac.resume().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
    if (ac.state !== 'running') {
      toast('Click the page once or press a key to switch the sound on, then play', 6000);
      return;
    }
    if (song && !song.buf) {
      toast('Getting the song ready at ' + opt.rate + '%…', 0);
      const j = job;
      await new Promise((q) => setTimeout(q, 30));
      await ready(song);
      toast('');
      if (j !== job) return;
    }
    accent();
    clearTimeout(later);
    const r = newRun(GAMES[cur], lv, kind === 'prac' ? opt.diff % 4 : curDf(), kind, song, car1);
    if (!song) {
      const j = job,
        o = run;
      r.les ? (r.lp = band(r.mus, r.spb, 1)) : (r.bk = band(r.mus, r.spb));
      await Promise.race([(r.lp || r.bk).first, new Promise((q) => setTimeout(q, 4000))]);
      if (j !== job || (run !== o && mode === 'play')) return;
    }
    bus(1);
    r.t0 = ac.currentTime + 0.3;
    frozen = ac.currentTime;
    coff = null;
    run = r;
    mode = 'play';
    panel(0);
    if (coarse && !opt.pads && !load('taphint', 0)) {
      save('taphint', 1);
      setTimeout(() => {
        if (mode === 'play') toast('Tap the top, bottom, left or right side of the screen', 6000);
      }, 300);
    }
    $('esc').textContent = document.body.classList.contains('touch') ? 'Menu' : 'Menu (Esc)';
    toast('');
  }
  function skip(r) {
    if (!r.les) return;
    const b = beat(r);
    if (r.kind === 'prac') return levels();
    r.les = null;
    r.notes = [];
    r.cues = [];
    r.ci = 0;
    r.s = {};
    r.last = -1;
    r.streak = 0;
    r.g.init && r.g.init(r);
    learned(r);
    r.cap = 'Here we go. No arrows now: watch and listen';
    r.sub = '';
    stage(r, Math.ceil((b + 1) / 4) * 4 + 4);
  }

  /* ---------- results ---------- */
  function finish(r) {
    const g = r.g,
      sng = r.song,
      tot = g.free ? r.p + r.m : max(1, r.total),
      failed = !!(r.dead || r.broke),
      raw = (g.free ? r.p / tot : earned(r)) * 100,
      pct = Math.floor(raw * 100) / 100,
      kk = r.cs ? g.id + '.car2.' + r.car : key(g, sng ? sng.sid : r.lv, r.df),
      lvN = r.cs ? carNm(r.car) : dfN(r);
    const gr = failed ? 'F' : raw >= 100 ? 'AAA' : raw >= 93 ? 'AA' : raw >= 85 ? 'A' : raw >= 75 ? 'B' : raw >= 60 ? 'C' : 'D';
    mode = 'over';
    bus(1);
    let T = null,
      fin = 0,
      tl = '',
      verdict = '',
      line = '',
      graph = '';
    const old = best[kk],
      title = sng ? sng.name : g.lv[r.lv][0];
    let rec = false;
    if (g.free) {
      const t = r.s.time,
        won = t < r.s.rv;
      if (!failed && !sng) {
        rec = old === undefined || t < abs(old);
        if (rec) best[kk] = won ? -t : t;
      }
      verdict = failed ? 'Failed' : won ? 'You beat the tortoise' : 'The tortoise wins';
      line = `${title}, ${DN[r.df]}. ${failed ? Math.round(r.s.x) + ' of ' + r.s.len + ' m' : r.s.len + ' m in ' + t.toFixed(1) + ' s, the tortoise took ' + r.s.rv.toFixed(1) + ' s'}.`;
    } else {
      if (!failed && r.rate >= 1) {
        rec = old === undefined || pct > old;
        if (rec) best[kk] = Math.floor(pct);
      }
      verdict = failed
        ? r.dead && r.deadB < r.end
          ? 'Failed at ' + Math.round(100 * clamp((r.deadB - r.main) / (r.end - r.main))) + '%'
          : 'Failed'
        : gr === 'AAA'
          ? 'Flawless'
          : gr === 'AA'
            ? 'Superb'
            : gr === 'A'
              ? 'Excellent'
              : gr === 'B'
                ? 'Nicely done'
                : 'Cleared';
      line = `${title}${sng && !sng.own ? ' by ' + sng.artist : ''}, ${lvN}${r.rate !== 1 ? ', at ' + Math.round(r.rate * 100) + '% speed' : ''}.${r.back && !failed ? ' Your life bar was empty, and you came back!' : ''}`;
      T = timing(r);
      timKeep(T, r);
      if (T.n >= 6) {
        const w = timSay(T);
        tl = w[0] + (w[1] && (T.odd || T.drift || T.only) ? ' ' + w[1] : '');
      }
    }
    save('best2', best);
    const early = r.errs.filter((v) => v < -0.03).length,
      late = r.errs.filter((v) => v > 0.03).length,
      rows = g.free
        ? [
            ['Cleared', r.p],
            ['Crashed', r.m],
          ]
        : [
            ['Perfect', r.p],
            ['Great', r.gt],
            ['Good', r.o],
            ['Miss', r.m],
          ];
    if (failed && !g.free && tot > r.p + r.gt + r.o + r.m) rows.push(['Not reached', tot - r.p - r.gt - r.o - r.m]);
    const counts =
      rows
        .map(
          ([n, v], i) => `<div><span>${n}</span><i><u class="c${i}" style="width:${(100 * v) / tot}%"></u></i><b>${v}</b></div>`,
        )
        .join('') +
      `<div class="x"><span>Max combo</span><b>${r.bestS}</b></div>` +
      (g.free ? '' : `<div class="x"><span>Early / late</span><b>${early} / ${late}</b></div>`);
    const L = [[0, 0.5], ...r.lh, [r.lh.length ? r.lh[r.lh.length - 1][0] : 0, r.life]],
      W = 300,
      Hh = 92;
    graph = r.lh.length
      ? `<svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="Life during the song"><polygon points="0,${Hh} ${L.map(([x, y]) => `${(x * W).toFixed(1)},${((1 - y) * (Hh - 6) + 3).toFixed(1)}`).join(' ')} ${(L[L.length - 1][0] * W).toFixed(1)},${Hh}"/></svg><span>Life during the song</span>`
      : '';
    const cred =
        sng && !sng.own
          ? `Music: ${esc(sng.name)} by ${esc(sng.artist)}, ${esc(sng.lic || '')}. Thank you!${sng.link ? ` <a href="${esc(sng.link)}" target="_blank" rel="noopener">Hear more from them</a>` : ''}`
          : '',
      goal = Math.round(raw * 1e4),
      t0 = now(),
      dg = (n) =>
        String(n)
          .padStart(7, '0')
          .replace(/(\d)(\d{3})(\d{3})$/, '$1 $2 $3');
    const card = `<div class="res"><div class="gr${failed ? ' bad' : ''}">${gr}</div><div><h2>${esc(verdict)}</h2><div id="score">0 000 000</div><p>${pct.toFixed(2)}%${rec && old !== undefined ? ' <em>New best</em>' : ''}</p></div></div><p>${esc(line)}</p><div id="counts">${counts}</div><div id="graph">${graph}</div>${tl ? `<p>${esc(tl)}</p>` : ''}${cred ? `<p class="dim">${cred}</p>` : ''}`;
    if (r.cs && !failed) carDone(r, pct);
    const lv = r.lv,
      s1 = sng && ctx?.L?.length > 1,
      out = (f) => () => {
        nav.pop();
        f();
      };
    nav.push({
      t: failed ? 'Failed' : 'Results',
      over: 1,
      i: 0,
      card: () => (fin ? card.replace('0 000 000', dg(goal)) : card),
      L: () =>
        r.cs
          ? carEnd(r, failed, T, pct)
          : [
              { h: 'Again', s: dfN(r), go: out(() => play(lv, r.kind, sng)) },
              ...timItems(T),
              { h: 'Next', s: s1 ? 'The next song in the list' : 'The next level', go: out(() => hop(1)) },
              {
                h: 'Random song',
                s: 'From anywhere',
                go: out(() => {
                  nav.pop();
                  wild();
                }),
              },
              { h: 'Change the difficulty', s: sng ? sng.name : title, go: out(draw) },
              { h: 'Back to the list', s: 'Pick another', go: out(leave) },
              { h: 'Main menu', go: home },
            ],
    });
    draw();
    lock = now() + 1;
    run.mh = failed ? 0 : clamp(raw / 100 - 0.4);
    run.dmg = failed ? 5 : 0;
    (function up() {
      const el = $('score');
      if (!el || !top1().over) return;
      const u = ease((now() - t0) / 0.9);
      el.textContent = dg(Math.round(goal * u));
      if (u < 1) requestAnimationFrame(up);
      else fin = 1;
    })();
    if (ac && opt.sfx !== 3) {
      const t = ac.currentTime + 0.1;
      failed
        ? [4, 2, 1, -2].forEach((i, k) =>
            tone(hz(r.pc(5 + i)) * 0.5, t + k * 0.22, k === 3 ? 0.9 : 0.3, 0.16, 'sawtooth', hz(r.pc(5 + i)) * 0.47),
          )
        : [0, 2, 4, 5, 7, 9, 12].forEach((i, k) => {
            tone(hz(r.pc(5 + i)), t + k * 0.07, 0.4, 0.12, 'triangle');
            tone(hz(r.pc(5 + i)) * 2, t + k * 0.07, 0.2, 0.04, 'square');
          });
    }
  }
  const slower = (f) =>
    (opt.rate || 100) > 50
      ? [
          {
            h: 'Again, a bit slower',
            s: (opt.rate || 100) - 10 + '% speed',
            go: () => {
              opt.rate = max(50, (opt.rate || 100) - 10);
              save1();
              f();
            },
          },
        ]
      : [];
  /* what to do after a career song. About 85 in 100 is where people learn best: much less, and an easier step comes first. Much more, and you may skip one */
  function carEnd(r, failed, T, pct) {
    const i = r.car,
      c = r.cs,
      test = carTest === i && !car.done[i],
      to = (k) => () => {
        nav.pop();
        while (nav.length > 1 && top1().t !== 'Career') nav.pop();
        if (top1().t === 'Career' && k >= 0) nav.push(chapS(CAREER[k].ch));
      },
      play1 = (k, t) => () => {
        to(k)();
        carPlay(k, t);
      },
      row = (h, k, t) => ({ h, s: carNm(k), go: play1(k, t) }),
      again = row('Again', i, carTest === i),
      easier = c.t > 0 ? i - 1 : c.ch > 0 ? i - TIERS + PASS : -1,
      ez = easier >= 0 ? [row('One step easier', easier)] : [],
      up = [],
      nc = (c.ch + 1) * TIERS;
    if (!failed && !test) {
      if (c.t === PASS && nc < CAREER.length) {
        up.push(
          { ...row('Next chapter', nc), s: `${c.ch + 2}. ${CHAP[c.ch + 1][0]}: ${CHAP[c.ch + 1][1].toLowerCase()}` },
          { ...row('Stay here a bit longer', i + 1), s: carNm(i + 1) },
        );
      } else if (c.t < TIERS - 1) {
        up.push(row('Next step', i + 1));
        if (pct >= 95 && c.t < PASS - 1 && !carOpen(i + 2))
          up.push({ h: 'That was easy, skip one', s: `${carNm(i + 2)}. You need ${GOODP}%`, go: play1(i + 2, 1) });
        if (c.t > PASS && nc < CAREER.length && !chDone(c.ch + 1)) up.push(row('Next chapter', nc));
      } else {
        const n = carNext();
        up.push(
          n < 0
            ? {
                h: 'You finished the career!',
                s: 'All ' + CAREER.length + ' steps. What a dog!',
                go: () => {
                  to(-1)();
                  draw();
                },
              }
            : row('Go on', n),
        );
      }
    }
    if (test) ez[0] = { h: 'Start at the beginning', s: carNm(c.ch * TIERS), go: play1(c.ch * TIERS) };
    return [
      ...(failed
        ? [
            again,
            ...ez,
            ...slower(() => {
              to(i)();
              carPlay(i, carTest === i);
            }),
          ]
        : test
          ? [{ ...again, s: `You need ${GOODP}% to skip ahead` }, ...ez]
          : pct < 70
            ? [{ ...again, s: 'A bit better first? About 85% is a good moment to go on' }, ...ez, ...up]
            : [...up, again]),
      ...(!failed && r.rate < 1
        ? [
            {
              h: 'Again at full speed',
              s: '100%, for a third star',
              go: () => {
                opt.rate = 100;
                save1();
                to(i)();
                carPlay(i);
              },
            },
          ]
        : []),
      ...timItems(T),
      ...(failed
        ? [
            {
              h: 'Show me the moves again',
              s: 'Tutorial',
              go: () => {
                to(i)();
                play(3, 'prac');
              },
            },
          ]
        : []),
      {
        h: 'Career',
        s: 'All chapters',
        go: () => {
          to(-1)();
          draw();
        },
      },
      { h: 'Main menu', go: home },
    ];
  }
  function hop(d) {
    if (ctx?.L) {
      const l = ctx.L,
        i = wrap(l.findIndex((x) => x.key === ctx.d.key) + d, l.length);
      nav.pop();
      if (!nav.length) home();
      pickSong(l[i], l);
      start(l[i]);
    } else {
      const i = wrap((ctx?.lv ?? 0) + d, GAMES[cur].lv.length);
      nav.pop();
      if (!nav.length) home();
      pickLv(i);
      play(i);
    }
  }
  /* tap along: sixteen steps tell the game where the beat is */
  let tap = null;
  async function startTap() {
    audio();
    if (!trk || curD()?.key !== trk.sid) return toast('Wait until the song has loaded');
    if (ac.state !== 'running') return toast('Click the page once to switch the sound on');
    bus(1);
    frozen = ac.currentTime;
    coff = null;
    const s = ac.createBufferSource(),
      q = trk.lo.findIndex((v) => v > trk.lo[trk.lo.length >> 1] * 0.7),
      o = max(0, trk.bt[max(0, q)] - 1);
    s.buffer = trk.buf;
    s.connect(B.all);
    const t0 = ac.currentTime + 0.3;
    s.start(t0, o);
    B.src = s;
    tap = { t0, o, t: [] };
    mode = 'tap';
    stageOnly();
  }
  async function tapIn() {
    tap.t.push(clock() - lat() - opt.off / 1000 - tap.t0 + tap.o);
    if (tap.t.length < 16) return;
    const T = tap.t,
      id = trk.sid;
    tap = null;
    offStage();
    levels();
    toast('Listening again…', 0);
    const n = await eng.retap(id, T).catch(() => null);
    if (n && trk?.sid === id) {
      found[id] = n;
      trk = { ...trk, ...n };
      if (mode === 'levels') draw();
    }
    toast(n ? `Got it: ${Math.round(n.bpm)} beats a minute` : 'That did not work, try again and press steadily', 5000);
  }
  function drawTap() {
    sky('#3a2c34', '#1b1418');
    txt('Press on every beat you hear', 640, 110, 46, '#fff');
    txt('Any arrow. ' + (16 - tap.t.length) + ' to go.', 640, 170, 28, '#d3c6cc', 'center', 'Outfit,sans-serif');
    const p = clamp(1 - (clock() - lat() - tap.t0 + tap.o - (tap.t[tap.t.length - 1] ?? -9)) * 3);
    el(640, 400, 130 + p * 30, 130 + p * 30, '#ffd23f');
    foot(640, 400, 100, INK);
    for (let i = 0; i < 16; i++) el(415 + i * 30, 590, 9, 9, i < tap.t.length ? '#ffd23f' : '#5b4852');
  }

  /* pad mapping and calibration draw on the stage */
  let wiz = null,
    calb = null;
  const WZ = [
    ['L', 'Press ◀ left'],
    ['D', 'Press ▼ down'],
    ['U', 'Press ▲ up'],
    ['R', 'Press ▶ right'],
    ['back', 'A button for Back'],
    ['start', 'A button for Start'],
  ];
  function stageOnly() {
    panel(0);
    $('esc').textContent = 'Cancel (Esc)';
    document.activeElement?.blur();
  }
  function startMap() {
    toast('');
    wiz = { i: 0, m: {} };
    mode = 'wiz';
    stageOnly();
  }
  function wizIn(id) {
    if (id === 'Escape' && wiz.i < 4) {
      wiz = null;
      offStage();
      settings();
      return;
    }
    if (wiz.m[id]) {
      if (wiz.i >= 4) endMap();
      return;
    }
    wiz.m[id] = WZ[wiz.i][0];
    if (wiz.i < 4) flash[wiz.i] = now();
    if (++wiz.i >= WZ.length) endMap();
  }
  function endMap() {
    for (const k in wiz.m) delete keys[k];
    Object.assign(keys, wiz.m);
    saveKeys();
    wiz = null;
    offStage();
    settings();
    toast('Done. You can change every button one by one in the list.');
  }
  async function startCal() {
    audio();
    await Promise.race([ac.resume(), new Promise((r) => setTimeout(r, 400))]).catch(() => {});
    if (ac.state !== 'running') {
      toast('Click the page once to switch the sound on');
      return;
    }
    bus(1);
    frozen = ac.currentTime;
    coff = null;
    calb = { t0: ac.currentTime + 0.4, e: [] };
    for (let i = 0; i < 20; i++) {
      const t = calb.t0 + i * 0.6;
      tone(150, t, 0.17, 0.6, 'sine', 42, B.d);
      tone(i % 4 ? 900 : 1300, t, 0.06, 0.3, 'square', 0, B.d);
    }
    mode = 'cal';
    stageOnly();
  }
  function calIn() {
    const t = (clock() - lat() - calb.t0) / 0.6,
      i = Math.round(t);
    if (i >= 4 && i < 20) calb.e.push((t - i) * 600);
  }
  function endCal() {
    const e = calb.e.sort((a, b) => a - b);
    calb = null;
    offStage();
    if (e.length >= 6) {
      opt.off = clamp(Math.round(e[e.length >> 1] / 5) * 5, -150, 250);
      save('opt', opt);
    }
    settings();
    toast(
      e.length >= 6 ? `Timing offset set to ${opt.off} ms` : 'Not enough presses to measure. Try again and press on every beat.',
    );
  }
  function drawWiz() {
    sky('#3a2c34', '#1b1418');
    txt(WZ[wiz.i][1], 640, 110, 46, '#fff');
    txt(
      wiz.i < 4 ? 'Press each one once.' : 'Optional. Press any arrow to finish.',
      640,
      170,
      28,
      '#d3c6cc',
      'center',
      'Outfit,sans-serif',
    );
    padMat(640, 430, 118, (d) => ((d === wiz.i && sin(now() * 7) > -0.3) || (wiz.i >= 4 && litNow(d)) ? 1 : 0));
  }
  function drawCal() {
    const t = (clock() - lat() - calb.t0) / 0.6,
      p = 1 - (((t % 1) + 1) % 1);
    sky('#3a2c34', '#1b1418');
    txt(t < 3.5 ? 'Listen first' : 'Press on every beat', 640, 110, 46, '#fff');
    txt('Any arrow. ' + calb.e.length + ' presses measured.', 640, 170, 28, '#d3c6cc', 'center', 'Outfit,sans-serif');
    el(640, 420, 130 + p * 40, 130 + p * 40, '#ffd23f');
    foot(640, 420, 100, INK);
    if (t > 20) endCal();
  }

  /* ---------- input: presses only, releases are ignored ---------- */
  const DEF = {
    ArrowLeft: 'L',
    ArrowDown: 'D',
    ArrowUp: 'U',
    ArrowRight: 'R',
    KeyA: 'L',
    KeyS: 'D',
    KeyW: 'U',
    KeyD: 'R',
    KeyJ: 'L',
    KeyK: 'D',
    KeyI: 'U',
    KeyL: 'R',
    Numpad4: 'L',
    Numpad2: 'D',
    Numpad8: 'U',
    Numpad6: 'R',
    Escape: 'back',
    Backspace: 'back',
    Enter: 'start',
    NumpadEnter: 'start',
    Space: 'start',
    PageUp: 'prev',
    PageDown: 'next',
    BracketLeft: 'prev',
    BracketRight: 'next',
    KeyP: 'pause',
    KeyH: 'guide',
    KeyF: 'full',
    KeyM: 'set',
    Minus: 'vdn',
    NumpadSubtract: 'vdn',
    Equal: 'vup',
    NumpadAdd: 'vup',
    b14: 'L',
    b13: 'D',
    b12: 'U',
    b15: 'R',
  };
  /* every button of every action. It starts with the standard keys, and what the player changes is kept */
  const ACTS = [
      ['U', '▲ Up'],
      ['D', '▼ Down'],
      ['L', '◀ Left'],
      ['R', '▶ Right'],
      ['start', 'Start'],
      ['back', 'Back'],
      ['pause', 'Pause'],
      ['next', 'Next song'],
      ['prev', 'Previous song'],
      ['vup', 'Louder'],
      ['vdn', 'Quieter'],
      ['guide', 'Show or hide the arrows'],
      ['full', 'Full screen'],
      ['set', 'Open the controls'],
    ],
    ACTN = Object.fromEntries(ACTS);
  let keys = load('keys', null) || { ...DEF, ...load('bind', {}) },
    ask = null;
  const saveKeys = () => save('keys', keys),
    of = (a) => Object.keys(keys).filter((k) => keys[k] === a);
  const keyN = (k) =>
    /^b\d+$/.test(k)
      ? 'Pad button ' + (+k.slice(1) + 1)
      : /^a\d/.test(k)
        ? 'Pad stick ' + (+k.match(/\d+/)[0] + 1) + k.slice(-1).replace('-', '−')
        : /^h\d/.test(k)
          ? 'Pad hat ' + k.slice(1)
          : {
              ArrowLeft: 'Arrow left',
              ArrowRight: 'Arrow right',
              ArrowUp: 'Arrow up',
              ArrowDown: 'Arrow down',
              Escape: 'Esc',
              BracketLeft: '[',
              BracketRight: ']',
              Minus: '−',
              Equal: '=',
            }[k] ||
            k
              .replace(/^Key|^Digit/, '')
              .replace('Numpad', 'Numpad ')
              .replace(/([a-z])([A-Z])/g, '$1 $2');
  const lone = (k, a) => {
    const o = keys[k];
    return o && o !== a && 'UDLR'.includes(o) && of(o).length === 1 ? o : null;
  }; // the menus need all four arrows
  function hear(id) {
    const q = ask;
    if (now() < q.t + 0.25) return;
    if (id === 'Escape') {
      ask = null;
      clearTimeout(q.to);
      toast('Nothing changed');
      return draw();
    }
    const o = lone(id, q.a);
    if (o) {
      toast(`${keyN(id)} is the only button for ${ACTN[o]}. Give that one another button first.`, 5000);
      return;
    }
    ask = null;
    clearTimeout(q.to);
    if (q.only) for (const k of of(q.a)) if (k !== id) delete keys[k];
    const was = keys[id];
    keys[id] = q.a;
    saveKeys();
    toast(keyN(id) + ' is now ' + ACTN[q.a] + (was && was !== q.a ? `, and no longer ${ACTN[was]}` : ''));
    draw();
  }
  function listen(a, only) {
    ask = {
      a,
      only,
      t: now(),
      to: setTimeout(() => {
        ask = null;
        toast('Nothing changed');
        draw();
      }, 9000),
    };
    draw();
    toast('Press the button for ' + ACTN[a] + ' now', 0);
  }
  function feed(id) {
    if (ask) {
      hear(id);
      return true;
    }
    if (mode === 'wiz') {
      wizIn(id);
      return true;
    }
    const a = keys[id];
    if (!a) return false;
    act(a);
    return true;
  }
  function togglePause(p) {
    if (mode !== 'play') return;
    paused = p;
    p ? ac.suspend() : ac.resume();
    toast(p ? 'Paused. Press P or Enter to go on' : '', 0);
  }
  let woke = 0;
  function act(a) {
    if (lab) return labTap(a);
    if (a === 'full') {
      document.fullscreenElement ? document.exitFullscreen() : fullOn();
      return;
    }
    if (a === 'guide') {
      opt.help = !opt.help;
      save1();
      if (run && !run.les) run.help = opt.help;
      return;
    }
    if (a === 'pause') return togglePause(!paused);
    if (a === 'vup' || a === 'vdn') return setVol(a === 'vup' ? 5 : -5);
    const d = DIR[a],
      dir = a in DIR,
      sw = a === 'next' ? 1 : a === 'prev' ? -1 : 0;
    if (dir) flash[d] = now();
    if (tap || calb || wiz) {
      if (a === 'back') {
        tap = calb = wiz = null;
        offStage();
        return draw();
      }
      if (calb) return dir && calIn();
      if (tap) return dir && tapIn();
      return;
    }
    if (mode === 'play') {
      if (a === 'back') return draw();
      if (sw && ctx) return hop(sw);
      if (paused) {
        if (a === 'start') togglePause(false);
        return;
      }
      if (a === 'start') return skip(run);
      if (dir) step(run, d);
      return;
    }
    if (now() < lock) return;
    if (!woke && top1().home && dir && opt.song !== 0) {
      woke = 1;
      return;
    } // the first step only starts the music
    if (a === 'U') move(-1);
    else if (a === 'D') move(1);
    else if (sw) move(sw * 5);
    else if (a === 'R' || a === 'start') enter();
    else if (a === 'L' || a === 'back') top1().over ? (nav.pop(), leave()) : leave();
    else if (a === 'set' && top1().t !== 'Controls') go(ctlS());
  }
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tg = e.target;
    if (lab && labKey(e)) return;
    if (tg.id === 'q') {
      const c = e.code;
      if (c === 'Enter' || c === 'NumpadEnter') {
        e.preventDefault();
        const q = tg.value.trim().slice(0, 80),
          s = top1();
        tg.blur();
        if (q) s.run?.(q);
        else draw();
      } else if (['Escape', 'ArrowDown', 'ArrowUp'].includes(c) || (c === 'ArrowLeft' && !tg.value)) {
        e.preventDefault();
        tg.blur();
        if (c === 'ArrowLeft') leave();
        else draw();
      }
      return;
    }
    const a = keys[e.code];
    if (e.repeat) {
      if (a || ask) e.preventDefault();
      if (ask) return;
      if ((mode === 'levels' && (a === 'U' || a === 'D')) || a === 'vup' || a === 'vdn') act(a);
      return;
    }
    if (tg.tagName === 'A' && (e.code === 'Enter' || e.code === 'Space')) return;
    if (ac?.state === 'running') woke = 1;
    if (e.code !== 'Escape') audio();
    if (feed(e.code || e.key)) e.preventDefault();
  });
  let gpBlocked = false;
  const gst = {};
  function pads() {
    let g;
    try {
      g = navigator.getGamepads?.() || [];
    } catch {
      gpBlocked = true;
      return;
    }
    for (const p of g) {
      if (!p) continue;
      const s = (gst[p.index] ||= { b: [], a: p.axes.map((v) => ({ rest: v, id: '' })) });
      p.buttons.forEach((q, i) => {
        const v = q.pressed;
        if (v && !s.b[i]) feed('b' + i);
        s.b[i] = v;
      });
      p.axes.forEach((v, i) => {
        const z = (s.a[i] ||= { rest: v, id: '' });
        let id = '';
        if (abs(z.rest) > 1.01) {
          if (abs(v) <= 1.01) id = 'h' + i + ':' + Math.round(v * 7);
        } else if (abs(z.rest) < 0.3 && abs(v) > 0.6) id = 'a' + i + (v > 0 ? '+' : '-');
        if (id && id !== z.id) feed(id);
        z.id = id;
      });
    }
  }
  cv.addEventListener('pointerdown', (e) => {
    audio();
    if (!['play', 'cal', 'tap'].includes(mode)) return;
    const q = cv.getBoundingClientRect(),
      x = (e.clientX - q.left) / q.width - 0.5,
      y = (e.clientY - q.top) / q.height - 0.5;
    act(abs(x) > abs(y) ? (x < 0 ? 'L' : 'R') : y < 0 ? 'U' : 'D');
  });
  document.addEventListener('visibilitychange', () => {
    if (!ac) return;
    if (document.hidden) {
      if (mode === 'play' && !paused) togglePause(true);
      else if (mode === 'levels') ac.suspend();
    } else if (mode === 'levels') ac.resume();
  });
  let wy = 0;
  $('win').addEventListener(
    'wheel',
    (e) => {
      if (!top1()?.vol) return;
      e.preventDefault();
      wy += e.deltaY;
      while (abs(wy) > 50) {
        move(wy > 0 ? 1 : -1);
        wy -= 50 * Math.sign(wy);
      }
    },
    { passive: false },
  );
  const touch = (on) => {
    if (document.body.classList.contains('touch') !== on) {
      document.body.classList.toggle('touch', on);
      if (top1()?.X)
        requestAnimationFrame(() => {
          roll.c = null;
          mark(1);
        });
    }
  };
  if (coarse) document.body.classList.add('touch');
  addEventListener('pointerdown', (e) => touch(e.pointerType === 'touch' || (e.pointerType === 'pen' && coarse)), true);
  for (const b of $('pads').children) {
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      b.classList.add('on');
      act(b.dataset.k);
    });
    for (const k of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(k, () => b.classList.remove('on'));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  $('q').addEventListener('input', (e) => top1()?.type?.(e.target.value));
  $('win').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    audio();
    roll.hold = 1;
    woke = 1;
    b.blur();
    if (ask) {
      clearTimeout(ask.to);
      ask = null;
      toast('Nothing changed');
      return draw();
    }
    const s = top1(),
      i = +b.dataset.i;
    if (s.X[i]?.lab) return;
    if (s.i !== i) {
      s.i = i;
      pickAt(s);
      if (isSong(s.X[i])) {
        ui(0);
        mark();
        clearTimeout(pvT);
        pvT = setTimeout(() => {
          if (mode === 'levels' && top1() === s) preview();
        }, 60);
        const n = load('twice', 0);
        if (n < 2)
          setTimeout(() => {
            if (mode === 'levels' && top1() === s && s.i === i) {
              save('twice', n + 1);
              toast((document.body.classList.contains('touch') ? 'Tap' : 'Click') + ' the song again to choose it', 4000);
            }
          }, 900);
        return;
      }
      mark();
    }
    enter();
  });
  {
    const vb = $('vbar'),
      set = (e) => {
        const q = vb.getBoundingClientRect();
        grab(1 - (e.clientY - q.top) / q.height);
      };
    vb.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      audio();
      vb.setPointerCapture(e.pointerId);
      set(e);
    });
    vb.addEventListener('pointermove', (e) => {
      e.stopPropagation();
      if (vb.hasPointerCapture(e.pointerId)) set(e);
    });
  }
  /* some places do not allow it: an iPhone never does, and a page inside another page needs permission */
  const fullOn = () => {
    const no = () =>
        toast(
          /iPhone|iPod/.test(navigator.userAgent)
            ? 'An iPhone does not allow full screen for web pages'
            : 'Full screen is not allowed here. The downloaded game can do it',
          5000,
        ),
      e = document.documentElement,
      go = e.requestFullscreen || e.webkitRequestFullscreen;
    try {
      go ? go.call(e)?.catch?.(no) : no();
    } catch {
      no();
    }
  };
  /* a phone also gives a button the taps right next to it, and moves them onto it. Not this one: what counts is where the finger really was */
  let finger = null;
  addEventListener(
    'touchstart',
    (e) => {
      const q = e.touches[0];
      finger = q ? [q.clientX, q.clientY, now()] : null;
    },
    { capture: true, passive: true },
  );
  // while you play, a tap next to it is a step, also when the phone thinks it was for the button
  $('fs').addEventListener('pointerdown', (e) => {
    const q = $('fs').getBoundingClientRect();
    if (
      mode === 'play' &&
      e.pointerType === 'touch' &&
      (e.clientX < q.left || e.clientX > q.right || e.clientY < q.top || e.clientY > q.bottom)
    )
      cv.dispatchEvent(
        new PointerEvent('pointerdown', {
          clientX: e.clientX,
          clientY: e.clientY,
          pointerId: e.pointerId,
          pointerType: 'touch',
          bubbles: true,
          cancelable: true,
        }),
      );
  });
  $('fs').onclick = (e) => {
    $('fs').blur();
    const q = $('fs').getBoundingClientRect();
    if (
      finger &&
      now() - finger[2] < 1 &&
      (finger[0] < q.left || finger[0] > q.right || finger[1] < q.top || finger[1] > q.bottom)
    )
      return;
    act('full');
  };
  addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    $('fs').classList.toggle('on', on);
    $('fs').setAttribute('aria-label', on ? 'Leave full screen' : 'Full screen');
  });
  $('esc').onclick = () => act('back');
  $('bk').onclick = () => act('back');
  addEventListener('resize', () => {
    if (top1()?.X) {
      roll.c = null;
      roll.hold = 0;
      mark();
    }
  });

  /* ---------- frame ---------- */
  let fbk = null,
    fbn = 0;
  const fbc = document.createElement('canvas'),
    fbx = fbc.getContext('2d'); // last picture, for the feedback trails
  const fit = (c, w, h) => {
    w = Math.round(w);
    h = Math.round(h);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
  };
  function frame() {
    glide();
    const w = cv.clientWidth,
      h = cv.clientHeight,
      dp = min(devicePixelRatio || 1, 2);
    fit(cv, w * dp, h * dp);
    for (const c of [sheet.cb, sheet.cf, C0]) {
      c.globalAlpha = 1;
      c.setLineDash([]);
    }
    C = C0;
    const alone = ['wiz', 'cal', 'tap'].includes(mode),
      b = !alone && run ? tick(run) : 0,
      wide = alone || (run && barOn(run));
    zoom += ((wide ? 814 : 690) - zoom) * 0.08;
    const s = min((w / 1280) * (wide ? 1 : 1.06), h / zoom) || 0.1;
    X0 = 640 - w / s / 2;
    X1 = 640 + w / s / 2;
    Y0 = zoom / 2 - h / s / 2;
    Y1 = zoom / 2 + h / s / 2;
    C.setTransform(s * dp, 0, 0, s * dp, (w * dp) / 2 - 640 * s * dp, (h * dp) / 2 - (zoom / 2) * s * dp);
    const on = !alone && run && camOn(run) ? 1 : 0;
    if (on !== sheet.on) {
      sheet.on = on;
      sheet.box.hidden = !on;
      cam.t = now();
      cam.ry = cam.rx = cam.rz = 0;
      cam.z = 1;
      cam.p = -99;
    }
    if (on) sharp();
    if (mode === 'wiz') drawWiz();
    else if (mode === 'cal') drawCal();
    else if (mode === 'tap') drawTap();
    else if (run) {
      const r = run,
        q = beat(r),
        v = [X0, X1, Y0, Y1];
      const Z = farAway(r) * (h > w * 1.2 && mode === 'play' ? 1.28 : 1),
        wx = (x, a) => a + (x - a) / Z,
        s1 = s;
      {
        const s = s1 * Z; // from here on s is the scale of the walk, and the edges are those of the walk
        [X0, X1, Y0, Y1] = [wx(X0, DOGX), wx(X1, DOGX), wx(Y0, 470), wx(Y1, 470)];
        view.top = max(Y0, -70 - 110 * (1 / Z - 1));
        view.on = on;
        view.P = max(w * 1.35, h * 1.7) / s;
        if (!on) {
          C0.save();
          C0.translate(DOGX, 470);
          C0.scale(Z, Z);
          C0.translate(-DOGX, -470);
        }
        if (on) {
          // the scenery fills the picture, and the walk is on a larger sheet that tilts, so that no edge shows
          const [ml, mr, mv] = opt.cam > 1 ? [0.2, 0.72, 0.44] : [0.1, 0.32, 0.2],
            W = w * (1 + ml + mr),
            HH = min(h * (1 + 2 * mv), (770 - Y0) * s + mv * h),
            d2 = min(dp, Math.sqrt(6e6 / (W * HH))) * sheet.q,
            ox = (DOGX + 60 - X0) * s,
            oy = (440 - Y0) * s,
            P = max(w * 1.35, h * 1.7),
            d1 = min(dp, Math.sqrt(4.2e6 / (w * h))) * sheet.q,
            K = [X0, X1, Y0, Y1];
          fit(sheet.b, w * d1, h * d1);
          sheet.cb.setTransform(s * d1, 0, 0, s * d1, -X0 * s * d1, -Y0 * s * d1);
          X0 -= (ml * w) / s;
          X1 += (mr * w) / s;
          Y0 -= (mv * h) / s;
          Y1 = Y0 + HH / s;
          for (const c of [sheet.f]) {
            fit(c, W * d2, HH * d2);
            const x = c.getContext('2d');
            x.setTransform(s * d2, 0, 0, s * d2, -X0 * s * d2, -Y0 * s * d2);
            const st = c.style;
            st.left = -ml * w + 'px';
            st.top = -mv * h + 'px';
            st.width = W + 'px';
            st.height = HH + 'px';
            st.transformOrigin = `${ox + ml * w}px ${oy + mv * h}px`;
          }
          sheet.cf.clearRect(X0, Y0, X1 - X0, Y1 - Y0);
          const [ry, rx, rz, z] = camera3(r, q);
          view.c = [ry, rx, rz, z];
          sheet.box.style.perspective = P + 'px';
          sheet.box.style.perspectiveOrigin = `${ox}px ${oy}px`;
          sheet.w.style.transformOrigin = `${ox}px ${oy}px`;
          sheet.w.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale(${z.toFixed(4)})`;
          sheet.F = [X0, X1, Y0, Y1];
          [X0, X1, Y0, Y1] = K;
          sheet.K = K;
          look3();
          C0.clearRect(v[0], v[2], v[1] - v[0], v[3] - v[2]);
          C = sheet.cb;
        }
        if (r.demo) {
          r.heat = r.mh ?? 0.22;
          r.s.h = 8;
        } // the menus keep one and the same mood
        if (r.title) titleTick(r, q);
        if (run !== r) {
          C = C0;
          requestAnimationFrame(frame);
          return;
        }
        r.g.draw(r, q);
        if (r.title) titleWords(r, q);
        if (!on) C0.restore();
      }
      if ((r.s.trip || 0) > 0.45 && (fbn ^= 1) && fbk);
      else if ((r.s.trip || 0) > 0.45) {
        const a = on ? sheet.b : cv;
        {
          const z = min(1, Math.sqrt(1.6e5 / (a.width * a.height)));
          fit(fbc, a.width * z, a.height * z);
        }
        fbx.drawImage(a, 0, 0, fbc.width, fbc.height);
        if (on) {
          const [a0, a1, b0, b1] = sheet.K,
            [f0, f1, g0, g1] = sheet.F,
            kx = fbc.width / (a1 - a0),
            ky = fbc.height / (b1 - b0);
          fbx.drawImage(sheet.f, (f0 - a0) * kx, (g0 - b0) * ky, (f1 - f0) * kx, (g1 - g0) * ky);
        }
        fbk = fbc;
      } else fbk = null;
      [X0, X1, Y0, Y1] = v;
      C = C0;
      C.globalAlpha = 1;
      if (r.title) titleHud(r, q);
      else hud(r, q);
    }
    requestAnimationFrame(frame);
  }
  window.__faa = {
    ground,
    footing,
    win,
    step,
    stretch,
    atSpeed,
    get ac() {
      return ac;
    },
    far,
    setOwn,
    ownOf,
    levelOf,
    get lab() {
      return lab;
    },
    get ear() {
      return ear;
    },
    RECENT,
    ALLS,
    timing,
    timLog,
    songOff,
    DRILLS,
    drillR,
    drillOf,
    labText,
    labNow,
    nav,
    CAREER,
    car,
    newRun,
    cam,
    SHOTS,
    eng,
    stats,
    taught,
    get run() {
      return run;
    },
    get mode() {
      return mode;
    },
    get trk() {
      return trk;
    },
    beat,
    opt,
    GAMES,
    compile,
    mine,
    hop,
  };
  home();
  if (SOLO && !load('vidq', 0)) {
    nav.push(vidS(1));
    draw();
  } else if (SOLO && load('tutq', 0)) {
    nav.push(tutS());
    draw();
  }
  frame();
  // the first time that steps are made is the slowest: do that once while nobody waits for it
  if (SOLO)
    setTimeout(
      () =>
        (window.requestIdleCallback || setTimeout)(() => {
          for (const i of [1, 2]) stats(GAMES[0], i, 1);
        }),
      2500,
    );
}
