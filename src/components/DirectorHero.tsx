import React, { useMemo, useRef, useState } from 'react';
import { Disc3 } from 'lucide-react';
import { DirectorId, DirectorProfile } from '../types/archive';
import cassetteArchiveImg from '../assets/images/bollywood_cassette_archive_1794559716635.jpg';
import vintageDeskImg from '../assets/images/vintage_music_desk_1794559717261.jpg';

export interface DirectorStats {
  totalMovies: number;
  totalSongs: number;
  copiedOrInspiredCount: number;
  originalCount: number;
}

interface DirectorHeroProps {
  directors: DirectorProfile[];
  activeDirectorId: DirectorId;
  onSelectDirector: (id: DirectorId) => void;
  stats: DirectorStats;
  directorStatsMap?: Record<DirectorId, DirectorStats>;
}

export const DirectorHero: React.FC<DirectorHeroProps> = ({
  directors,
  activeDirectorId,
  onSelectDirector,
  stats,
  directorStatsMap,
}) => {
  const [imgError, setImgError] = useState(false);
  const [hoveredDirectorId, setHoveredDirectorId] = useState<DirectorId | null>(
    null
  );
  const [popoverCoords, setPopoverCoords] = useState<{
    left: number;
    top: number;
  } | null>(null);
  const tablistWrapperRef = useRef<HTMLDivElement | null>(null);

  const sortedDirectors = useMemo(
    () =>
      [...directors].sort((a, b) =>
        a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })
      ),
    [directors]
  );

  const activeDirector =
    sortedDirectors.find((d) => d.id === activeDirectorId) ?? sortedDirectors[0];

  const hoveredDirector = hoveredDirectorId
    ? sortedDirectors.find((d) => d.id === hoveredDirectorId) ?? null
    : null;

  const hoveredStats =
    hoveredDirectorId && directorStatsMap
      ? directorStatsMap[hoveredDirectorId]
      : hoveredDirectorId === activeDirectorId
        ? stats
        : undefined;

  const openHoverCard = (directorId: DirectorId, targetEl: HTMLElement) => {
    const container = tablistWrapperRef.current;
    if (!container) {
      setHoveredDirectorId(directorId);
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const btnRect = targetEl.getBoundingClientRect();
    const cardWidth = Math.min(340, containerRect.width);

    const idealLeft =
      btnRect.left - containerRect.left + btnRect.width / 2 - cardWidth / 2;
    const clampedLeft = Math.max(
      0,
      Math.min(idealLeft, containerRect.width - cardWidth)
    );
    const top = btnRect.bottom - containerRect.top + 8;

    setPopoverCoords({ left: clampedLeft, top });
    setHoveredDirectorId(directorId);
  };

  const closeHoverCard = (directorId?: DirectorId) => {
    setHoveredDirectorId((prev) =>
      !directorId || prev === directorId ? null : prev
    );
  };

  const heroImageUrl =
    activeDirectorId === 'nadeem-shravan' ? cassetteArchiveImg : vintageDeskImg;

  return (
    <section id="director-tabs" className="scroll-mt-20 pt-8 pb-10 border-b border-[#E4DDD0]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Director Tabs Switcher (alphabetical A–Z, wrapped/stacked cleanly with hover stats card) */}
        <div className="pb-6 mb-8 border-b border-[#E4DDD0] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B655D] font-medium">
              Select Music Director (A–Z)
            </span>
            <p className="text-xs text-[#6B655D]">
              Hover any composer for quick counts · Click to open full catalog
            </p>
          </div>

          <div
            ref={tablistWrapperRef}
            className="relative"
            onMouseLeave={() => closeHoverCard()}
          >
            <div
              role="tablist"
              aria-label="Bollywood Music Directors"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EDE4] rounded-lg"
            >
              {sortedDirectors.map((director) => {
                const isActive = director.id === activeDirectorId;
                return (
                  <a
                    key={director.id}
                    role="tab"
                    href={`/director/${director.id}`}
                    aria-selected={isActive}
                    onClick={(e) => {
                      if (
                        !e.metaKey &&
                        !e.ctrlKey &&
                        !e.shiftKey &&
                        !e.altKey &&
                        e.button === 0
                      ) {
                        e.preventDefault();
                        onSelectDirector(director.id);
                      }
                    }}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') {
                        openHoverCard(director.id, e.currentTarget);
                      }
                    }}
                    onFocus={(e) => {
                      openHoverCard(director.id, e.currentTarget);
                    }}
                    onBlur={() => closeHoverCard(director.id)}
                    className={`inline-flex items-center px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF7F2]/60'
                    }`}
                  >
                    <span>{director.name}</span>
                    <span className="ml-2 font-mono text-[11px] font-normal text-[#78716C]">
                      {director.status === 'active' ? director.era : 'Queued'}
                    </span>
                  </a>
                );
              })}
            </div>

            {hoveredDirector && hoveredStats && popoverCoords && (
              <div
                role="tooltip"
                aria-live="polite"
                style={{
                  left: `${popoverCoords.left}px`,
                  top: `${popoverCoords.top}px`,
                  width: 'min(340px, 100%)',
                }}
                className="pointer-events-none absolute z-40 rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] p-4 shadow-lg shadow-[#1C1917]/10"
              >
                <div className="flex items-baseline justify-between gap-2 pb-2.5 mb-3 border-b border-[#EFEAE0]">
                  <span className="font-serif text-base font-semibold text-[#1C1917] leading-tight">
                    {hoveredDirector.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#78716C] shrink-0">
                    {hoveredDirector.era}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[11px] text-[#6B655D]">
                      Cataloged Movies
                    </div>
                    <div className="font-mono text-lg font-medium text-[#1C1917] tabular-nums">
                      {hoveredStats.totalMovies}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-[#6B655D]">
                      Indexed Songs
                    </div>
                    <div className="font-mono text-lg font-medium text-[#1C1917] tabular-nums">
                      {hoveredStats.totalSongs}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-[#6B655D]">
                      Close Similarity / Inspired
                    </div>
                    <div className="font-mono text-lg font-medium text-[#9A3412] tabular-nums">
                      {hoveredStats.copiedOrInspiredCount}{' '}
                      <span className="text-xs font-normal text-[#78716C]">
                        (
                        {hoveredStats.totalSongs > 0
                          ? (
                              (hoveredStats.copiedOrInspiredCount /
                                hoveredStats.totalSongs) *
                              100
                            ).toFixed(1)
                          : '0.0'}
                        %)
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-[#6B655D]">
                      Original Tracks
                    </div>
                    <div className="font-mono text-lg font-medium text-[#14532D] tabular-nums">
                      {hoveredStats.originalCount}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Editorial Split Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655D] mb-3">
                <span className="font-mono uppercase tracking-wider text-[#9A3412] font-medium">
                  Director Dossier
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeDirector.era}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDirector.fullName}</span>
              </div>

              <h2
                className="font-serif text-[#1C1917] font-semibold tracking-tight leading-[1.08] mb-4"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                  textWrap: 'balance',
                }}
              >
                {activeDirector.name}: Filmography &amp; Musical Origins
              </h2>

              <p className="text-[15px] leading-[1.68] text-[#44403C] max-w-2xl mb-5">
                {activeDirector.editorialEssay}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E4DDD0] text-xs text-[#6B655D] flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="font-medium text-[#292524]">Signature Palette:</span>
              <span>{activeDirector.signatureSound}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col bg-[#F2EDE4] border border-[#E4DDD0] rounded-lg overflow-hidden">
              <div className="relative flex-1 min-h-[240px] lg:min-h-0 bg-[#EBE6DF]">
                {!imgError ? (
                  <img
                    src={heroImageUrl}
                    alt={`${activeDirector.name} (${activeDirector.era}) Indian & Bollywood soundtrack cassette and archival studio notes`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F2EDE4] to-[#E4DDD0]">
                    <Disc3 className="w-10 h-10 text-[#9A3412] mb-2" aria-hidden="true" />
                    <span className="font-serif text-lg font-medium text-[#1C1917]">
                      {activeDirector.name} Archive
                    </span>
                    <span className="text-xs text-[#6B655D] mt-1">
                      {activeDirector.era}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="px-4 py-2.5 bg-[#FFFFFF] border-t border-[#E4DDD0] text-xs font-serif italic text-[#57534E]">
                Fig. 1 — Archival cassette editions, studio notation ledger, and cross-reference index for {activeDirector.name}.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 4-Column Quantitative Strip */}
        <div className="mt-8 pt-6 border-t border-[#E4DDD0] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-xs text-[#6B655D] mb-1">Cataloged Movies</div>
            <div className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {stats.totalMovies}
            </div>
            <div className="text-xs text-[#78716C] mt-0.5">
              {activeDirectorId === 'anu-malik'
                ? '247 verified Hindi feature films (1,239 songs · 300–350+ career credits incl. TV & guest tracks)'
                : activeDirectorId === 'rd-burman'
                  ? '314 verified films (1,312 songs) across his 331 total career credits (292 Hindi core + multi-language & 5 TV serials)'
                  : activeDirectorId === 'shankar-jaikishan'
                    ? '179 verified Hindi & regional films (1,034 songs) from Barsaat 1949 into the 1980s'
                    : activeDirectorId === 'ar-rahman'
                      ? '70 original Hindi (Bollywood) films (415 songs · Rangeela 1995–Present · South Indian & dubbed titles excluded)'
                      : activeDirectorId === 'naushad'
                        ? '66 verified Hindi films (484 songs) from Prem Nagar 1940 to Taj Mahal: An Eternal Love Story 2005'
                        : activeDirectorId === 'op-nayyar'
                          ? '72 verified Hindi films (403 songs) from Aasmaan 1952 to Zid 1994'
                          : activeDirectorId === 'anand-milind'
                            ? '221 verified feature films (910 songs) from Ab Ayega Mazaa 1984 onward'
                            : activeDirectorId === 'laxmikant-pyarelal'
                              ? '509 verified Hindi films (2,162 songs) across their 503–750 career filmography from Parasmani 1963 onward'
                              : activeDirectorId === 'sd-burman'
                                ? '88 verified Hindi (Bollywood) films (473 songs from Eight Days 1946 to Tyaag 1977 · Bengali films excluded)'
                                : activeDirectorId === 'ravi'
                                  ? '98 verified Hindi (Bollywood) films (580 songs from Vachan 1955 to Ek Alag Mausam 2003 · Malayalam films excluded)'
                                  : activeDirectorId === 'roshan'
                                    ? '54 verified Hindi films (336 songs) from Neki Aur Badi 1949 to posthumous Anokhi Raat 1968'
                                    : activeDirectorId === 'madan-mohan'
                                      ? '92 verified Hindi films (616 songs) from Aankhen 1950 through Mausam 1975 & Veer-Zaara 2004'
                                      : activeDirectorId === 'bappi-lahiri'
                                        ? '305 verified Hindi (Bollywood) films (1,464 songs · 1973–2020; Bengali, Telugu, Kannada & non-film albums excluded)'
                                        : activeDirectorId === 'jatin-lalit'
                                          ? '74 verified joint Hindi (Bollywood) films (368 songs · 1991–2008; solo post-split & regional works excluded)'
                                          : activeDirectorId === 'kalyanji-anandji'
                                            ? '232 verified Hindi (Bollywood) films (972 songs · 1956–1994+; Gujarati/regional works & Biddu Qurbani track excluded)'
                                            : activeDirectorId === 'khayyam'
                                              ? '53 released Hindi (Bollywood) films (232 songs · 1948–2014; Punjabi & non-film albums excluded)'
                                              : activeDirectorId === 'dilip-sen-sameer-sen'
                                                ? '60 verified joint Hindi (Bollywood) films (338 songs · 1988–2007; excluding BGM-only, Aadesh Shrivastava guest track & post-split solo works)'
                                                : activeDirectorId === 'viju-shah'
                                                  ? '29 verified Hindi (Bollywood) song films (165 songs · 1990–2025; excluding Gujarati scores, TV, non-film & BGM-only credits)'
                                                  : activeDirectorId === 'himesh-reshammiya'
                                                    ? '101 released Hindi (Bollywood) films (468 songs · 1998–2025; excluding private albums, Tamil Dasavathaaram & upcoming titles)'
                                                    : activeDirectorId === 'salil-chowdhury'
                                                      ? '67 verified Hindi song feature films (317 songs · 1953–1998; +14 BGM-only Hindi titles in 75+ Hindi credits; Bengali & Malayalam excluded)'
                                                      : activeDirectorId === 'ismail-darbar'
                                                        ? '13 verified Hindi (Bollywood) films (90 songs · 1999–2018; excluding Telugu Vishnu, Kannada Kabira, TV Mahabharat, Bhoomi BGM & private albums)'
                                                        : activeDirectorId === 'nikhil-vinay'
                                                          ? '38 verified Hindi (Bollywood) films (204 songs · 1991–2008; excluding private albums like Jaan/Yaad/Bewafai, Bhojpuri scores, solo Deshdrohi & co-composers’ tracks)'
                                                          : activeDirectorId === 'shiv-hari'
                                                            ? 'All 8 verified Hindi (Bollywood) films (72 songs · 1981–1993; excluding non-film classical albums like Call of the Valley)'
                                                            : activeDirectorId === 'raamlaxman'
                                                              ? '53 verified Hindi (Bollywood) films (359 songs · 1977–2003; Marathi/Bhojpuri scores, shelved 101 Days & co-composers’ tracks excluded)'
                                                              : activeDirectorId === 'jaidev'
                                                                ? '36 verified Hindi (Bollywood) films (182 songs · 1955–1997; Nepali Maitighar, TV Ramayan, Madhushala album & co-composers’ tracks excluded)'
                                                                : activeDirectorId === 'aadesh-shrivastava'
                                                                  ? '62 verified Hindi (Bollywood) song films (263 songs · 1991–2017; ~25 BGM-only Hindi films, private albums, telefilms, shelved cassettes, Pakistani/Punjabi scores & co-composers’ tracks excluded)'
                                                                  : activeDirectorId === 'usha-khanna'
                                                                    ? '158 verified Hindi (Bollywood) song films (796 songs · 1959–2003; excluding Malayalam, Gujarati, Bengali, Marathi & Bhojpuri scores, TV Chandrakanta, non-film Mausam, shelved cassettes & co-composers’ tracks across 150–250+ career credits)'
                                                                    : activeDirectorId === 'uttam-singh'
                                                                      ? '19 verified Hindi (Bollywood) song films (125 songs · 1983–2014; excluding BGM-only Baghban/Taj Mahal/HTHS, arranger credits like Maine Pyar Kiya/DDLJ, Dil Ne Phir Yaad Kiya, Gadar 2 & Punjabi/Malayalam/Marathi/Bhojpuri films)'
                                                                      : activeDirectorId === 'shankar-ehsaan-loy'
                                                                        ? '78 verified Hindi (Bollywood) song films (408 vocal songs · 1999–2025; excluding Tamil/Telugu/Marathi/English films, Bandish Bandits, unreleased Dus/The Desire, BGM/remix-only & co-composers’ tracks)'
                                                                        : activeDirectorId === 'sanjeev-darshan'
                                                                          ? '37 verified Hindi (Bollywood) song films (166 vocal songs · 1999–2026; excluding Tamil Unakkaga En Kadhal, Gujarati devotional album, Silk Route’s Ganga Nahale, BGM/mashups & co-composers’ tracks)'
                                                                          : activeDirectorId === 'c-ramchandra'
                                                                            ? '97 verified Hindi (Bollywood) song films (730 vocal songs · 1942–1978; excluding Tamil/Telugu/Marathi cinema, shelved Nazrana/Jitne Door Utne Paas, non-film "Ae Mere Watan Ke Logon", misattributions, instrumentals, unuploaded 1940s tracks & co-composers’ tracks)'
                                                                            : activeDirectorId === 'anil-biswas'
                                                                              ? '73 verified Hindi (Bollywood) song films (505 vocal songs · 1936–1965; excluding Bengali Du-janay, unreleased Chaand 1956, songless Munna, uncredited Basant/Bawre Nain, non-film & tribute albums, unuploaded 1935–1937 scores & co-composers’ tracks)'
                                                                              : activeDirectorId === 'chitragupt'
                                                                                ? '134 verified Hindi (Bollywood) song films (723 vocal songs · 1946–1988; excluding Bhojpuri/Gujarati/Punjabi scores, Hindi dubs Jeevan Taara & Rangeen Duniyaa, Dost BGM-only, non-film albums, misattributions, instrumentals & unuploaded 1946–1950 films)'
                                                                                : activeDirectorId === 'hemant-kumar'
                                                                                  ? '54 verified Hindi (Bollywood) song films (397 vocal songs · 1952–1979; excluding 150+ Bengali scores, Devi Choudhurani 1969, Do Mastane 1958, Hemant Bhosle credits, singer-only Baat Ek Raat Ki, non-film albums, instrumentals & 7 unuploaded 1954–1957 tracks)'
                                                                                  : activeDirectorId === 'pankaj-mullick'
                                                                                    ? '22 verified Hindi (Bollywood) song films (132 vocal songs · 1933–1954; excluding Bengali versions, non-film singles, R. C. Boral/Timir Baran early New Theatres credits, Jamal Sen’s Kasturi solos, Lata tribute cover, misattributions & unuploaded Badi Didi/Chhoti Maa/Naya Safar)'
                                                                                    : activeDirectorId === 'sajid-wajid'
                                                                                      ? '82 verified Hindi (Bollywood) song films (366 vocal songs · 1998–2024; excluding non-film Deewana/Khoya Khoya Chand/Tera Intezar albums & singles, Telugu Abhinetri/Tamil Devi, unreleased 3 Dev, Yeh Dooriyan/Bhaag Johnny/Baa Baaa Black Sheep/Housefull 5, Lalit Pandit’s Munni Badnaam Hui, instrumentals & co-composers’ tracks)'
                                                                                      : activeDirectorId === 'sandeep-chowta'
                                                                                        ? '16 verified Hindi (Bollywood) song films (71 vocal songs · 1999–2014; excluding Telugu/Kannada/Tamil scores, Hindi-dubbed Jab Dil Kisi Pe Aata Hai, BGM-only Satya/Vaastav/Bhoot/Asoka/Naach/Housefull, non-film Mitti/Alisha/Gurus of Peace, unreleased Dus 1997, instrumentals & co-composers’ tracks)'
                                                                                        : activeDirectorId === 'vishal-shekhar'
                                                                                          ? '77 verified Hindi (Bollywood) song films (373 vocal songs · 1999–2025; excluding Bollywood Calling, Telugu/Marathi scores, TV serials, private singles, Chhalaang & Apna Sapna Money Money recreations, instrumentals & co-composers’ tracks)'
                                                                                          : activeDirectorId === 'pritam'
                                                                                            ? '143 verified Hindi (Bollywood) song films (1,030 vocal songs · 2001–2026; excluding Bengali/Telugu/Tamil/dubs, Forgotten Army series, unreleased Tu Meri Zindagi Hai, archival Bhool Bhulaiyaa 3, Tigers, The Perfect Husband, instrumentals & co-composers’ tracks)'
                                                                                            : 'Verified chronological filmography'}
            </div>
          </div>

          <div className="lg:border-l lg:border-[#E4DDD0] lg:pl-6">
            <div className="text-xs text-[#6B655D] mb-1">Indexed Songs</div>
            <div className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {stats.totalSongs}
            </div>
            <div className="text-xs text-[#78716C] mt-0.5">
              With movie listening links
            </div>
          </div>

          <div className="lg:border-l lg:border-[#E4DDD0] lg:pl-6">
            <div className="text-xs text-[#6B655D] mb-1">Reported Close Similarity / Inspired</div>
            <div className="font-mono text-2xl font-medium text-[#9A3412] tabular-nums">
              {stats.copiedOrInspiredCount}{' '}
              <span className="text-base font-normal text-[#78716C]">
                (
                {stats.totalSongs > 0
                  ? ((stats.copiedOrInspiredCount / stats.totalSongs) * 100).toFixed(1)
                  : '0.0'}
                %)
              </span>
            </div>
            <div className="text-xs text-[#78716C] mt-0.5">
              Close similarities &amp; adaptations
            </div>
          </div>

          <div className="lg:border-l lg:border-[#E4DDD0] lg:pl-6">
            <div className="text-xs text-[#6B655D] mb-1">Original Tracks</div>
            <div className="font-mono text-2xl font-medium text-[#14532D] tabular-nums">
              {stats.originalCount}
            </div>
            <div className="text-xs text-[#78716C] mt-0.5">
              Cataloged studio originals
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
