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
  puchoNaYaar: {
    adaptationType: 'inspired',
    originalSongTitle: 'Puchho Na Yaar Kya Hua (Zamane Ko Dikhana Hai)',
    originalArtist: 'R. D. Burman / Asha Bhosle & Mohammed Rafi',
    originalYear: '1981',
    originCategory: 'Indian Folk & Classical',
    adaptationNotes:
      'Homage and melodic re-interpretation drawing directly upon R. D. Burman’s immortal 1981 Zamane Ko Dikhana Hai duet ("Puchho Na Yaar Kya Hua").',
    originalLink: ytWatch('Mp5n8SwuQ2Y'),
    referenceSource: 'Sur & Source · Sandeep Chowta Mast Homage Ledger',
  },
  mainTereDilKiMalika: {
    adaptationType: 'copied',
    originalSongTitle: 'Andorinha Preta (Brazilian Love Song)',
    originalArtist: 'Breno Ferreira / Nat King Cole',
    originalYear: '1957',
    originCategory: 'Western Pop & Ambient',
    adaptationNotes:
      'Documented ITWOFS adaptation lifting the signature melody of Breno Ferreira’s "Andorinha Preta", popularized internationally by Nat King Cole as "Brazilian Love Song".',
    originalLink: ytWatch('FjQglD22edA'),
    referenceSource: 'ITWOFS · Sandeep Chowta Entry',
  },
  regansTheme: {
    adaptationType: 'copied',
    originalSongTitle: "Regan's Theme (Exorcist II: The Heretic)",
    originalArtist: 'Ennio Morricone',
    originalYear: '1977',
    originCategory: 'Western Pop & Ambient',
    adaptationNotes:
      'Documented ITWOFS adaptation built around the haunting orchestral chord progression and melodic phrasing of Ennio Morricone’s "Regan\'s Theme (Finale)" from Exorcist II: The Heretic.',
    originalLink: ytWatch('A8sI3FMZR8M'),
    referenceSource: 'ITWOFS · Sandeep Chowta Entry',
  },
  eireann: {
    adaptationType: 'copied',
    originalSongTitle: 'Eireann (Volume 2: Release)',
    originalArtist: 'Afro Celt Sound System',
    originalYear: '1999',
    originCategory: 'Western Pop & Ambient',
    adaptationNotes:
      'Documented ITWOFS adaptation borrowing the driving electronic–Celtic groove, rhythmic cadence, and melodic phrasing of Afro Celt Sound System’s "Eireann" (1999).',
    originalLink: ytWatch('V5vTpPPITqg'),
    referenceSource: 'ITWOFS · Sandeep Chowta Entry',
  },
  vampireHunters: {
    adaptationType: 'copied',
    originalSongTitle: "Vampire Hunters (Bram Stoker's Dracula)",
    originalArtist: 'Wojciech Kilar',
    originalYear: '1992',
    originCategory: 'Western Pop & Ambient',
    adaptationNotes:
      'Documented ITWOFS adaptation incorporating the menacing minor-key brass/string ostinato from Wojciech Kilar’s "Vampire Hunters" (credited as "W. Killar" on the film’s audio inlay).',
    originalLink: ytWatch('zCmpylsylDU'),
    referenceSource: 'ITWOFS & Album Inlay Credit ("W. Killar") · Sandeep Chowta',
  },
};

export const SANDEEP_CHOWTA_MOVIES: MovieEntry[] = [
  {
    id: 'sch-mast-1999',
    directorId: 'sandeep-chowta',
    title: 'Mast',
    year: 1999,
    cast: 'Aftab Shivdasani, Urmila Matondkar, Antara Mali, Dalip Tahil, Smita Jaykar',
    label: 'Venus / Ishtar Music',
    significance:
      'Sandeep Chowta’s breakthrough Hindi debut soundtrack for Ram Gopal Varma—blending electronica grooves, Sunidhi Chauhan’s breakout title vocals, Sonu Nigam’s "Aasman Ne", and ITWOFS-noted adaptations of Nat King Cole and R. D. Burman; consolidated duplicate HGM listings for "Aasman Kehta Hai Rab Se".',
    songs: [
      origSong(
        'sch-mast-1999',
        1,
        'Mast (Uske Siwa Kuch Yaad Nahi)',
        'Sandeep Chowta, Sunidhi Chauhan',
        'zr0zBipBneY',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-mast-1999',
        2,
        'Ruki Ruki Thi Zindagi',
        'Sunidhi Chauhan, Sonu Nigam',
        '72fmMAzCQBs',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-mast-1999',
        3,
        'Aasman Ne (Aasman Kehta Hai Rab Se)',
        'Sonu Nigam',
        '08lTsQUYmJE',
        'Nitin Raikwar'
      ),
      adaptedSong(
        'sch-mast-1999',
        4,
        'Pucho Na Yaar Kya Hua',
        'Sonu Nigam, Sadhana Sargam, Nitin Raikwar',
        'fMWpNpj9tk8',
        'Nitin Raikwar',
        ADAPT_SPECS.puchoNaYaar
      ),
      origSong(
        'sch-mast-1999',
        5,
        'Hey Rama Krishna',
        'Asha Bhosle',
        'gH5If3-Cn1g',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-mast-1999',
        6,
        'Suna Tha Dekha Na Tha',
        'Sunidhi Chauhan, Sonu Nigam',
        'GXxLs85Msoc',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-mast-1999',
        7,
        'Main Mast (Tere Siwa Kuch Yaad Nahi)',
        'Sunidhi Chauhan',
        '_GGRlsy6gbQ',
        'Nitin Raikwar'
      ),
      adaptedSong(
        'sch-mast-1999',
        8,
        'Main Tere Dil Ki Malika',
        'Asha Bhosle, Sonu Nigam',
        'tjvo1kH0Yiw',
        'Nitin Raikwar',
        ADAPT_SPECS.mainTereDilKiMalika
      ),
      origSong(
        'sch-mast-1999',
        9,
        'Na Govinda',
        'Asha Bhosle',
        '63ru8gkjnCY',
        'Nitin Raikwar'
      ),
    ],
  },
  {
    id: 'sch-jungle-2000',
    directorId: 'sandeep-chowta',
    title: 'Jungle',
    year: 2000,
    cast: 'Fardeen Khan, Urmila Matondkar, Suniel Shetty, Sushant Singh, Kashmira Shah, Makrand Deshpande',
    label: 'Universal Music India / Tips',
    significance:
      'Percussion-charged forest thriller score pairing atmospheric tribal grooves with commercial hits like "Do Pyar Karne Wale", "Patli Kamar", and "Aiyo Aiyo Rama"; two album instrumentals ("Racing The Jungle", "The Soul Of Jungle") are excluded.',
    songs: [
      origSong(
        'sch-jungle-2000',
        1,
        'Do Pyar Karne Wale',
        'Sunidhi Chauhan, Sonu Nigam',
        'LmbCYJJqwdU',
        'Sameer'
      ),
      origSong(
        'sch-jungle-2000',
        2,
        'Patli Kamar',
        'Jolly Mukherjee, Sandeep Chowta, Sapna Awasthi, Sukhwinder Singh',
        'P-pGWDhmPP0',
        'Sameer'
      ),
      origSong(
        'sch-jungle-2000',
        3,
        'Aiyo Aiyo Rama',
        'Makrand Deshpande, Sunidhi Chauhan, Sonu Nigam, Sowmya Raoh',
        '9fOxDgciV8A',
        'Sameer'
      ),
      origSong(
        'sch-jungle-2000',
        4,
        'Sorry Baba Sorry',
        'Sadhana Sargam, Sonu Nigam',
        'jX9QCfAT4Dk',
        'Sameer'
      ),
      origSong(
        'sch-jungle-2000',
        5,
        'Jaan Kahaan Hai Tu',
        'Kumar Sanu, Sunidhi Chauhan',
        'tmFIhqCFYfA',
        'Sameer'
      ),
      origSong(
        'sch-jungle-2000',
        6,
        'Pehli Baar Jo Dekha',
        'Sonu Nigam, Sunidhi Chauhan',
        '1sFhRmGv5wc',
        'Sameer'
      ),
    ],
  },
  {
    id: 'sch-pyaar-tune-kya-kiya-2001',
    directorId: 'sandeep-chowta',
    title: 'Pyaar Tune Kya Kiya',
    year: 2001,
    cast: 'Fardeen Khan, Urmila Matondkar, Sonali Kulkarni, Suresh Oberoi',
    label: 'Venus / Ishtar Music',
    significance:
      'Chartbusting romantic-thriller soundtrack anchored by "Kambakht Ishq" and K. S. Chithra’s haunting title ballad—extensively analyzed on ITWOFS alongside Chowta’s inlay credit to Wojciech Kilar.',
    songs: [
      adaptedSong(
        'sch-pyaar-tune-kya-kiya-2001',
        1,
        'Pyaar Tune Kya Kiya',
        'Alka Yagnik, Sonu Nigam, K. S. Chithra',
        'sdzap1W34FY',
        'Nitin Raikwar',
        ADAPT_SPECS.regansTheme
      ),
      adaptedSong(
        'sch-pyaar-tune-kya-kiya-2001',
        2,
        'Kambakht Ishq',
        'Asha Bhosle, Sonu Nigam, Sukhwinder Singh',
        'I2tg1Kvhjy8',
        'Nitin Raikwar',
        ADAPT_SPECS.eireann
      ),
      origSong(
        'sch-pyaar-tune-kya-kiya-2001',
        3,
        'Mujhko Khuda Ne De Diya (Jaana)',
        'Kavita Krishnamurthy, Sonu Nigam',
        'LaDFsyG1onQ',
        'Nitin Raikwar'
      ),
      adaptedSong(
        'sch-pyaar-tune-kya-kiya-2001',
        4,
        'Roundhe Hai Mujhko Tera Pyaar (Pt. 1)',
        'Alisha Chinai, Sowmya Raoh',
        'Ykis7ix3QXw',
        'Nitin Raikwar',
        ADAPT_SPECS.vampireHunters
      ),
      origSong(
        'sch-pyaar-tune-kya-kiya-2001',
        5,
        'Ku Ku Ku',
        'Sonu Nigam',
        'PszThKuIIaE',
        'Nitin Raikwar'
      ),
      adaptedSong(
        'sch-pyaar-tune-kya-kiya-2001',
        6,
        'Kambakht Ishq (Remix)',
        'Asha Bhosle, Sukhwinder Singh, Sonu Nigam',
        'CTGFzA-x03U',
        'Nitin Raikwar',
        ADAPT_SPECS.eireann
      ),
      adaptedSong(
        'sch-pyaar-tune-kya-kiya-2001',
        7,
        'Roundhe Hai Mujhko Tera Pyaar (Pt. 2)',
        'Sowmya Raoh',
        'O7FNUgYcOOY',
        'Nitin Raikwar',
        ADAPT_SPECS.vampireHunters
      ),
      adaptedSong(
        'sch-pyaar-tune-kya-kiya-2001',
        8,
        'Pyaar Tune Kya Kiya (Sad)',
        'K. S. Chithra',
        'rDpFOU_NQ7s',
        'Nitin Raikwar',
        ADAPT_SPECS.regansTheme
      ),
    ],
  },
  {
    id: 'sch-company-2002',
    directorId: 'sandeep-chowta',
    title: 'Company',
    year: 2002,
    cast: 'Ajay Devgn, Vivek Oberoi, Mohanlal, Manisha Koirala, Antara Mali, Seema Biswas, Eesha Koppikhar',
    label: 'T-Series / Eros',
    significance:
      'Ram Gopal Varma’s underworld classic uniting street realism with iconic songs—"Khallas", Jaideep Sahni’s satirical "Ganda Hai Par Dhandha Hai Ye", and Altaf Raja’s "Tumse Kitna Pyar Hai"; two album instrumentals ("A Shot Of Company", "Malik\'s Soul") are excluded.',
    songs: [
      origSong(
        'sch-company-2002',
        1,
        'Tumse Kitna Pyar Hai',
        'Altaf Raja',
        'FX1y7SU7ygs',
        'Taabish Romani'
      ),
      origSong(
        'sch-company-2002',
        2,
        'Ganda Hai Par Dhandha Hai Ye',
        'Sandeep Chowta',
        '3JzH50wPDLo',
        'Jaideep Sahni'
      ),
      origSong(
        'sch-company-2002',
        3,
        'Khallas (Bachke Tu Rahna Re)',
        'Asha Bhosle, Sapna Awasthi, Sudesh Bhosle',
        'vt8cSLswQWc',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-company-2002',
        4,
        'Aankhon Mein Raho',
        'Sowmya Raoh',
        '8CM57Sx0lRM',
        'Taabish Romani'
      ),
      origSong(
        'sch-company-2002',
        5,
        'Khallas (Remix)',
        'Asha Bhosle, Sapna Awasthi, Sudesh Bhosle',
        'w0Ra9IkNWt4',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-company-2002',
        6,
        'Pyar Pyar Mein',
        'Babul Supriyo, Sonali Vajpayee',
        'aORIMTjBaxg',
        'Nitin Raikwar'
      ),
    ],
  },
  {
    id: 'sch-jaani-dushman-2002',
    directorId: 'sandeep-chowta',
    title: 'Jaani Dushman: Ek Anokhi Kahani',
    year: 2002,
    cast: 'Sunny Deol, Akshay Kumar, Suniel Shetty, Sonu Nigam, Manisha Koirala, Armaan Kohli, Rambha',
    label: 'T-Series',
    significance:
      'Guest composition by Sandeep Chowta featuring Sonu Nigam’s eccentric comic rap-number "Arz Kiya Hai (Javed Bhai So Rele)"; co-composers Anand Raj Anand and Anand–Milind’s remaining tracks are excluded.',
    songs: [
      origSong(
        'sch-jaani-dushman-2002',
        1,
        'Arz Kiya Hai (Javed Bhai So Rele)',
        'Sonu Nigam',
        '-PQvBVLCnyc',
        'Nitin Raikwar'
      ),
    ],
  },
  {
    id: 'sch-yeh-kaisi-mohabbat-2002',
    directorId: 'sandeep-chowta',
    title: 'Yeh Kaisi Mohabbat',
    year: 2002,
    cast: 'Krishna Abhishek, Deeksha, Sharad Kapoor, Viveka Babajee, Deepak Tijori, Mukesh Rishi',
    label: 'T-Series',
    significance:
      'Melodic solo romantic score pairing Sandeep Chowta with lyricist Nitin Raikwar across all seven vocal tracks sung by Alka Yagnik, Kumar Sanu, Sonu Nigam, Sunidhi Chauhan, Shaan, K. S. Chithra, and Sukhwinder Singh.',
    songs: [
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        1,
        'Akeli Hai Raat',
        'Alka Yagnik',
        'tVvPNfeqSfk',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        2,
        'Din Jawani Ke Hain Chaar',
        'Sunidhi Chauhan',
        'Dfl5hnC3r14',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        3,
        'Jhool Jhool (Duniya Mein Jeena Hai Toh)',
        'Sonu Nigam',
        '7j9Z19CPUjQ',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        4,
        'Pyar Hai Tumse',
        'K. S. Chithra, Shaan',
        'RCo76wsE1fU',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        5,
        'Main Hoon Akela',
        'Sukhwinder Singh',
        'gdAsV0BhSAM',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        6,
        'Mere Khuda Tu Mujhe Bata De',
        'Alka Yagnik',
        'SEgkRtYFZR4',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-yeh-kaisi-mohabbat-2002',
        7,
        'Yeh Kaisi Mohabbat Hai',
        'Kumar Sanu, Alka Yagnik',
        'KCECbEu4kig',
        'Nitin Raikwar'
      ),
    ],
  },
  {
    id: 'sch-bollywood-hollywood-2002',
    directorId: 'sandeep-chowta',
    title: 'Bollywood/Hollywood',
    year: 2002,
    cast: 'Rahul Khanna, Lisa Ray, Moushumi Chatterjee, Dina Pathak, Kulbhushan Kharbanda, Akshaye Khanna (Guest)',
    label: 'Times Music',
    significance:
      'Deepa Mehta’s Hindi-English diaspora musical comedy anchored by Chowta’s sparkling Hindi tracks ("Rang Rang", "Dil Kabutarkhana Hai", "Sooni Hawa", "Sona Sona Roop Hai", "Krishna Hare") and rock-pop number "If The Shoe Fits". Three album cuts lacking embeddable YouTube uploads ("Sooni Hawa (Female)", "Krishna Hare (Male)", and Chowta’s "Chin Chin Choo" cover) plus instrumental "Salsa" are omitted.',
    songs: [
      origSong(
        'sch-bollywood-hollywood-2002',
        1,
        'Rang Rang (Rooftop Party)',
        'Alisha Chinai, Sonu Nigam',
        '4YyrEy_d3CA',
        'Ajay Virmani'
      ),
      origSong(
        'sch-bollywood-hollywood-2002',
        2,
        'Sooni Hawa (Male Version)',
        'Sonu Nigam',
        '_Kj7wj9DBZU',
        'Jaideep Sahni'
      ),
      origSong(
        'sch-bollywood-hollywood-2002',
        3,
        'Dil Kabutarkhana Hai',
        'Sonu Nigam',
        'jIbknncxxP4',
        'Ajay Virmani, Jaideep Sahni'
      ),
      origSong(
        'sch-bollywood-hollywood-2002',
        4,
        'Krishna Hare (Female Version)',
        'Sowmya Raoh',
        'oto2oiMEs1M',
        'Sowmya Raoh'
      ),
      origSong(
        'sch-bollywood-hollywood-2002',
        5,
        'Sona Sona Roop Hai',
        'Alisha Chinai, Sonu Nigam',
        '1cHyOSN9gxU',
        'Taabish Romani'
      ),
      origSong(
        'sch-bollywood-hollywood-2002',
        6,
        'If The Shoe Fits',
        'Sunitha Sarathy',
        'tH4Z2-eQ6b8',
        'Mark Cassius'
      ),
    ],
  },
  {
    id: 'sch-dum-2003',
    directorId: 'sandeep-chowta',
    title: 'Dum',
    year: 2003,
    cast: 'Vivek Oberoi, Diya Mirza, Atul Kulkarni, Mukesh Rishi, Sushant Singh, Yana Gupta (Guest)',
    label: 'Sony Music / Columbia',
    significance:
      'High-octane action soundtrack famed for Sonu Kakkar’s viral club anthem "Babuji Zara Dheere Chalo", "Sunta Jaa", "Dil Hi Dil Mein", and the thundering title tracks by Chowta and Sonu Nigam.',
    songs: [
      origSong(
        'sch-dum-2003',
        1,
        'Babuji Zara Dheere Chalo',
        'Sonu Kakkar, Sukhwinder Singh',
        'bPOSLc9Opdc',
        'Sameer'
      ),
      origSong(
        'sch-dum-2003',
        2,
        'Sunta Jaa (Dildara)',
        'Jolly Mukherjee, Sowmya Raoh, Sukhwinder Singh',
        'wQHR_wXbRnM',
        'Abbas Tyrewala'
      ),
      origSong(
        'sch-dum-2003',
        3,
        'Dum (Jaan Mein Dum)',
        'Sandeep Chowta',
        '4WKCSDGOJrc',
        'Abbas Tyrewala'
      ),
      origSong(
        'sch-dum-2003',
        4,
        'Dil Hi Dil Mein',
        'Sonu Nigam, Sowmya Raoh',
        'ep7WDg1NGho',
        'Abbas Tyrewala'
      ),
      origSong(
        'sch-dum-2003',
        5,
        'Jeena (Ho Tere Liye)',
        'Sowmya Raoh, Sonu Nigam',
        'tnPmxDUsZN0',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-dum-2003',
        6,
        'Someday (Lovina Lovina)',
        'Anuradha Sriram, Lesle Lewis',
        'gLW8Cac3LSo',
        'Nitin Raikwar'
      ),
      origSong(
        'sch-dum-2003',
        7,
        'Babuji Zara Dheere Chalo (Remix)',
        'Sonu Kakkar, Sukhwinder Singh',
        'StTmuEwDANk',
        'Sameer'
      ),
      origSong(
        'sch-dum-2003',
        8,
        'Dum (Version 2)',
        'Sonu Nigam',
        'K4jLSRjfEz4',
        'Abbas Tyrewala'
      ),
    ],
  },
  {
    id: 'sch-samay-2003',
    directorId: 'sandeep-chowta',
    title: 'Samay: When Time Strikes',
    year: 2003,
    cast: 'Sushmita Sen, Jackie Shroff, Sushant Singh, Tushar Dalvi, Deepak Dobriyal',
    label: 'Saregama',
    significance:
      'Atmospheric noir thriller featuring Sowmya Raoh’s brooding vocal trio ("Laila Laila", "Zindagi Yeh Pal", "Losing To Win"); R. D. Burman DJ remixes ("Aaj Ki Raat" by DJ Narayan / Jayanta Pathak, "Jab Andhera Hota Hai" by Amit Das) and four album instrumentals are strictly excluded.',
    songs: [
      origSong(
        'sch-samay-2003',
        1,
        'Laila Laila',
        'Sowmya Raoh',
        'YopnnfXrpPs',
        'Abbas Tyrewala'
      ),
      origSong(
        'sch-samay-2003',
        2,
        'Zindagi (Zindagi Yeh Pal)',
        'Sowmya Raoh',
        'vZqhe0sGQWw',
        'Abbas Tyrewala'
      ),
      origSong(
        'sch-samay-2003',
        3,
        'Losing To Win (Zindagi Reprise)',
        'Sowmya Raoh',
        'nimh4Nt7oNM',
        'Abbas Tyrewala'
      ),
    ],
  },
  {
    id: 'sch-boom-2003',
    directorId: 'sandeep-chowta',
    title: 'Boom',
    year: 2003,
    cast: 'Amitabh Bachchan, Jackie Shroff, Gulshan Grover, Zeenat Aman, Katrina Kaif, Madhu Sapre, Padma Lakshmi',
    label: 'Tips / Quest',
    significance:
      'Avant-garde fashion-crime soundtrack led by Chowta’s three vocal numbers ("Dope The Pope", "Ramp-Age", "Seduction Saavariya"); tracks by Groove Armada, Talvin Singh, Panjabi MC, Rishi Rich, Jez Humble, N.O.H.A., and Chowta’s two instrumentals ("Two Dons", "Crawford Market Feeling") are excluded.',
    songs: [
      origSong(
        'sch-boom-2003',
        1,
        'Dope The Pope',
        'Sukhwinder Singh, Sowmya Raoh',
        '9fdGgaSRZgA',
        'Sandeep Chowta'
      ),
      origSong(
        'sch-boom-2003',
        2,
        'Ramp-Age',
        'Sowmya Raoh',
        '6m-p5rlDifI',
        'Sandeep Chowta'
      ),
      origSong(
        'sch-boom-2003',
        3,
        'Seduction Saavariya',
        'Sonu Kakkar, Sunitha Sarathy',
        'tzd25IlXDpI',
        'Sandeep Chowta'
      ),
    ],
  },
  {
    id: 'sch-sandwich-2006',
    directorId: 'sandeep-chowta',
    title: 'Sandwich',
    year: 2006,
    cast: 'Govinda, Raveena Tandon, Mahima Chaudhry, Satish Shah, Reema Lagoo',
    label: 'T-Series',
    significance:
      'Delayed 2003 audio release (originally titled Hum Do Hamaara Ek) with four Sandeep Chowta compositions led by Asha Bhosle & Sonu Nigam’s "Hum Tum Hain Tanhai Hai" and "Zahreela Gussa"; co-composers Rajesh Gupta, Sukhwinder Singh, and Aadesh Shrivastava’s tracks are excluded.',
    songs: [
      origSong(
        'sch-sandwich-2006',
        1,
        'Hum Tum Hain Tanhai Hai',
        'Asha Bhosle, Sonu Nigam',
        '9dg5FdXwl7I',
        'Taabish Romani'
      ),
      origSong(
        'sch-sandwich-2006',
        2,
        'Zahreela Gussa',
        'Sonu Nigam',
        'chBPH2NXOjU',
        'Taabish Romani'
      ),
      origSong(
        'sch-sandwich-2006',
        3,
        'Bahut Chalu Hai Saala',
        'Sonu Nigam, Hema Sardesai, Govinda',
        'ntdOM3r0fBU',
        'Farhad'
      ),
      origSong(
        'sch-sandwich-2006',
        4,
        'Bedhadak (Karta Hai Pyar Kisi Se)',
        'Jaspinder Narula, Sudesh Bhosle',
        '0thT4KOPvYw',
        'Nitin Raikwar'
      ),
    ],
  },
  {
    id: 'sch-sunday-2008',
    directorId: 'sandeep-chowta',
    title: 'Sunday',
    year: 2008,
    cast: 'Ajay Devgn, Ayesha Takia, Arshad Warsi, Irrfan Khan, Tusshar Kapoor, Esha Deol (Guest)',
    label: 'T-Series',
    significance:
      'Guest rock-groove contribution "Missing Sunday" (and its remix) composed by Sandeep Chowta alongside background score; remaining tracks by Shibani Kashyap, Suroor, Daler Mehndi, Raghav Sachar, and Amar Mohile are excluded.',
    songs: [
      origSong(
        'sch-sunday-2008',
        1,
        'Missing Sunday',
        'Earl Edgar D’Souza, Suraj Jagan, Mahua Kamat',
        'P6enRDFi8gk',
        'Farhad–Sajid'
      ),
      origSong(
        'sch-sunday-2008',
        2,
        'Missing Sunday (Remix)',
        'Gaurav, Tanay',
        'HpDN7QWNrxc',
        'Farhad–Sajid'
      ),
    ],
  },
  {
    id: 'sch-mukhbiir-2008',
    directorId: 'sandeep-chowta',
    title: 'Mukhbiir',
    year: 2008,
    cast: 'Sammir Dattani, Om Puri, Suniel Shetty, Raima Sen, Jackie Shroff, Sushant Singh',
    label: 'Sony BMG',
    significance:
      'Single Sandeep Chowta track "Jeena Hai Jeena Hai Marke Bhi" performed by Sonu Kakkar; remaining multi-composer songs by Shashi Preetam, Karthik Raja, and Pritam Chakraborty are excluded.',
    songs: [
      origSong(
        'sch-mukhbiir-2008',
        1,
        'Jeena Hai Jeena Hai Marke Bhi',
        'Sonu Kakkar',
        'qvoYDqrnrFE',
        'Iqbal Patni, P. K. Mishra'
      ),
    ],
  },
  {
    id: 'sch-not-a-love-story-2011',
    directorId: 'sandeep-chowta',
    title: 'Not A Love Story',
    year: 2011,
    cast: 'Mahie Gill, Deepak Dobriyal, Ajay Gehi, Zakir Hussain, Urmila Matondkar (Guest)',
    label: 'Tips Music',
    significance:
      'Sandeep Chowta’s haunting "Woh Ek Pal Chhina Kal" sung by Neha Kakkar & Arijit Datta; co-composers Dharam–Sandeep’s "Jab Se Mein Choti Thi" versions and Amar Mohile’s "Rangeela Re" recreations are strictly excluded.',
    songs: [
      origSong(
        'sch-not-a-love-story-2011',
        1,
        'Woh Ek Pal Chhina Kal',
        'Neha Kakkar, Arijit Datta',
        'xj6TC0wSo0c',
        'Vayu, Shabbir Ahmed'
      ),
    ],
  },
  {
    id: 'sch-saheb-biwi-aur-gangster-returns-2013',
    directorId: 'sandeep-chowta',
    title: 'Saheb, Biwi Aur Gangster Returns',
    year: 2013,
    cast: 'Jimmy Sheirgill, Mahie Gill, Irrfan Khan, Soha Ali Khan, Raj Babbar, Mugdha Godse',
    label: 'Times Music / Junglee Music',
    significance:
      'Critically praised return to Hindi cinema blending Piyush Mishra’s satirical "Bas Chal Kapat", Devaki Pandit’s classical "Kona Kona Dil Ka", Sowmya Raoh’s "Idhar Gire", Paroma P. Dasgupta’s "Media Se", and Jazzy B’s Punjabi anthem "Jugni"; bonus track "Dukh Thor Ditte Jugni" (by Mukhtar Sahota) is excluded.',
    songs: [
      origSong(
        'sch-saheb-biwi-aur-gangster-returns-2013',
        1,
        'Bas Chal Kapat',
        'Piyush Mishra',
        'EfGhhdYA3jY',
        'Sandeep Nath'
      ),
      origSong(
        'sch-saheb-biwi-aur-gangster-returns-2013',
        2,
        'Media Se',
        'Paroma P. Dasgupta',
        '2mtvQX8vpDw',
        'Sandeep Nath'
      ),
      origSong(
        'sch-saheb-biwi-aur-gangster-returns-2013',
        3,
        'Kona Kona Dil Ka',
        'Devaki Pandit',
        'RpLP309wwlE',
        'Sandeep Nath'
      ),
      origSong(
        'sch-saheb-biwi-aur-gangster-returns-2013',
        4,
        'Idhar Gire',
        'Sowmya Raoh',
        'iih2IMC1nI0',
        'Kausar Munir'
      ),
      origSong(
        'sch-saheb-biwi-aur-gangster-returns-2013',
        5,
        'Jugni',
        'Jazzy B',
        'IiTfHLs_5gU',
        'Madok, Juggi Singh'
      ),
    ],
  },
  {
    id: 'sch-khwaabb-2014',
    directorId: 'sandeep-chowta',
    title: 'Khwaabb',
    year: 2014,
    cast: 'Navdip Singh, Simer Motiani, Bajrangbali Singh, Nafisa Ali',
    label: 'Zee Music Company',
    significance:
      'Sandeep Chowta’s inspiring sports-drama title track sung by Sonu Nigam and penned by Sameer; Sajjad Ali Chandwani’s "Shamein" and "Tv Ko Dekh" on the same album are excluded.',
    songs: [
      origSong(
        'sch-khwaabb-2014',
        1,
        'Khwaabb (Ye Hai Khwaab)',
        'Sonu Nigam',
        '-NWmryu7b3I',
        'Sameer'
      ),
    ],
  },
];
