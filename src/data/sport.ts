import type { ExternalLink } from "@/data/portfolio";
import type { t } from "@/lib/translations";

export type SportAchievementId = keyof (typeof t)["en"]["sport"]["achievements"];

export type SportCityId = keyof (typeof t)["en"]["sport"]["cities"];

export type SportAchievement = {
  id: SportAchievementId;
  /** IOC country code, as on sports scoreboards; null for a medal that does not name the competition. */
  country: "RUS" | "BLR" | "EST" | "ESP" | "GRE" | null;
  /** From the certificate, the bib or public race records; null when none of them names the city. */
  city: SportCityId | null;
  /** From the certificate, the medal, the bib or public race records; null when none of them gives the year. */
  year: number | null;
  /** Place taken, by the colour of the medal when it has no number; null when there is none to show. */
  place: number | null;
  /** The event had no places at all: a festival or an award, not a race without a prize. */
  unranked?: true;
  /** Paths from public/: the certificate or an official protocol first, then the bib or medal photos. */
  images: [string, ...string[]];
};

export type SportTeamId = keyof (typeof t)["en"]["sport"]["teams"]["items"];

export type SportTeam = {
  id: SportTeamId;
  from: number;
  /** Last year in the team; null while still a member. */
  to: number | null;
  /** The years are from memory, not fully backed by a document. */
  approximate?: true;
  /** Pages of the team; a row with them opens a card. */
  links?: ExternalLink[];
};

export type SportCupId = keyof (typeof t)["en"]["sport"]["cups"]["items"];

export type SportCupEventId = keyof (typeof t)["en"]["sport"]["cups"]["events"];

export type SportCup = {
  id: SportCupId;
  /** Path from public/. */
  image: string;
} & (
  | {
      team: SportTeamId;
      /** Season from the engraving: the years it starts and ends in; null for a pennant without one. */
      season: { from: number; to: number } | null;
    }
  /** Won at a single competition rather than with a team. */
  | { event: SportCupEventId }
);

export type SportRankId = keyof (typeof t)["en"]["sport"]["ranks"]["items"];

export type SportRank = {
  id: SportRankId;
  /** Photo of the badge, a path from public/; null when there is none. */
  image: string | null;
};

/**
 * Prizes outside school and races abroad come first, prizes on top. Then
 * everything else: newest first, undated last, medals of unknown competitions
 * at the very end. Each medal has a row of its own, even from the same competition;
 * only the identical practice medals of hockeySpeed share one.
 */
export const allAchievements: SportAchievement[] = [
  { id: "borovichi2022", country: "RUS", city: "borovichi", year: 2022, place: 2, images: ["/sport/borovichi-2022.webp", "/sport/borovichi-2022-bib.webp", "/sport/borovichi-2022-medal.webp", "/sport/borovichi-2022-medal-back.webp"] },
  { id: "trismile2019", country: "EST", city: "puhajarve", year: 2019, place: 2, images: ["/sport/trismile-2019.webp"] },
  { id: "yuntolovo2019First", country: "RUS", city: "saintPetersburg", year: 2019, place: 1, images: ["/sport/yuntolovo-2019-first-medal.webp", "/sport/yuntolovo-2019-first-medal-back.webp"] },
  { id: "yuntolovo2019FirstSwimmer", country: "RUS", city: "saintPetersburg", year: 2019, place: 1, images: ["/sport/yuntolovo-2019-gold-medal.webp", "/sport/yuntolovo-2019-gold-medal-back.webp"] },
  { id: "yuntolovo2019Second", country: "RUS", city: "saintPetersburg", year: 2019, place: 2, images: ["/sport/yuntolovo-2019-silver-medal.webp", "/sport/yuntolovo-2019-silver-medal-back.webp"] },
  { id: "yuntolovo2019Third", country: "RUS", city: "saintPetersburg", year: 2019, place: 3, images: ["/sport/yuntolovo-2019-bronze-medal.webp", "/sport/yuntolovo-2019-bronze-medal-back.webp"] },
  { id: "college2018", country: "RUS", city: "saintPetersburg", year: 2018, place: 1, images: ["/sport/college-2018.webp"] },
  { id: "wrf", country: "RUS", city: "saintPetersburg", year: 2018, place: 1, images: ["/sport/wrf-bib.webp", "/sport/wrf-medal.webp"] },
  { id: "aquathlon2018", country: "RUS", city: "volosovo", year: 2018, place: 2, images: ["/sport/aquathlon-2018.webp"] },
  { id: "neptun2018", country: "RUS", city: "saintPetersburg", year: 2018, place: 3, images: ["/sport/neptun-2018.webp", "/sport/neptun-medal.webp"] },
  { id: "grifon2018", country: "RUS", city: "saintPetersburg", year: 2018, place: 3, images: ["/sport/grifon-2018-bib.webp", "/sport/grifon-2018-medal.webp"] },
  { id: "duathlon2017", country: "RUS", city: "saintPetersburg", year: 2017, place: 1, images: ["/sport/duathlon-2017.webp", "/sport/duathlon-2017-medal.webp"] },
  { id: "pentathlon2016", country: "RUS", city: "saintPetersburg", year: 2016, place: 3, images: ["/sport/pentathlon-2016.webp"] },
  { id: "novgorod2015", country: "RUS", city: "velikyNovgorod", year: 2015, place: 1, images: ["/sport/novgorod-2015.webp"] },
  { id: "sbr88Greece2015First", country: "GRE", city: null, year: 2015, place: 1, images: ["/sport/sbr88-greece-2015-gold-medal.webp"] },
  { id: "novgorod2015Second", country: "RUS", city: "velikyNovgorod", year: 2015, place: 2, images: ["/sport/novgorod-2015-second.webp", "/sport/novgorod-2015-second-medal-back.webp", "/sport/novgorod-2015-second-medal.webp"] },
  { id: "kresttsy2015", country: "RUS", city: "kresttsy", year: 2015, place: 2, images: ["/sport/kresttsy-2015.webp", "/sport/kresttsy-2015-medal-back.webp", "/sport/kresttsy-2015-medal.webp"] },
  { id: "sbr88Greece2015Second", country: "GRE", city: null, year: 2015, place: 2, images: ["/sport/sbr88-greece-2015-medal.webp", "/sport/sbr88-greece-2015-medal-back.webp"] },
  { id: "sbr88Spain2013", country: "ESP", city: null, year: 2013, place: 1, images: ["/sport/sbr88-spain-2013-medal-back.webp", "/sport/sbr88-spain-2013-medal.webp"] },
  { id: "sbr88Football2013", country: "ESP", city: "calella", year: 2013, place: 2, images: ["/sport/sbr88-football-2013-medal-back.webp", "/sport/sbr88-football-2013-medal.webp"] },
  { id: "hockeyOpening2013", country: "RUS", city: "saintPetersburg", year: 2013, place: 3, images: ["/sport/hockey-opening-2013-medal-back.webp", "/sport/hockey-opening-2013-medal.webp"] },
  { id: "sbr88Spain2012First", country: "ESP", city: null, year: 2012, place: 1, images: ["/sport/sbr88-spain-2012-first-medal-back.webp", "/sport/sbr88-spain-2012-first-medal.webp"] },
  { id: "greenVillage2012", country: "RUS", city: null, year: 2012, place: 2, images: ["/sport/green-village-2012-medal-back.webp", "/sport/green-village-2012-medal.webp"] },
  { id: "sbr88Spain2012", country: "ESP", city: null, year: 2012, place: 3, images: ["/sport/sbr88-spain-2012-medal-back.webp", "/sport/sbr88-spain-2012-medal.webp"] },
  { id: "hockeyClosing2012", country: "RUS", city: null, year: 2012, place: 3, images: ["/sport/hockey-closing-2012-medal-back.webp", "/sport/hockey-closing-2012-medal.webp"] },
  { id: "kresttsy2011", country: "RUS", city: "kresttsy", year: 2011, place: 1, images: ["/sport/kresttsy-2011.webp"] },
  { id: "kresttsyGroup1", country: "RUS", city: "kresttsy", year: null, place: 1, images: ["/sport/kresttsy-group-1.webp"] },
  { id: "hockeyDefenderDay", country: "RUS", city: null, year: null, place: 2, images: ["/sport/hockey-defender-medal-back.webp", "/sport/hockey-defender-medal.webp"] },
  { id: "hockeyNewYear", country: "RUS", city: null, year: null, place: 2, images: ["/sport/hockey-new-year-medal-back.webp", "/sport/hockey-new-year-medal.webp"] },
  { id: "hockeyVictoryDay", country: "RUS", city: "saintPetersburg", year: null, place: 3, images: ["/sport/hockey-victory-day-medal-back.webp", "/sport/hockey-victory-day-medal.webp"] },
  { id: "tartuMill2017", country: "EST", city: "tartu", year: 2017, place: 30, images: ["/sport/tartu-mill-2017.webp", "/sport/tartu-mill-2017-medal.webp", "/sport/tartu-mill-2017-medal-back.webp"] },
  { id: "tartuMill2013", country: "EST", city: "tartu", year: 2013, place: null, images: ["/sport/tartu-mill-2013-medal.webp"] },
  { id: "tristar2012", country: "EST", city: "puhajarve", year: 2012, place: 17, images: ["/sport/tristar-2012.webp", "/sport/tristar-2012-bib.webp"] },
  { id: "juniorChallengeBelarus", country: "BLR", city: null, year: null, place: null, images: ["/sport/junior-challenge-belarus-medal.webp", "/sport/junior-challenge-belarus-medal-back.webp"] },
  { id: "laStrada", country: "RUS", city: "saintPetersburg", year: 2023, place: null, unranked: true, images: ["/sport/la-strada-bib.webp", "/sport/la-strada-medal.webp", "/sport/la-strada-medal-back.webp"] },
  { id: "sbr88Valday2022", country: "RUS", city: "valday", year: 2022, place: null, images: ["/sport/valday-2022-medal-back.webp", "/sport/valday-2022-medal.webp"] },
  { id: "pavlovsk", country: "RUS", city: "pushkin", year: 2019, place: 41, images: ["/sport/pavlovsk-bib.webp"] },
  { id: "pentathlon2019", country: "RUS", city: "saintPetersburg", year: 2019, place: 50, images: ["/sport/pentathlon-2019.webp"] },
  { id: "sbr882018", country: "RUS", city: "saintPetersburg", year: 2018, place: 2, images: ["/sport/sbr88-2018.webp", "/sport/sbr88-2018-second-medal.webp", "/sport/sbr88-2018-second-medal-back.webp"] },
  { id: "sbr882018Finisher", country: "RUS", city: "saintPetersburg", year: 2018, place: null, images: ["/sport/sbr88-2018-medal-back.webp", "/sport/sbr88-2018-medal.webp"] },
  { id: "springRun2018", country: "RUS", city: "saintPetersburg", year: 2018, place: null, images: ["/sport/spring-run-2018-bib.webp"] },
  { id: "duathlon2017July", country: "RUS", city: "saintPetersburg", year: 2017, place: 4, images: ["/sport/duathlon-2017-july-medal.webp"] },
  { id: "swimming2017", country: "RUS", city: "saintPetersburg", year: 2017, place: 1, images: ["/sport/swimming-2017.webp"] },
  { id: "ironkids30", country: "EST", city: "puhajarve", year: 2017, place: null, images: ["/sport/ironkids-30-bib.webp", "/sport/ironkids-rays-medal.webp"] },
  { id: "a1Kids2016", country: "RUS", city: "saintPetersburg", year: 2016, place: null, images: ["/sport/a1-kids-2016-medal.webp"] },
  { id: "newYearRun2016", country: "RUS", city: "saintPetersburg", year: 2016, place: null, images: ["/sport/new-year-run-2016-medal.webp"] },
  { id: "taurasFreestyle36", country: "RUS", city: "saintPetersburg", year: 2016, place: 1, images: ["/sport/tauras-freestyle-36.webp", "/sport/tauras-2016-winter-medal.webp", "/sport/tauras-2016-winter-medal-back.webp"] },
  { id: "taurasFreestyle37", country: "RUS", city: "saintPetersburg", year: 2016, place: 1, images: ["/sport/tauras-freestyle-37.webp", "/sport/tauras-2016-spring-medal.webp", "/sport/tauras-2016-spring-medal-back.webp"] },
  { id: "victoryDay2016", country: "RUS", city: "saintPetersburg", year: 2016, place: 1, images: ["/sport/victory-day-2016.webp"] },
  { id: "ironkids59", country: "EST", city: "puhajarve", year: 2016, place: null, images: ["/sport/ironkids-59-bib.webp", "/sport/ironkids-2016-medal.webp"] },
  { id: "taurasFreestyle41", country: "RUS", city: "saintPetersburg", year: 2015, place: 2, images: ["/sport/tauras-freestyle-41.webp", "/sport/tauras-2015-winter-medal.webp", "/sport/tauras-2015-winter-medal-back.webp"] },
  { id: "taurasFreestyle42", country: "RUS", city: "saintPetersburg", year: 2015, place: 3, images: ["/sport/tauras-freestyle-42.webp", "/sport/tauras-2015-spring-medal.webp", "/sport/tauras-2015-spring-medal-back.webp"] },
  { id: "gatchina2015", country: "RUS", city: "pushkin", year: 2015, place: null, images: ["/sport/gatchina-2015.webp", "/sport/gatchina-2015-bib.webp"] },
  { id: "family2015", country: "RUS", city: "saintPetersburg", year: 2015, place: null, unranked: true, images: ["/sport/family-2015.webp"] },
  { id: "triathlonDacha2014", country: "RUS", city: null, year: 2014, place: null, images: ["/sport/triathlon-dacha-2014-medal.webp", "/sport/triathlon-dacha-2014-medal-back.webp"] },
  { id: "schoolSwimming2014", country: "RUS", city: "saintPetersburg", year: 2014, place: 3, images: ["/sport/school-swimming-2014.webp"] },
  { id: "schoolSport2014", country: "RUS", city: "saintPetersburg", year: 2014, place: null, unranked: true, images: ["/sport/school-sport-2014.webp"] },
  { id: "pullUps2013", country: "RUS", city: "saintPetersburg", year: 2013, place: 2, images: ["/sport/pull-ups-2013.webp"] },
  { id: "hockey2012", country: "RUS", city: null, year: 2012, place: null, unranked: true, images: ["/sport/hockey-2012.webp"] },
  { id: "tauras2012December", country: "RUS", city: "saintPetersburg", year: 2012, place: 3, images: ["/sport/tauras-2012-december.webp", "/sport/tauras-2012-december-medal.webp"] },
  { id: "tauras2012May", country: "RUS", city: "saintPetersburg", year: 2012, place: 2, images: ["/sport/tauras-2012-may.webp", "/sport/tauras-2012-may-medal.webp"] },
  { id: "tauras2011December", country: "RUS", city: "saintPetersburg", year: 2011, place: 1, images: ["/sport/tauras-2011-december.webp"] },
  { id: "tauras2011May", country: "RUS", city: "saintPetersburg", year: 2011, place: null, images: ["/sport/tauras-2011-may.webp"] },
  { id: "tauras2010", country: "RUS", city: "saintPetersburg", year: 2010, place: null, images: ["/sport/tauras-2010.webp"] },
  { id: "backstroke2010", country: "RUS", city: "saintPetersburg", year: 2010, place: 2, images: ["/sport/backstroke-2010.webp"] },
  { id: "olympic2009", country: "RUS", city: "saintPetersburg", year: 2009, place: 3, images: ["/sport/olympic-2009.webp"] },
  { id: "taurasBackstroke39", country: "RUS", city: "saintPetersburg", year: null, place: 1, images: ["/sport/tauras-backstroke-39.webp"] },
  { id: "pgupsGoldCentre", country: "RUS", city: "saintPetersburg", year: null, place: 2, images: ["/sport/pgups-medal-first.webp", "/sport/pgups-medal-first-back.webp"] },
  { id: "pgupsSilverCentre", country: "RUS", city: "saintPetersburg", year: null, place: 2, images: ["/sport/pgups-medal-second.webp", "/sport/pgups-medal-second-back.webp"] },
  { id: "taurasSchool", country: "RUS", city: "saintPetersburg", year: null, place: 3, images: ["/sport/tauras-school-medal-back.webp", "/sport/tauras-school-medal.webp"] },
  { id: "karting", country: "RUS", city: "saintPetersburg", year: null, place: 1, images: ["/sport/karting.webp"] },
  { id: "hockeySpeed", country: "RUS", city: null, year: null, place: 1, images: ["/sport/hockey-speed-medals.webp", "/sport/hockey-speed-tag.webp", "/sport/hockey-speed-tag-back.webp"] },
  { id: "hockeyFestival", country: "RUS", city: null, year: null, place: null, unranked: true, images: ["/sport/hockey-festival-medal.webp", "/sport/hockey-festival-medal-back.webp"] },
  { id: "penza", country: "RUS", city: "penza", year: null, place: null, images: ["/sport/penza-bib.webp"] },
  { id: "tartuKids", country: "EST", city: "tartu", year: null, place: null, images: ["/sport/tartu-kids-bib.webp", "/sport/tartu-kids-medal.webp", "/sport/tartu-kids-medal-back.webp"] },
  { id: "ironkidsUndated", country: "EST", city: null, year: null, place: null, images: ["/sport/ironkids-crystal-medal.webp"] },
  { id: "trismileKids", country: "EST", city: "puhajarve", year: null, place: null, images: ["/sport/trismile-kids-bib.webp"] },
  { id: "unnamedTriathlon", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-triathlon-medal.webp"] },
  { id: "unnamedSwimmingGold", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-swimming-gold.webp"] },
  { id: "unnamedSwimmingBronze", country: null, city: null, year: null, place: 3, images: ["/sport/unnamed-swimming-bronze.webp"] },
  { id: "unnamedSwimmingBronzeWreath", country: null, city: null, year: null, place: 3, images: ["/sport/unnamed-swimming-bronze-wreath.webp"] },
  { id: "unnamedGoldFirst", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-gold-first-place.webp"] },
  { id: "unnamedGoldPattern", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-gold-pattern.webp"] },
  { id: "unnamedGoldWreath", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-gold-wreath.webp"] },
  { id: "unnamedGoldShaped", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-gold-shaped.webp"] },
  { id: "unnamedGoldPlain", country: null, city: null, year: null, place: 1, images: ["/sport/unnamed-gold-plain.webp"] },
  { id: "unnamedSilver", country: null, city: null, year: null, place: 2, images: ["/sport/unnamed-silver-wreath.webp"] },
  { id: "unnamedBronze", country: null, city: null, year: null, place: 3, images: ["/sport/unnamed-bronze-star.webp"] },
];

/**
 * Most recent first. The Silver Lions' 2013–14 season and HC Piter's 2014–16
 * are in the Saint Petersburg Ice Hockey Federation records (fhspb.ru); the
 * Lions' first year is engraved on their 2011–12 cup, so SKA ended by then; the
 * school's first year is from its 2016 diploma; SBR88 is on the club's medals
 * from 2012 to 2022, in the 2018 certificate and in the 2019 Pavlovsk–Pushkin race
 * results.
 */
export const sportTeams: SportTeam[] = [
  { id: "pentathlonSchool", from: 2016, to: 2019, approximate: true },
  { id: "sbr88", from: 2012, to: 2022, approximate: true, links: [{ kind: "vk", href: "https://vk.ru/im/channels/-240536842" }] },
  { id: "piter", from: 2014, to: 2016 },
  { id: "silverLions", from: 2011, to: 2014 },
  { id: "ska", from: 2011, to: 2011, approximate: true },
];

/** Cups, most recent first, then club pennants. */
export const sportCups: SportCup[] = [
  { id: "piter2015", team: "piter", season: { from: 2014, to: 2015 }, image: "/sport/piter-cup-2015.webp" },
  { id: "tauras2014", event: "taurasSpring2014", image: "/sport/tauras-cup-2014.webp" },
  { id: "silverLions2013", team: "silverLions", season: { from: 2012, to: 2013 }, image: "/sport/silver-lions-cup-2013.webp" },
  { id: "silverLions2012", team: "silverLions", season: { from: 2011, to: 2012 }, image: "/sport/silver-lions-cup-2012.webp" },
  { id: "piterPennant", team: "piter", season: null, image: "/sport/piter-pennant.webp" },
  { id: "silverLionsPennant", team: "silverLions", season: null, image: "/sport/silver-lions-pennant.webp" },
];

/** Highest first. */
export const sportRanks: SportRank[] = [
  { id: "swimming", image: null },
  { id: "swimmingYouth", image: "/sport/swimming-youth-badge.webp" },
];
