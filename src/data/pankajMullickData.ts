import type {
  AdaptationType,
  MovieEntry,
  OriginCategory,
  SongEntry,
} from '../types/archive.ts';

const ytWatch = (videoId: string): string =>
  `https://www.youtube.com/watch?v=${videoId}`;

const origSong = (
  movieId: string,
  idx: number,
  title: string,
  singers: string,
  videoId: string,
  lyricist?: string,
  notes?: string
): SongEntry => ({
  id: `${movieId}-${idx}`,
  movieId,
  title,
  singers,
  ...(lyricist ? { lyricist } : {}),
  adaptationType: 'original',
  originCategory: 'Original Composition',
  ...(notes ? { adaptationNotes: notes } : {}),
  bollywoodLink: ytWatch(videoId),
});

interface AdaptedSpec {
  adaptationType: Extract<AdaptationType, 'copied' | 'inspired'>;
  originalSongTitle: string;
  originalArtist: string;
  originalYear: string;
  originCategory: OriginCategory;
  adaptationNotes: string;
  originalLink: string;
  referenceSource: string;
}

const adaptedSong = (
  movieId: string,
  idx: number,
  title: string,
  singers: string,
  videoId: string,
  lyricist: string | undefined,
  spec: AdaptedSpec
): SongEntry => ({
  id: `${movieId}-${idx}`,
  movieId,
  title,
  singers,
  ...(lyricist ? { lyricist } : {}),
  adaptationType: spec.adaptationType,
  originalSongTitle: spec.originalSongTitle,
  originalArtist: spec.originalArtist,
  originalYear: spec.originalYear,
  originCategory: spec.originCategory,
  adaptationNotes: spec.adaptationNotes,
  bollywoodLink: ytWatch(videoId),
  originalLink: spec.originalLink,
  referenceSource: spec.referenceSource,
});

const ADAPT_SPECS: Record<string, AdaptedSpec> = {
  kaunDesh: {
    adaptationType: 'inspired',
    originalSongTitle: 'Diner Sheshe Ghumer Deshe',
    originalArtist: 'Rabindranath Tagore & Pankaj Mullick (Mukti · Bengali)',
    originalYear: '1937',
    originCategory: 'Indian Folk & Classical',
    adaptationNotes:
      'Pankaj Mullick first set Rabindranath Tagore’s poem Shesh Kheya to tune with Tagore’s explicit blessing; for P. C. Barua’s bilingual Mukti (1937), the Bengali song "Diner Sheshe Ghumer Deshe" was adapted into this Hindi classic with Arzoo Lakhnavi’s lyrics.',
    originalLink: ytWatch('r2rD_GHHpf4'),
    referenceSource: 'Sur & Source · Pankaj Mullick Musicology Dossier',
  },
  pawanChaleZor: {
    adaptationType: 'inspired',
    originalSongTitle: 'Khoro Bayu Boy Bege',
    originalArtist: 'Rabindranath Tagore (Rabindra Sangeet · Tasher Desh)',
    originalYear: '1927',
    originCategory: 'Indian Folk & Classical',
    adaptationNotes:
      'Adapts Rabindranath Tagore’s storm-swept Rabindra Sangeet "Khoro Bayu Boy Bege" (from Tasher Desh) for Paul Zils’s screen adaptation of Tagore’s novel Char Adhyay, fitted with Satya Kumar’s Hindi words.',
    originalLink: ytWatch('tmqtzYARxMM'),
    referenceSource: 'Sur & Source · Pankaj Mullick Rabindra Sangeet Dossier',
  },
};

export const PANKAJ_MULLICK_MOVIES: MovieEntry[] = [
  {
    id: 'pm-yahudi-ki-ladki-1933',
    directorId: 'pankaj-mullick',
    title: 'Yahudi Ki Ladki',
    year: 1933,
    cast: 'K. L. Saigal, Rattan Bai, Tara, Pahari Sanyal, Nawab, Kumar, Radharani, Nemo',
    label: 'HMV / Saregama',
    significance:
      'Pankaj Mullick’s landmark Hindi film debut under New Theatres, inaugurating his storied creative partnership with K. L. Saigal and bringing Mirza Ghalib’s ghazals ("Nuktaachin Hai Gham-E-Dil", "Yeh Tasarruf Allah Allah") into early Indian talkies.',
    songs: [
      origSong('pm-yahudi-ki-ladki-1933', 1, 'Nuktaachin Hai Gham-E-Dil Usako Sunaaye Na Bane', 'K. L. Saigal', 'ozY5ItOpLsA', 'Mirza Ghalib'),
      origSong('pm-yahudi-ki-ladki-1933', 2, 'Lag Gai Chot Karejawaa Men Haay Raamaa', 'K. L. Saigal', 'enilo3SVGGI'),
      origSong('pm-yahudi-ki-ladki-1933', 3, 'Yeh Tasarruf Allah Allah Tere Maikhane Me Hai', 'K. L. Saigal', 'swh41zcf_nA', 'Mirza Ghalib'),
      origSong('pm-yahudi-ki-ladki-1933', 4, 'Ab Shaad Hai Dil Aabaad Hai Dil', 'Utpala Sen', 'z3GjVHyv18U', 'Agha Hashar Kashmiri'),
      origSong('pm-yahudi-ki-ladki-1933', 5, 'Laakh Sahi Ham Pi Ki Batiyaan Ek Sahi Naa Jaaye', 'K. L. Saigal', 'bfqQYFV4DsQ'),
    ],
  },
  {
    id: 'pm-dhoop-chhaon-1935',
    directorId: 'pankaj-mullick',
    title: 'Dhoop Chhaon',
    year: 1935,
    cast: 'Pahari Sanyal, Uma Shashi, Sardar Akhtar, K. C. Dey, Kidar Sharma, Trilok Kapoor, Biswanath Bhaduri, Bikram Kapoor',
    label: 'HMV / Saregama',
    significance:
      'Jointly scored by Rai Chand Boral and Pankaj Mullick for Nitin Bose’s New Theatres classic, famously introducing playback singing to Hindi cinema via the female chorus song "Main Khush Hona Chahun" alongside K. C. Dey and K. L. Saigal tracks (R. C. Boral’s solo "Baba Man Ki Aankhen Khol" excluded).',
    songs: [
      origSong('pm-dhoop-chhaon-1935', 1, 'Prem Kahani Sakhi Sunat Suhaye', 'Uma Shashi', 'sdpzfwiiI50', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 2, 'Teri Gathri Me Laaga Chor Musafir Jaag Zara', 'K. C. Dey', 'Wq8_L-fWG_k', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 3, 'Prem Ki Naiya Chali Jal Me Mori', 'Pahari Sanyal, Uma Shashi', 'emJsPPM_HoQ', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 4, 'Moorakh Man Hovat Kyon Hairaan', 'Pahari Sanyal', '6md7xiKOZvY', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 5, 'Prem Apoorab Maya Jagat Me', 'Uma Shashi', '5qc-nZjD2S4', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 6, 'Main Khush Hona Chahu Khush Ho Na Saku', 'K. C. Dey, Harimati, Suprabha Sarkar, Parul Ghosh', 'S1CBv3mSr3k', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 7, 'Aaj Mero Ghar Mohan Aayo', 'Harimati, Suprabha Sarkar, Parul Ghosh, K. C. Dey', 'oFPEzh4RSQ0', 'Pandit Sudarshan'),
      origSong('pm-dhoop-chhaon-1935', 8, 'Jeevan Ka Sukh Jaat Prabhu Mohe', 'K. L. Saigal', 'Kvjmh7ocMH8', 'Pandit Sudarshan'),
    ],
  },
  {
    id: 'pm-karodpati-millionaire-1936',
    directorId: 'pankaj-mullick',
    title: 'Karodpati (Millionaire)',
    year: 1936,
    cast: 'K. L. Saigal, Molina Devi, Trilok Kapoor, Nawab, Pahari Sanyal, Rajkumari',
    label: 'HMV / Saregama',
    significance:
      'Co-scored jointly by Rai Chand Boral and Pankaj Mullick, highlighted by K. L. Saigal & Pahari Sanyal’s sparkling comic duet "Jo Naukri Dila De" and Rajkumari’s atmospheric "Ghir Kar Aayi Badariya Kaari" (R. C. Boral’s solo tracks excluded).',
    songs: [
      origSong('pm-karodpati-millionaire-1936', 1, 'Jo Naukri Dila De B A Banane Waale', 'Pahari Sanyal, K. L. Saigal', 'Iw3MCgQeo2I', 'Kidar Sharma'),
      origSong('pm-karodpati-millionaire-1936', 2, 'Ghir Kar Aayi Badariya Kaari', 'Rajkumari Calcuttewali', 'eBHh4Rzi_xo', 'Kidar Sharma'),
    ],
  },
  {
    id: 'pm-maya-1936',
    directorId: 'pankaj-mullick',
    title: 'Maya',
    year: 1936,
    cast: 'Jamuna, Pahari Sanyal, Azurie, Nawab, K. C. Dey, Nemo, Jagdish Sethi, Girdharilal Vaid',
    label: 'HMV / Saregama',
    significance:
      'P. C. Barua’s social drama co-scored by Rai Chand Boral and Pankaj Mullick, pairing Pahari Sanyal’s reflective "Gaayeja Gaayeja Beqarar Dil" with K. C. Dey’s "Aayegi Taza Bahaar Mere Bagh Mein".',
    songs: [
      origSong('pm-maya-1936', 1, 'Aaj Sakhi Aayee Milan Kee Raat', 'Harimati', 'GlK9Rcp1iFA', 'A. H. Shor'),
      origSong('pm-maya-1936', 2, 'Gaayeja Gaayeja Beqarar Dill', 'Pahari Sanyal', 'J5xnk1p28n0', 'A. H. Shor'),
      origSong('pm-maya-1936', 3, 'Aayegi Taza Bahaar Mere Bagh Mein', 'K. C. Dey', '4j3duJF_2S4', 'A. H. Shor'),
    ],
  },
  {
    id: 'pm-president-1937',
    directorId: 'pankaj-mullick',
    title: 'President',
    year: 1937,
    cast: 'K. L. Saigal, Leela Desai, Kamlesh Kumari, Prithviraj Kapoor, Jagdish Sethi, Nawab, Bikram Kapoor',
    label: 'HMV / Saregama',
    significance:
      'Co-scored by Rai Chand Boral and Pankaj Mullick for Nitin Bose’s industrial drama (alternately known as Badi Bahen 1937), retaining K. L. Saigal and Pahari Sanyal’s Pankaj Mullick-credited recordings while excluding R. C. Boral’s "Ek Bangla Bane Nyara".',
    songs: [
      origSong('pm-president-1937', 1, 'Naa Koi Prem Ka Rog Lagaye', 'K. L. Saigal', 'kj_1E5xlwww', 'Kidar Sharma'),
      origSong('pm-president-1937', 2, 'Prem Ka Hai Is Jag Me Panth Nirala', 'Pahari Sanyal, K. L. Saigal', 'RyKZ5c1gadQ', 'Kidar Sharma'),
      origSong('pm-president-1937', 3, 'Rahegi Na Badariya Chhai', 'K. L. Saigal', 'XGMvW6PUPrg', 'Kidar Sharma'),
      origSong('pm-president-1937', 4, 'Chandramukhi Ki Shaadi (Gagan Ne Deep Jalaye)', 'K. L. Saigal, Pahari Sanyal, Chorus', 'KGZrLXE37gc', 'Kidar Sharma'),
      origSong('pm-president-1937', 5, 'Door Bahut Door Phir Bhi Tum Itne Nahi Door', 'Bikram Kapoor (Bikram Nahar)', 'rxCv9PqlvEI', 'Kidar Sharma'),
    ],
  },
  {
    id: 'pm-mukti-1937',
    directorId: 'pankaj-mullick',
    title: 'Mukti',
    year: 1937,
    cast: 'P. C. Barua, Kanan Devi, Menaka Devi, Pankaj Mullick, Sailen Choudhury, Amar Mullick, Bikram Kapoor, Indu Mukherjee',
    label: 'HMV / Saregama',
    significance:
      'P. C. Barua’s immortal New Theatres milestone where Pankaj Mullick both starred and composed the Hindi songbook—highlighted by "Kaun Desh Hai Jaana Babu" (adapted from Tagore’s "Diner Sheshe Ghumer Deshe"), Kanan Devi’s "Saanwariya Man Bhaaya Re", and Ghalib’s "Koi Ummeed Bar Nahi Aati".',
    songs: [
      adaptedSong('pm-mukti-1937', 1, 'Kaun Desh Hai Jaana Babu', 'Pankaj Mullick', 'LyWjcdVUGd4', 'Arzoo Lakhnavi (based on Rabindranath Tagore)', ADAPT_SPECS.kaunDesh),
      origSong('pm-mukti-1937', 2, 'Ajab Zindagi Hai', 'Miss Kalyani, Chorus', 'DQU6fhM8qgY', 'Arzoo Lakhnavi'),
      origSong('pm-mukti-1937', 3, 'Bhul Kare Pachhtaye Kaahe', 'Dhumi Khan', 'zPc3pNSP4_c', 'Arzoo Lakhnavi'),
      origSong('pm-mukti-1937', 4, 'Hai Gila Jiska Wahi Ummeed Bar Aa Jayegi', 'Menaka Devi', 'jtr3EQS_v-Y'),
      origSong('pm-mukti-1937', 5, 'Hum Bekason Ka Poochhne Wala Koi Nahi', 'Kalyani', '22dxNnZ-DuI', 'A. H. Shor'),
      origSong('pm-mukti-1937', 6, 'Koi Ummeed Bar Nahi Aati', 'Menaka Devi, P. C. Barua', 'HdEHwMeKX2c', 'Mirza Ghalib, Arzoo Lakhnavi'),
      origSong('pm-mukti-1937', 7, 'Man Ko Mere Moh Liya Teri Ada Ne', 'Menaka Devi', 'ormjMdoNtkw'),
      origSong('pm-mukti-1937', 8, 'Mohe Kalpaye Gayo', 'Pahari Sanyal, Chorus', 'K8SRNgt4cXo', 'A. H. Shor'),
      origSong('pm-mukti-1937', 9, 'Sharabi Soch Na Kar Matwale Dukhbhare Dukhwale', 'Pankaj Mullick, Kalyani', 'gAlgt5-nuKY', 'Prem III'),
      origSong('pm-mukti-1937', 10, 'Saanwariya Man Bhaaya Re', 'Kanan Devi', 'b3U4Cy07KCg', 'Arzoo Lakhnavi'),
    ],
  },
  {
    id: 'pm-dharti-mata-1938',
    directorId: 'pankaj-mullick',
    title: 'Dharti Mata',
    year: 1938,
    cast: 'K. L. Saigal, Kamlesh Kumari, Uma Shashi, K. C. Dey, Nemo, Nawab, Jagdish Sethi, Pankaj Mullick, Prithviraj Kapoor',
    label: 'HMV / Saregama',
    significance:
      'Nitin Bose’s agrarian drama featuring K. L. Saigal’s timeless philosophical "Kisne Yah Sab Khel Rachaya", the jubilant trio "Duniya Rang Rangili Baba", and Pankaj Mullick’s own poignant "Aakhir Woh Din Aaya Aaj".',
    songs: [
      origSong('pm-dharti-mata-1938', 1, 'Kisne Yah Sab Khel Rachaya', 'K. L. Saigal', 'LpgQm6UXEAo', 'Pandit Sudarshan'),
      origSong('pm-dharti-mata-1938', 2, 'Duniya Rang Rangili Baba', 'Uma Devi, Pankaj Mullick, K. L. Saigal', '_6ZQqHEB8kE', 'Pandit Sudarshan'),
      origSong('pm-dharti-mata-1938', 3, 'Ab Mai Kah Karu Kit Jau', 'K. L. Saigal', 'NcTXxZwV_lY', 'Pandit Sudarshan'),
      origSong('pm-dharti-mata-1938', 4, 'Mann Kee Bat Batau', 'K. L. Saigal, Uma Shashi', 'Yc9Z5sU9H8o', 'Pandit Sudarshan'),
      origSong('pm-dharti-mata-1938', 5, 'Aakhir Woh Din Aaya Aaj', 'Pankaj Mullick', 'HIq_JTB9MfM', 'Pandit Sudarshan'),
      origSong('pm-dharti-mata-1938', 6, 'Jaag Sajaniya Navyug Aaya', 'Uma Shashi', '4lOsFWNr888', 'Pandit Sudarshan'),
    ],
  },
  {
    id: 'pm-kapala-kundala-1939',
    directorId: 'pankaj-mullick',
    title: 'Kapala Kundala',
    year: 1939,
    cast: 'Sailen Choudhury, Leela Desai, Najmul Hussain, Kamlesh Kumari, Khemchand Prakash, Jagdish Sethi',
    label: 'HMV / Saregama',
    significance:
      'Bankimchandra Chattopadhyay adaptation forever remembered for Pankaj Mullick’s monumental vocal & orchestral evergreen "Piya Milan Ko Jana".',
    songs: [
      origSong('pm-kapala-kundala-1939', 1, 'Piya Milan Ko Jana', 'Pankaj Mullick', 'xchnkKyn9Rg', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-kapala-kundala-1939', 2, 'Yu Dard Bhare Dil Ki Aawaz Sunayenge', 'Pankaj Mullick', 'pTMDiPW209A', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-kapala-kundala-1939', 3, 'Naiya Jane Kidhar Ko Jaye', 'Najmul Hussain', 'qUvcfC4XJj0', 'A. H. Shor, Arzoo Lakhnavi'),
    ],
  },
  {
    id: 'pm-dushman-1939',
    directorId: 'pankaj-mullick',
    title: 'Dushman',
    year: 1939,
    cast: 'K. L. Saigal, Leela Desai, Najmul Hussain, Kamlesh Kumari, Prithviraj Kapoor, Jagdish Sethi, Dhumi Khan',
    label: 'HMV / Saregama',
    significance:
      'Nitin Bose’s classic crowned by K. L. Saigal’s transcendent four-song suite—"Karun Kya Aas Niraas Bhai", "Pyari Pyari Surato", "Preet Mein Hai Jeevan", and "Man Darapan Hai Jag Saara".',
    songs: [
      origSong('pm-dushman-1939', 1, 'Karun Kyaa Aas Niraas Bhai', 'K. L. Saigal', 'amHdi6xIFMQ', 'Arzoo Lakhnavi'),
      origSong('pm-dushman-1939', 2, 'Pyari Pyari Surato Moh Bhari Murato', 'K. L. Saigal', 'sMbo8LwgxPo', 'Arzoo Lakhnavi'),
      origSong('pm-dushman-1939', 3, 'Preet Mein Hai Jeevan', 'K. L. Saigal', 'PWitfqnGo6w', 'Arzoo Lakhnavi'),
      origSong('pm-dushman-1939', 4, 'Man Darapan Hai Jag Saaraa', 'K. L. Saigal', 'AMWi8iaagCw', 'Arzoo Lakhnavi'),
    ],
  },
  {
    id: 'pm-zindagi-1940',
    directorId: 'pankaj-mullick',
    title: 'Zindagi',
    year: 1940,
    cast: 'K. L. Saigal, Jamuna, Nemo, Pahari Sanyal, Asha Lata, Sitara Devi, Manorama, Shyam Laha',
    label: 'HMV / Saregama',
    significance:
      'Box-office phenomenon directed by P. C. Barua housing one of Hindi cinema’s greatest lullabies, K. L. Saigal’s "So Ja Rajkumari", alongside "Main Kya Janoon Kya Jadoo Hai" and "Deewana Hoon Deewana Hoon".',
    songs: [
      origSong('pm-zindagi-1940', 1, 'Main Kya Janoon Kya Jadoo Hai', 'K. L. Saigal', 'A_6M4VXzHXM', 'Kidar Sharma'),
      origSong('pm-zindagi-1940', 2, 'Deewana Hoon Deewana Hoon Raahat Se Main Begana Hoon', 'K. L. Saigal', 'qmvkgtqA6so', 'Kidar Sharma'),
      origSong('pm-zindagi-1940', 3, 'So Ja Rajkumari So Ja', 'K. L. Saigal', 'qX3PjVsLKu4', 'Kidar Sharma', 'K. L. Saigal’s immortal lullaby composed by Pankaj Mullick—widely cherished as one of pre-Independence Hindi cinema’s crowning melodies.'),
      origSong('pm-zindagi-1940', 4, 'Jeevan Asha Yeh Hai Meri', 'K. L. Saigal', 'MPUCQsAobbU', 'Arzoo Lakhnavi'),
      origSong('pm-zindagi-1940', 5, 'Bichhda Saajan Aaj Mila Hai Mere Man Ka Phool Khila Hai', 'Arona', 'j8vt1i6glXU', 'Kidar Sharma'),
    ],
  },
  {
    id: 'pm-nartaki-1940',
    directorId: 'pankaj-mullick',
    title: 'Nartaki',
    year: 1940,
    cast: 'Leela Desai, Pankaj Mullick, Banoo, Chhabi Biswas, Utpal Sen, Indu Mukherjee, Jagdish Sethi',
    label: 'HMV / Saregama',
    significance:
      'Debaki Bose’s musical triumph starring Pankaj Mullick, anchored by "Yeh Kaun Aaj Aaya Savere Savere", "Madabhari Rut Jawaan Hai", and "Prem Ka Nata Chhuta".',
    songs: [
      origSong('pm-nartaki-1940', 1, 'Yeh Kaun Aaj Aaya Savere Savere', 'Pankaj Mullick', 'U_EFiDG6XMM', 'Arzoo Lakhnavi', 'Signature morning raga composition sung on screen by Pankaj Mullick in Debaki Bose’s Nartaki.'),
      origSong('pm-nartaki-1940', 2, 'Madabhari Rut Jawaan Hai', 'Pankaj Mullick', '3HyRJiRiysE', 'Arzoo Lakhnavi'),
      origSong('pm-nartaki-1940', 3, 'Prem Ka Nata Chhuta', 'Pankaj Mullick', 'ZJXD1SqJhJM', 'Arzoo Lakhnavi'),
      origSong('pm-nartaki-1940', 4, 'Teri Daya Se Ae Dayi Aaj Murad Mil Gayi', 'Pankaj Mullick', 'KimqbbWI_aI', 'Arzoo Lakhnavi'),
      origSong('pm-nartaki-1940', 5, 'Kaun Tujhe Samjhave Moorakh', 'Pankaj Mullick, Chorus', 'bVdlc0uD1Ck', 'Arzoo Lakhnavi'),
      origSong('pm-nartaki-1940', 6, 'Aankh Moond Kar Dhyan Moorakh', 'Radharani', 'OxdmMMKY7Nw', 'Arzoo Lakhnavi'),
      origSong('pm-nartaki-1940', 7, 'Rat Shiv Naam Ki Mala', 'Pankaj Mullick, Chorus', 'qsL0h8V8h80', 'Arzoo Lakhnavi'),
    ],
  },
  {
    id: 'pm-doctor-1941',
    directorId: 'pankaj-mullick',
    title: 'Doctor',
    year: 1941,
    cast: 'Pankaj Mullick, Bharati Devi, Kanan Devi, Ahindra Choudhary, Amar Mullick, Jyoti Prakash, Nemo, Indu Mukherjee',
    label: 'HMV / Saregama',
    significance:
      'Pankaj Mullick’s most celebrated starring musical as actor-composer-singer, yielding eleven preserved songs led by "Guzar Gaya Wo Zamana", "Chale Pavan Ki Chaal", "Mahak Rahi Phulawari", and "Aayi Nit Nayi Rut Ki Bahar Aayi".',
    songs: [
      origSong('pm-doctor-1941', 1, 'Guzar Gaya Wo Zamana Kaisa Kaisa', 'Pankaj Mullick', 'M-V--PDPjbo', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 2, 'Chale Pavan Ki Chaal Jag Me', 'Pankaj Mullick', 'ngCAlpwai9o', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 3, 'Kab Tak Niraas Ki Andhiyaari', 'Pankaj Mullick', 'D_HtMA69C2Y', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 4, 'Aaj Apni Mehnato Ka Mujhko Samara Mil', 'Pankaj Mullick', 'Zx6Lj8xCMEA', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 5, 'Mahak Rahi Phulawari Hamari', 'Pankaj Mullick', 'wpAi6Iz_kQw', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 6, 'Aayi Nit Nayi Rut Ki Bahar Aayi (Male)', 'Pankaj Mullick', '0Yqj0jtxGgE', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 7, 'Ye Titli Ye Titli', 'Pankaj Mullick', 'llKzI4OCIDY', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 8, 'Sajan Badi Suhani Bhor', 'Bharati Devi, Pankaj Mullick', 'AqbS8rnhGoU', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 9, 'Aapan Jiwan Darapan Nyaaraa', 'Bharati Devi', 'Kmt3tatm4EU', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 10, 'Aayi Nit Nayi Rut Ki Bahar Aayi (Female)', 'Bharati Devi', 'edY_9UlxC3E', 'Arzoo Lakhnavi, A. H. Shor'),
      origSong('pm-doctor-1941', 11, 'Bhai Jagat Ujiyari Dekho', 'Pankaj Mullick', 'lz7K1QiNn4E', 'Arzoo Lakhnavi, A. H. Shor'),
    ],
  },
  {
    id: 'pm-meenakshi-1942',
    directorId: 'pankaj-mullick',
    title: 'Meenakshi',
    year: 1942,
    cast: 'Sadhona Bose, Najmul Hussain, Ahindra Choudhary, K. C. Dey, Devbala, Kumar, Jyoti Prakash',
    label: 'HMV / Saregama',
    significance:
      'Modhu Bose’s lyrical romance marked by K. C. Dey’s rich classical vocals ("Koi Le Lo Bhaiya", "Tu Gaaye Jaa Apna Geet") and Radha Rani–Kamal Das’s "Ab Preet Ki Jeet Manaye Sajan".',
    songs: [
      origSong('pm-meenakshi-1942', 1, 'Tu Gaaye Jaa Apna Geet', 'K. C. Dey', 'q4U9DXwb-bE', 'Pandit Bhushan'),
      origSong('pm-meenakshi-1942', 2, 'Koi Le Lo Bhaiya', 'K. C. Dey', '285ft12a6fk', 'Pandit Bhushan'),
      origSong('pm-meenakshi-1942', 3, 'Ab Preet Ki Jeet Manaye Sajan', 'Radha Rani, Kamal Das', 'UJRu6jhdo_M', 'Pandit Bhushan'),
      origSong('pm-meenakshi-1942', 4, 'Mann Murakh Kehna Maan', 'K. C. Dey', 'mZEjq1CcPgA', 'Pandit Bhushan'),
    ],
  },
  {
    id: 'pm-kashinath-1943',
    directorId: 'pankaj-mullick',
    title: 'Kashinath',
    year: 1943,
    cast: 'Asit Baran, Bharati Devi, Sunanda Devi, Manorama Devi, Dilip Bose, Nemo, Utpal Sen, Nawab',
    label: 'HMV / Saregama',
    significance:
      'Nitin Bose’s Sarat Chandra Chattopadhyay adaptation highlighted by young Asit Baran’s breakout vocals ("Mere Bagiya Me Kooke Koyaliya", "Hum Chale Watan Ki Aur") and Radharani’s "Manmohan Mukhda Mod Gaye".',
    songs: [
      origSong('pm-kashinath-1943', 1, 'Manmohan Mukhda Mod Gaye', 'Radharani', 'FJ-qpA329Ss', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 2, 'O Ban Ke Panchi Ban Ke Panchi', 'Radharani', '4hESna_8DDU', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 3, 'Mere Bagiya Me Kooke Koyaliya', 'Asit Baran', 'gocf9tRI-qU', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 4, 'Hum Chale Watan Ki Aur', 'Asit Baran', 'QZBm2CGlnhk', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 5, 'Beet Rahi Pooja Ki Ghadiya', 'Pankaj Mullick', 'uXs3-K_riH0', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 6, 'Lo Shuru Huyee Iss Bar, Ham Me Tum Me Takarar', 'Asit Baran, Bela Mukherjee', 'wBiNfP1JuFA', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 7, 'Mai Jaan Gaya Pehchan Gaya', 'Asit Baran', '4HumPP-kjE4', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 8, 'Mere Dukh Ki Rain Kati', 'Radharani', 'GdkU93z0b1c', 'Pandit Bhushan'),
      origSong('pm-kashinath-1943', 9, 'Roti Vrishbhanu Kumari Nirmohi Ghanshyam', 'Radharani', 'vAQ2fioJSLU', 'Pandit Bhushan'),
    ],
  },
  {
    id: 'pm-meri-bahen-1944',
    directorId: 'pankaj-mullick',
    title: 'Meri Bahen',
    year: 1944,
    cast: 'K. L. Saigal, Sumitra Devi, Nawab, Akhtar Jahan, Tulsi Chakravarty, Devika Mukherjee, Hiralal, Rajlaxmi',
    label: 'Columbia / Saregama',
    significance:
      'Also released as My Sister—marking Pankaj Mullick and K. L. Saigal’s final New Theatres masterwork with immortals "Ai Qaatib-E-Taqadir", "Do Nainaa Matavaare Tihaare", "Chhupo Na Chhupo Na", and "Panchhi Kaahe Hot Udas".',
    songs: [
      origSong('pm-meri-bahen-1944', 1, 'Ai Qaatib-E-Taqadir Mujhe Itanaa Bataa De', 'K. L. Saigal', 'rLNDMWhQUD0', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 2, 'Do Nainaa Matavaare Tihaare, Ham Par Zulm Kare', 'K. L. Saigal', 'Gz_Rd1jYIew'),
      origSong('pm-meri-bahen-1944', 3, 'Chhupo Na Chhupo Na Chhupo Na', 'K. L. Saigal', 'kaFMcJXXNuU', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 4, 'Hai Kis Boot Ki Mohabbat Me', 'K. L. Saigal', 'lj5TYTN9Jws', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 5, 'Mai In Phulo Sang Dolu Re', 'Vimala', '9z379yIGYpY', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 6, 'Jal Jane Do Is Duniya Ko', 'Utpala Sen', 'yzxm1A7Z2QY', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 7, 'Chhupo Na Chhupo Na O Pyari Sajaniya', 'Pankaj Mullick', '0G6qY1EH3e0', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 8, 'Do Naina Matware Tihaare', 'Pankaj Mullick', 'buKcgghOMh4', 'Pandit Bhushan'),
      origSong('pm-meri-bahen-1944', 9, 'Panchhi Kaahe Hot Udas', 'K. L. Saigal', 'AuzJ-5ViYGI', 'Pandit Bhushan'),
    ],
  },
  {
    id: 'pm-oonch-neech-1948',
    directorId: 'pankaj-mullick',
    title: 'Oonch Neech',
    year: 1948,
    cast: 'Paul Mahendra, Bharati Devi, Sumitra Devi, Hiralal, Chandravati, Ansari',
    label: 'HMV / Saregama',
    significance:
      'Post-Independence New Theatres social drama by Hemchander Chunder featuring Utpala Sen’s poignant "Band Jeevan Ki Khidki" and Sudha Mukherjee’s "Phool Kahe Dhanya Hu Mai".',
    songs: [
      origSong('pm-oonch-neech-1948', 1, 'Band Jeevan Ki Khidki', 'Utpala Sen', 'TYw_lG59mbM', 'Ramesh Pandey'),
      origSong('pm-oonch-neech-1948', 2, 'Phool Kahe Dhanya Hu Mai', 'Sudha Mukherjee', 'EtJY_6kjCOc', 'Ramesh Pandey'),
      origSong('pm-oonch-neech-1948', 3, 'Pyar Ki Pehli Ghadi Me', 'Sudha Mukherjee', 'tyuQ5fq3kB0', 'Ramesh Pandey'),
    ],
  },
  {
    id: 'pm-chhota-bhai-1949',
    directorId: 'pankaj-mullick',
    title: 'Chhota Bhai',
    year: 1949,
    cast: 'Molina Devi, Master Shakoor, Rajlaxmi, Asit Sen, Paul Mahendra, Pankaj Mullick',
    label: 'Columbia / Saregama',
    significance:
      'Based on Sarat Chandra Chattopadhyay’s Ramer Sumati, remembered for Utpala Sen’s "Paar Karo Dukhiya Ka Beda" and Master Shakoor’s "Mera Kaun Thikana Jug Me".',
    songs: [
      origSong('pm-chhota-bhai-1949', 1, 'Paar Karo Dukhiya Ka Beda Paar Karo', 'Utpala Sen', 'NhN9FvlQSt0', 'Ramesh Pandey'),
      origSong('pm-chhota-bhai-1949', 2, 'Mera Kaun Thikana Jug Me', 'Master Shakoor', 'jZrjalOJakw', 'Prakash'),
      origSong('pm-chhota-bhai-1949', 3, 'Duniya Me Har Kisi Ki Kismat Juda Juda Hai', 'Manju, Master Shakoor', 'jncy9qtVaJ8', 'Rajendra Krishan'),
    ],
  },
  {
    id: 'pm-manzoor-1949',
    directorId: 'pankaj-mullick',
    title: 'Manzoor',
    year: 1949,
    cast: 'Asit Baran, Bharati Devi, Tulsi Chakravarty, Asha Lata, Chhabi Biswas, Prem Kumari, Latika, Manorama',
    label: 'Columbia / Saregama',
    significance:
      'Complete surviving 6-track New Theatres score driven by Asit Baran, Ila Ghosh, and Utpala Sen ("Rimjhim Rimjhim Barse Pani", "Matwale Naino Se", "Sundar Sapno Me Tumhare").',
    songs: [
      origSong('pm-manzoor-1949', 1, 'Wo Din Na Rahe Rate Na Rahe', 'Ila Ghosh', 'Ccba3HfY_vg', 'Pandit Bhushan'),
      origSong('pm-manzoor-1949', 2, 'Sundar Sapno Me Tumhare', 'Utpala Sen', '80Xfcv-aCdk', 'Pandit Bhushan'),
      origSong('pm-manzoor-1949', 3, 'Hriday Me Phul Rahe Hai Phul', 'Asit Baran', 'oaGWOVJprpo', 'Pandit Bhushan'),
      origSong('pm-manzoor-1949', 4, 'Matwale Naino Se Ras Bhine Baino Se', 'Asit Baran', 'Ei6ZOeurliU', 'Pandit Bhushan'),
      origSong('pm-manzoor-1949', 5, 'Rimjhim Rimjhim Barse Pani', 'Ila Ghosh, Asit Baran', 'MC1HEb6ppQk', 'Pandit Bhushan'),
      origSong('pm-manzoor-1949', 6, 'Aao Sunaye Kahani Tumhen Hum', 'Ila Ghosh', 'UU8j6cKsXKA', 'Prakash'),
    ],
  },
  {
    id: 'pm-roop-kahani-1950',
    directorId: 'pankaj-mullick',
    title: 'Roop Kahani',
    year: 1950,
    cast: 'Asit Baran, Ashita Bose, Khursheed, Natvar, Vijay Kumar, Rajlaxmi',
    label: 'HMV / Saregama',
    significance:
      'Fantasy musical featuring Pankaj Mullick, Utpala Sen, and Asit Baran on "Badal Dal Ne Rajkumari" and "Hum Mastane Albele (Hum Udane Wale Ghode)".',
    songs: [
      origSong('pm-roop-kahani-1950', 1, 'Badal Dal Ne Rajkumari', 'Utpala Sen, Asit Baran, Pankaj Mullick', '63ead00Df1Q', 'Prakash'),
      origSong('pm-roop-kahani-1950', 2, 'Hum Mastane Albele', 'Asit Baran', 'VAQWKp7NYvk', 'Prakash', 'Archival uploads also index this Asit Baran track under its alternate opening line "Hum Udane Wale Ghode".'),
      origSong('pm-roop-kahani-1950', 3, 'Aankho Me Aaya', 'Utpala Sen, Asit Baran', 'nhGisnZ638s', 'Prakash'),
    ],
  },
  {
    id: 'pm-yatrik-1952',
    directorId: 'pankaj-mullick',
    title: 'Yatrik',
    year: 1952,
    cast: 'Vasant Choudhury, Arundhati Devi, Abhi Bhattacharya, Manorama, Rajlaxmi',
    label: 'HMV / Saregama',
    significance:
      'Acclaimed devotional pilgrimage drama integrating Kalidasa’s Kumarasambhavam, Adi Shankaracharya hymns, Meera Bai’s "Prem Lagan Chaayi Re Manwa", and Dhananjay Bhattacharya’s "Too Dhundhata Hai Jisako".',
    songs: [
      origSong('pm-yatrik-1952', 1, 'Too Dhundhata Hai Jisako Bastee Me', 'Dhananjay Bhattacharya', 'pox-J6-oXUc', 'Pandit Bhushan'),
      origSong('pm-yatrik-1952', 2, 'Dil Vaale Dil Gira Hua', 'Dhananjay Bhattacharya', 'qu8368bFL2A', 'Pandit Bhushan'),
      origSong('pm-yatrik-1952', 3, 'Shiv Stotram', 'Pankaj Mullick', 'ifyupmCuP8Q', 'Adi Shankaracharya (Traditional)'),
      origSong('pm-yatrik-1952', 4, 'Ram Naam Ghanshyaam Shiv Naam', 'Beeren Bal', '9g0mryShhSk', 'B A Sharma'),
      origSong('pm-yatrik-1952', 5, 'Prem Lagan Chaayi Re Manwa', 'Binota Chakraborty', 'AARAJrlGocQ', 'Meera Bai'),
      origSong('pm-yatrik-1952', 6, 'Chandrashekhar Traahimaam', 'Pankaj Mullick, Chorus', 'ey3vXcDK6sg', 'Markandeya Purana (Traditional)'),
      origSong('pm-yatrik-1952', 7, 'Asthyuttarasyam Dishi Devathatma', 'Pankaj Mullick', 'nWy0LFQKW4E', 'Kalidasa (Kumarasambhavam)'),
      origSong('pm-yatrik-1952', 8, 'Jai Jai Shiv Omkara', 'Pankaj Mullick', '_CCCE9iZ7pk', 'Traditional Aarti'),
      origSong('pm-yatrik-1952', 9, 'Praatah Smarami Bhavabhit', 'Pankaj Mullick', 'fJPq1SX_eng', 'Adi Shankaracharya'),
      origSong('pm-yatrik-1952', 10, 'Pushpa Ved Pushpvaan', 'Pankaj Awasthi', 'HC0kWgr3PV8', 'Traditional Sanskrit'),
      origSong('pm-yatrik-1952', 11, 'Shrunvantu Vishve Amrutasya Putraha', 'Pankaj Mullick', 'AgKiAbmFUgQ', 'Shvetashvatara Upanishad', 'Opening Vedic invocation from the Shvetashvatara Upanishad; direct link points to the surviving 1952 feature audio opening on this sequence.'),
    ],
  },
  {
    id: 'pm-zalzala-1952',
    directorId: 'pankaj-mullick',
    title: 'Zalzala',
    year: 1952,
    cast: 'Dev Anand, Geeta Bali, Kishore Sahu, Sahu Raji, Sunalini Devi, Manju, Jagdev',
    label: 'HMV / Saregama',
    significance:
      'Paul Zils’s adaptation of Rabindranath Tagore’s Char Adhyay starring Dev Anand and Geeta Bali—pairing five Geeta Dutt solos with Pankaj Mullick’s adaptation of Tagore’s "Khoro Bayu Boy Bege" as "Hai Ho Pawan Chale Zor".',
    songs: [
      origSong('pm-zalzala-1952', 1, 'Kabhi Inko Chahe Kabhi Unko', 'Geeta Dutt', 'NeqZ1VRpMR0', 'Vrajendra Gaur'),
      origSong('pm-zalzala-1952', 2, 'Kaun Sa Tara Chand Ko Pyara', 'Geeta Dutt', 'qZPjAm51vu0', 'Uddhav Kumar'),
      origSong('pm-zalzala-1952', 3, 'Mujhe Wo Dekh Kar Jab Muskurayenge To Kya Hoga', 'Geeta Dutt', 'SFTkrnSCSMY', 'Ali Sardar Jafri'),
      origSong('pm-zalzala-1952', 4, 'Jane Wale De Gaye Hai', 'Geeta Dutt', 'kck7yXb2Il4', 'Vrajendra Gaur'),
      origSong('pm-zalzala-1952', 5, 'O Duniyawalon Pyar Mein Thokar Kha', 'Geeta Dutt', 'wjuKTNDXAfQ', 'Vrajendra Gaur'),
      adaptedSong('pm-zalzala-1952', 6, 'Hai Ho Pawan Chale Zor Lahar Machaaye Shor', 'Pankaj Mullick', '5OfnCDQtFpU', 'Satya Kumar', ADAPT_SPECS.pawanChaleZor),
      origSong('pm-zalzala-1952', 7, 'Aaj Sahi Inkar Magar Kal Karna Hoga', 'Utpala Sen', 'deoGGsQOM9o', 'Uddhav Kumar'),
      origSong('pm-zalzala-1952', 8, 'Hum Toh Galiyon Ke Laal', 'Utpala Sen', 'KEJoLmGDtUo', 'Ali Sardar Jafri'),
      origSong('pm-zalzala-1952', 9, 'Jeevan Naiya Bahti Jaye', 'Pankaj Mullick', 'd8rTPMhuDTQ', 'Ali Sardar Jafri'),
    ],
  },
  {
    id: 'pm-kasturi-1954',
    directorId: 'pankaj-mullick',
    title: 'Kasturi',
    year: 1954,
    cast: 'Nimmi, Sajjan, Bipin Gupta, Anand Prasad, Shammi, Helen, Nakul Mullick',
    label: 'HMV / Saregama',
    significance:
      'Pankaj Mullick’s farewell Hindi film score (co-credited with Jamal Sen), featuring his deeply introspective swan-song solos alongside Binota Chakraborty’s "Mai To Haar Gayi Man" (Jamal Sen’s two Asha Bhosle tracks excluded).',
    songs: [
      origSong('pm-kasturi-1954', 1, 'Apni Veeran Duniya Ki', 'Pankaj Mullick', 'r_ZZHT6x5h8', 'Vrajendra Gaur'),
      origSong('pm-kasturi-1954', 2, 'Apni Preet Ko Dhundh Raha Hu Duniya', 'Pankaj Mullick', '4WSrSebmUZk', 'Vrajendra Gaur'),
      origSong('pm-kasturi-1954', 3, 'Ek Din Pehle Bhi Aaya Tha', 'Pankaj Mullick', '5DXjGiY4N7g', 'Vrajendra Gaur'),
      origSong('pm-kasturi-1954', 4, 'Kahe Hua Nadan Manwa Kahe', 'Dhananjay Bhattacharya', 'wipteGVw3Gg', 'Vrajendra Gaur'),
      origSong('pm-kasturi-1954', 5, 'Tu Hi Bata De Bhool Huyi Kya Meri', 'Pankaj Mullick', '96C4dzV9fZw', 'Vrajendra Gaur'),
      origSong('pm-kasturi-1954', 6, 'Main To Haar Gayi Man (Ja Re Ja Faagan)', 'Binota Chakraborty', 'mgqMkqf3S7Q', 'Vrajendra Gaur'),
    ],
  },
];
