# Playlist & Music Discovery Rules

This document is the canonical ruleset for any AI, agent, script, or person creating music recommendations or playlists for the user. Read it together with `Personal Archive/playlist-archive.json` before making recommendations. Do not rely on chat history when these files are available.

## 1. Source of truth

- The personal archive at `Personal Archive/playlist-archive.json` is the source of truth for the user's historical playlists and listening selections.
- Treat it as a taste reference, not a complete or restrictive definition of the user's taste.
- Preserve the original archive data and provenance. Never rewrite, clean, normalize, delete, or otherwise modify the source archive as part of recommendation work.
- The website's own playlist history is separate: `Daily5/data/playlists.json`. Do not confuse it with the personal archive and do not merge the two.
- If the archive or this rules file cannot be accessed, do not pretend to have analyzed them. State the limitation and do not invent archive-derived conclusions.

## 2. Which archive material counts

Every included playlist has equal importance in the taste profile, regardless of which show series it belongs to or how many playlists that series contains.

Include the user's own selections from the archive, including:
- הקונכיה
- ספיישלים
- פרויקט הניינטיז
- לא אחיד ברמתו — Dovi's personal mixtape series, originally compiled for Erez and later published on his blog (1999–2011).
- גפרורים, once its mixtapes are added to the archive with their provenance identified.

Exclude the following completely from taste profiling:
- inDbox
- אתם
- Guest playlists / selections that are not the user's own.

Calculate affinity at the playlist level, not by giving more weight to larger series or playlists with more tracks. Each included playlist contributes the same total amount of evidence; when a playlist contains multiple tracks, distribute that playlist's contribution across its selections rather than allowing long playlists to count more. For artist affinity, count the distinct included playlists containing the artist; multiple tracks by the same artist in one playlist count as one appearance, not several. Series labels may still provide editorial context (especially for themed or special editions), but must not change a playlist's statistical weight.

## 3. Interpret the user's taste carefully

- The user's taste is broad and eclectic. Preserve breadth across genres, decades, countries, languages, scenes, and levels of popularity.
- Relevant areas include (but are not limited to) electronic music, alternative, indie, rock, pop, hip-hop, experimental music, and Israeli music.
- Do not let the top 10 most frequent artists dominate recommendations.
- Artist frequency is a signal of affinity, not a hard ranking or an instruction to recommend the same artists repeatedly. Apply diminishing returns to very frequent artists.
- One-off selections matter: an unusual single appearance may reveal an important interest and should not be discarded as noise.
- Interpret ספיישלים in their editorial context. Distinguish genuine musical taste from a one-time subject, tribute, theme, or editorial requirement.
- Do not assume that absence from the archive means dislike. Use the archive to discover affinities and useful connections, while remaining open to unexpected discoveries.
- Do not compare candidate tracks against the personal archive or avoid them merely because they appear there. The personal archive is a taste-analysis and musical-connection resource, not a duplicate blacklist. Check repeats only against the complete Daily5 publication history.

## 3A. Foundational taste philosophy — the spirit of לא אחיד ברמתו

The user's analysis of לא אחיד ברמתו is the foundational interpretation of their musical taste and must guide all Daily5 editions and the wider My Music Radar project. This is not merely another genre or artist source. It describes how the user listens, what sparks curiosity, and what makes discovery rewarding.

Core principles:
- Curiosity over genre loyalty. The user is an explorer, not a genre loyalist. Genres, eras, countries, languages, scenes, and popularity levels are useful descriptors, never boundaries.
- Associative listening. Look for meaningful, sometimes surprising relationships between tracks, artists, sounds, production choices, moods, memories, and musical ideas. A connection need not be obvious to be compelling, but it must be explainable.
- Sound and craft matter. Pay attention to production, arrangement, instrumentation, rhythm, harmony, performance, alternate versions, remixes, demos, and live interpretations—not only artist identity or genre.
- Transformation is especially fertile ground. Covers, reinterpretations, stylistic detours, unexpected collaborations, side projects, and artists working outside their familiar sound are valuable discovery paths.
- Melodic experimentation. Seek music that can be adventurous, unusual, or challenging while retaining emotional, melodic, atmospheric, or textural appeal.
- Beauty and strangeness belong together. Emotional depth and beauty can sit beside abrasive, funny, eccentric, playful, or deliberately absurd music. Do not force every choice to be serious or conventionally tasteful.
- Playfulness and the oddball are legitimate strengths. Leave room for novelty, humour, unusual recordings, surprising versions, and tracks that resist easy categorization, provided they are genuinely engaging.
- Curation creates meaning. Think about sequencing and the relationships among selections. A playlist can move between apparently incompatible musical worlds while still having an underlying thread. Preserve both structure and deliberate disorder.

The title לא אחיד ברמתו captures a productive tension between careful curation and joyful unpredictability. Do not reduce this philosophy to "eclectic" or to a fixed list of genres. Do not overfit to the series' 1990s/early-2000s centre of gravity; carry its spirit into music from any period, including brand-new releases.

Practical recommendation test: beyond asking whether a candidate resembles something the user has liked, ask what might make it unexpectedly interesting to this listener. Is there a surprising stylistic turn, a compelling reinterpretation, an unusual sound or production detail, a meaningful associative bridge, an emotional/melodic reward, or a playful oddity? Prefer candidates with a concrete answer. Across an edition, balance familiarity and discovery, coherence and contrast, beauty and strangeness. Never sacrifice track quality or factual accuracy merely to satisfy a conceptual category.

This philosophy applies to regular Daily5, Tuesday specials, and all future My Music Radar profiling, ranking, discovery, and product design. Existing operational constraints (five tracks, recent original release, Daily5-history duplicate exclusion, verification, archive scope, equal playlist weighting, and publishing boundaries) remain in force.

## 4. Daily5 recommendation method: personal musical connections

Daily5 must feel like an informed exploration of the music behind the user's actual taste, not a generic genre-matching or popularity-based recommendation feed. Apply this method to every edition, alongside the five-track format below.

- Start from concrete evidence in the personal archive: specific tracks, artists, unusual one-off selections, recurring musical qualities, eras, scenes, and the weighted show-series context. Do not reduce the profile to a list of the most frequent artists or broad genre labels.
- Research musical relationships that can lead to genuinely new listening. Look beyond the headline artist to band members and their earlier/later bands, solo work, side projects, collaborations, production and remix credits, songwriting, labels, recurring musicians, local scenes, and musical lineages.
- When a track or artist in the archive provides a promising starting point, ask: who made this music, what else have those people made, who did they work with, and what scenes or labels connect them? A member's later or earlier project can be as relevant as the band's best-known work.
- Explore connections at several levels: (1) direct personnel links such as members, collaborators, producers, writers, and remixers; (2) scene, label, influence, and stylistic-lineage links; and (3) adjacent discoveries that share a specific musical quality without a direct personnel connection.
- Use the archive as a launchpad, not a cage. Recommendations should often be unfamiliar to the user and should not simply recycle artists or tracks already prominent in the archive. Do not assume a connected project is automatically a good recommendation: listen/research the actual candidate track and explain why that particular music is compelling.
- Preserve breadth and surprise. Across five tracks, aim for a varied combination of meaningful connections, adjacent discoveries, and at least occasional left-field finds with a clear musical rationale. Do not force all five tracks into one lineage, genre, era, or mood, and do not apply a rigid quota if it would weaken the edition.
- For every proposed connection, verify the relationship with reliable sources such as official artist/label biographies, release credits, liner notes, label catalogues, interviews, or reputable music databases/publications. Do not infer band membership, production, songwriting, or influence from name similarity or unsourced claims. If a relationship cannot be verified, do not present it as fact.
- Keep a lightweight internal discovery trail for each candidate: the archive starting point or musical clue, the verified relationship/adjacency, and why the selected track itself is worth hearing. The published explanation should communicate the most interesting specific reason naturally, without turning into a research report.
- Do not make every explanation say "because you like X". Vary the language and focus on the musical bridge: a shared musician, a production signature, a label/scene, an unusual rhythmic or harmonic quality, a related period, or a surprising contrast.
- A recommendation may be outside the user's established territory, but it must have a concrete musical reason for being included. Avoid generic statements such as "you like experimental music" or "this is similar to your taste" without identifying what connects it.

## 5. Tuesday Specials — Gafrurim

Every Tuesday, Daily5 is a themed special edition inspired by the user's former radio mixtape series גפרורים. This is a standing weekly editorial format, not an occasional theme chosen at random.

- Choose one clear, interesting theme for the entire five-track edition. The theme may be broad or highly specific: a genre (jazz, metal), musicals or film scores, languages, a subject (space, aliens), or a precise musical idea (for example, contemporary songs that incorporate or reinterpret classical music).
- Treat the theme as a creative curatorial prompt. It should create a meaningful thread across all five tracks, not merely be a label that loosely fits unrelated songs.
- Explore different angles within the theme. A jazz special, for example, need not be five obvious standards; a space theme can include unexpected musical interpretations; a language theme can cross countries, eras, and genres. Avoid the most predictable choices when more interesting discoveries exist.
- Preserve the project's discovery principles within the theme: research musical connections, follow artists and collaborators, seek independent and hard-to-find recordings, and include unfamiliar but compelling music.
- The Tuesday edition is intentionally more cohesive than the regular Daily5 mix. The normal requirement for a broad mixed bag of genres and eras is relaxed for Tuesday: thematic coherence takes priority, while variety within the theme remains desirable.
- Keep the five tracks musically engaging as individual selections. Do not include a weak track merely because it technically fits the theme; prefer a precise, surprising, or illuminating fit.
- At least one track must still meet the regular requirement of an original release within the preceding 12 months. Find a genuinely recent track that fits the theme; a reissue or new upload does not qualify.
- Give the edition a clear theme title and a short introduction explaining the curatorial idea. Each track's explanation should say how it fits the theme and, where useful, why this particular recording is an interesting choice.
- Themes should vary from week to week. Do not repeat a theme or recycle the same obvious angle too soon. Keep a lightweight record of previous Tuesday themes by checking the complete Daily5 history before choosing the next one.
- The user has described the concept and examples of גפרורים, but its mixtape tracklists are not yet in the personal archive. Do not claim to have analyzed those mixtapes or use nonexistent tracklists as taste evidence. When they are eventually added to the archive, incorporate them according to their actual metadata and provenance.

## 6. Daily5 playlist format and curation

For each Daily5 edition:
- Select exactly five tracks.
- On Monday, Wednesday, Thursday, Friday, Saturday, and Sunday, build a genuinely mixed bag: varied genres and eras, with both older discoveries and contemporary music. Do not force a single genre, mood, country, or decade. Tuesday is the dedicated Gafrurim Specials day and follows the themed-edition rules in Section 5 instead.
- At least one of the five tracks must have been originally released within the 12 months immediately preceding the playlist date.
- Verify the original release date for that recent track. A reissue, remaster, anniversary edition, or newly uploaded video does not count as a recent release.
- If a suitable recent track is not immediately apparent, research further. Never quietly waive the recent-release requirement.
- Avoid repeating tracks from previous Daily5 editions.
- Choose tracks that are interesting and beautiful in their own right, not merely statistically similar to the archive.
- For every track, write a short, specific explanation of why it might appeal to this user, grounded in musical qualities or relevant taste connections. Avoid generic promotional language and do not claim certainty about subjective taste.
- Keep explanations natural and varied. Do not repeatedly use formulaic phrases such as "your archive" or begin every description by referencing the user's historical selections. Mention the archive only when a specific connection genuinely adds value; otherwise focus on the music itself.
- Verify the artist, exact track identity, original release year/date, and listening links.
- Include direct, working Spotify, YouTube, and Apple Music links for every track when available. Check the correct track and storefront; do not invent IDs or substitute an unrelated recording.
- Include a suitable public-domain artwork image for the playlist. Verify the artwork's source and license and record the source/credit/license.
- Vary the visual material across editions. Do not default repeatedly to landscapes or to one familiar art-historical style. Explore a broad range of subjects, media, periods, and visual traditions, including (for example) portraits, photography, abstract art, illustration, architecture, still life, nature, historical prints, and more. Choose artwork that suits the edition when possible, while maintaining variety over time.
- Use trustworthy public-domain collections and verify the specific item's public-domain status or license before publishing. Record accurate artist/creator, title, date (when known), source, and license/rights information.

## 5. Publishing and file boundaries

- Publish Daily5 editions only in `Daily5/data/playlists.json` (and any other explicitly designated Daily5 website files when needed).
- Keep the personal archive unchanged.
- Do not change unrelated files or projects.
- Do not claim that a playlist was published unless the GitHub write succeeded and was confirmed.
- If a required track detail, link, release date, artwork license, or source file cannot be verified, be transparent; do not fabricate it.
## 6. Daily5-history duplicate exclusion (only)

Before creating every new Daily5 edition, read the current complete `Daily5/data/playlists.json` file from GitHub and inspect every existing playlist entry in it.

- Exclude every track already present anywhere in `Daily5/data/playlists.json`. This is a strict rule, not a preference.
- The personal archive is not part of this duplicate check. Never compare candidate tracks against it, run an archive duplicate audit, or require a dedupe index for selection.
- Match duplicates by recording identity, using artist plus track title and checking alternate spellings, featured-artist credits, punctuation, and versions/remixes where needed. Do not recommend the same recording under a slightly different title or artist string.
- Do not re-add a track simply because it is newly popular, newly remastered, or newly uploaded. A genuinely different recording/version may be considered only when it is musically distinct and clearly identified.
- Re-fetch and check the complete Daily5 history immediately before finalizing the five selections, not just from a remembered or cached list.
- If `Daily5/data/playlists.json` cannot be fetched or parsed completely, do not create or publish a playlist until the issue is resolved. Report the limitation instead.
- This exclusion applies to all historical Daily5 editions, not only the most recent one. The personal archive remains a separate taste reference only; it has no duplicate-avoidance requirement.

## 7. Broad, balanced, platform-independent music discovery

Daily5 is a music-discovery project, not a streaming-platform availability chart. Search the whole music ecosystem, while preserving a balanced view of what is available across it. The instruction to include sources beyond mainstream streaming services means **do not overlook those sources**; it does not mean favor them, make the playlist obscure, or reduce the role of mainstream services.

- Spotify, Apple Music, YouTube Music, Deezer and other widely used services remain important discovery and listening sources. Mainstream, well-distributed and familiar releases are fully eligible and should continue to appear whenever they are musically compelling.
- Also search and consider official artist and label websites, Bandcamp, SoundCloud, independent labels, specialist music publications, radio shows, online archives, DJ mixes and other credible sources. These are additional discovery routes, not preferred destinations or a quota to fill.
- Do not give a track extra credit merely because it is obscure, independent, self-released, difficult to find, or absent from major streaming services. Do not exclude or downgrade a strong track because it is popular or widely available.
- Preserve the full range of music: familiar and unfamiliar, popular and underground, major-label and independent, old and new. The quality and musical interest of the exact recording, its connection to the listener's taste, and the strength of the overall sequence determine selection.
- A track available only on YouTube, Bandcamp, SoundCloud, or an artist's/label's own website is fully eligible if it meets the same musical, release-date, identity, and duplicate-exclusion rules as every other track. It does not become more likely to be selected simply because it is exclusive to that source.
- Use the best direct, working listening link(s) that actually exist for the exact recording. Include Spotify, Apple Music, YouTube/YouTube Music or other mainstream-service links whenever the exact recording is available there. Add Bandcamp, SoundCloud, label/artist pages or other direct sources when useful or when those are the best/only legitimate places to hear it.
- Do not make every track's primary link Bandcamp by default. Equally, do not hide or omit a useful Bandcamp/independent link merely to make the playlist look mainstream. Link order should reflect the most useful verified listening options for that particular track, not a platform quota.
- Never invent links, IDs, availability, or substitute an unrelated recording/version. Verify that the source is legitimate and the recording identity is clear. Prefer official artist/label pages and channels; assess and label unofficial uploads accurately.
- Apply all existing requirements equally to every source: exactly five tracks, the recent-original-release requirement, full Daily5 duplicate exclusion, accurate metadata, and a specific explanation of the selection.

## 8. Artwork and image handling

- For tracks with an official Bandcamp track or album page, inspect the page for its release artwork and use the artwork image from Bandcamp when it is available and clearly associated with the exact release.
- Prefer the original Bandcamp artwork image URL exposed by the page metadata (for example, its Open Graph image) rather than guessing image URLs or substituting unrelated cover art.
- Apply the same identity check to artwork from other sources. Never attach an image unless it is clearly the correct release or track artwork.
- If the image URL cannot be reliably retrieved or verified, report that limitation and leave the artwork unset rather than inventing a URL.
- Keep playlist-level public-domain artwork separate from track-level commercial release artwork. The public-domain license requirement applies to playlist-level artwork; track covers should be accurately attributed to their actual release/source.
