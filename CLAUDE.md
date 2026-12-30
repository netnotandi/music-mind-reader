# Music Mind Reader — Game & Product Spec

## Hugmyndin í hnotskurn
Samkvæmisleikur fyrir hópa vina. Þátttakendur velja tónlistarflokk(a), skila inn lagi/lögum nafnlaust, hópurinn hlustar saman (í samkvæmi), giskar á hver á hvaða lag, og gefur lögunum einkunn. Stig eru reiknuð út frá réttum ágiskunum og einkunnum sem lögin fá. Kjarnaspurningin sem drífur leikinn: „Hversu vel þekkir þú tónlistarsmekk vina þinna — og hversu vel þekkja þeir þig?"

## Staða varðandi Spotify (mikilvægt)
Staðfest beint hjá Spotify (ágúst 2026):
- Spotify Developer Compliance Tips banna beinlínis notkun Spotify í leikjum eða spurningakeppnum ("Games or trivia quizzes... a 'name that tune' quiz would not be allowed").
- Spotify Design & Branding Guidelines banna samstarfsmerkingu ("Don't use the Spotify brand together with any other brand or in any co-branded communications").
- **Ákvörðun:** Fyrsta útgáfan notar EKKI Spotify API, playback, né merki á neinn hátt — ekki einu sinni til lagaleitar. Notendur skrifa lag/flytjanda handvirkt eða líma inn hlekk sem er einfaldur texti. Tónlistin er spiluð utan appsins (leikstjórinn spilar í Spotify/YouTube Music/Apple Music/hverju sem er).
- Nafnið "Music Mind Reader" er óhætt að nota að fullu. "Powered by Spotify" og lógó-notkun er EKKI leyfð nema formlegt samstarf náist síðar.
- Langtímamarkmið: sanna leikinn með notendum og virkni fyrst, leita svo eftir samstarfi við Spotify/Tidal með gögn í hendi. Virðistillagan fyrir þau: leikurinn eykur virkni, endurkomu og tónlistaruppgötvun hjá þeirra notendum, og gæti fært þeim nýja notendur í gegnum vinahópa.

## Leikflæði — 6 skjáir

**Mikilvæg regla:** Flokkarnir eru EKKI einstaklingsbundið val. Leikstjóri (eða hópurinn saman) ákveður 1–2 sameiginlega flokka fyrir ALLA áður en innsending hefst. Allir þátttakendur fá sömu flokkana og skila inn einu lagi fyrir hvern flokk. Dæmi: umferð 1 er "Guilty pleasure" fyrir allan hópinn, umferð 2 (ef valið) er "Lag sem ég hlustaði á 18 ára" fyrir allan hópinn.

1. **Create or Join Game** — Leikstjóri stofnar leik, aðrir ganga inn.
2. **Lobby** — QR-kóði birtist, vinir skanna og slá inn nafn. Leikstjóri velur hér 1–2 sameiginlega flokka fyrir umferðina/umferðirnar — allir sjá sömu flokkana.
3. **Skila lagi** — Hver þátttakandi skilar inn einu lagi fyrir HVERN af þeim sameiginlegu flokkum sem voru valdir (nafnlaust). Ef 2 flokkar voru valdir skilar hver spilari 2 lögum, einu í hvorn flokk.
4. **Now Playing** — Appið raðar laglistanum (blandað milli flokka eða flokkur fyrir flokk), leikstjóri spilar hvert lag utan appsins.
5. **Giska og gefa einkunn** — Á meðan/eftir hvert lag giska allir á eigandann og gefa einkunn (0–5).
6. **Results** — Eigendur afhjúpaðir, stig reiknuð, titlar veittir.

## Flokkar (dæmi — flokka í tvo hópa í UI: "Tegund" og "Um mig")
Leikstjóri velur 1–2 af þessum flokkum í Lobby-skjánum fyrir ALLAN hópinn — ekki einstaklingsbundið val.
**Tegund:** Rokk, Popp, Guilty pleasure, Lag fyrir ræktina, Lag fyrir lok kvöldsins, Besta íslenska lagið

**Um mig:** Lag sem kemur mér í stuð, Besta lag allra tíma, Lag sem ég hlustaði á 18 ára, Lag sem enginn býst við að ég fíli, Lag sem ég myndi velja í karaoke, Lag sem lýsir einhverjum öðrum í hópnum, Óþolandi gott lag

Raunverulegi listinn (ensku, flatur — ekki grúppaður í UI-inu) er í `src/state/mockData.ts` (`CATEGORIES`).

**Endurskoðað 2026-09-17** (áður en einkalistar-fídusinn er byggður ofan á flokka-ID-in, sjá "Notendaaðgangur..." kaflann): fækkað úr 50 í 41 flokk. Tekið út: hreinar „hvað er uppáhalds/besta X-ið þitt" spurningar sem gáfu enga innsýn í manneskjuna (My All-Time Favourite, The Best Song From the 90s, My Favourite Song by a Solo Artist, o.fl.), og sameinuð pör sem spurðu í raun sömu spurningu tvisvar (t.d. „Wake Me From a Coma" inn í „Gets Me Going"/„Party Starter"). Nokkrir „favorite X" flokkar héldu sæti en fengu nýtt orðalag sem krefst skoðunar/andstæðu í staðinn fyrir flatt „uppáhalds" (sama trix og gerir „A Song Everyone Hates but I Love" áhugaverðan) — t.d. „My Favourite Song From a Movie" varð „A Song That's Better Than the Movie It's From".

**Frekari fækkun (eftir ábendingu notanda):** „The Song That Was Everywhere the Year You Turned 18" tekinn út — 40 flokkar eftir. Engin önnur tilvísun í `everywhere-turned-18`-ID-ið annars staðar í kóðanum, örugg eyðing.

**Nýr flokkur bætt við (eftir ábendingu notanda):** „My Gym Song" (`gym-song`) — 41 flokkur núna.

**Enn ein fækkun (eftir ábendingu notanda):** „A Song That's Better Than the Movie It's From" (`better-than-the-movie`) tekinn út — 40 flokkar núna, sem fer nákvæmlega upp í 4 heilar síður af 10 í `CategoryPicker` (`PAGE_SIZE = 10`) í stað þess að skilja eftir hálf-tóma 5. síðu með einum flokki.

**Sex nýir flokkar (eftir ábendingu notanda, 2026-12-22):** „A Total Banger" (`total-banger`), „A Song From a Video Game" (`video-game-song`), „A Heavy Metal Anthem" (`heavy-metal`), „A Forgotten Hit" (`forgotten-hit`), „The Ultimate Love Song" (`love-song`), „Before We Hit the Town" (`before-hitting-town` — „upphitun fyrir bæinn", þ.e. lag í fyrirpartýinu áður en hópurinn fer niður í miðbæ). 46 flokkar núna, 5. síðan í `CategoryPicker` er með 6.

**„NEW" merki á nýjum flokkum:** `Category` fékk valfrjálsan `addedAt` (ISO dagsetning). `CategoryPicker` sýnir bleikt „NEW" merki efst til vinstri á flokki (á móti hakinu efst til hægri) í `NEW_CATEGORY_DAYS` (90 daga, ~3 mánuði) frá þeirri dagsetningu — hverfur svo sjálfkrafa, engin handavinna. Gömlu 40 flokkarnir hafa ekkert `addedAt` og fá aldrei merkið. **Muna að setja `addedAt` á hvern nýjan flokk.** Grindin fékk `pt-2` svo horn-merkin á efstu röðinni klippist ekki af `overflow-hidden` í `SwipeCarousel`. Röðun (Most popular / Newest / A–Z) var rædd en frestað — „Most popular" myndi krefjast teljara í Firebase (`categoryStats/{id}`, hækkaður í `startSubmitting`) og breytingar á Firebase-reglum.

## Stigagjöf (samræmt)
- Rétt ágiskun á eiganda lags: **+3 stig**
- Eigandi fær MEÐALTAL (ekki summu) einkunna frá öðrum, á skalanum 0–5
- Bónus ef enginn giskar rétt á eigandann: **+2 stig**
- Bónus fyrir hæst metna lag umferðarinnar: **+2 stig**
- "Great Minds" bónus ef tveir eða fleiri velja sama lagið óháð hvor öðrum: **+1 stig** hvor
- Ekki hægt að giska á eða gefa einkunn fyrir eigið lag (sjálfgefið útilokað úr valmöguleikum)

## Titlar í restina
- Music Mind Reader — flestar réttar ágiskanir
- Best Taste — hæsta meðaleinkunn laga
- Master of Disguise — fæstir fundu lögin þín
- Most Predictable — allir fundu lögin þín
- Musical Criminal — lægsta einkunn kvöldsins

## Brúnatilvik — ákveðnar lausnir
- **Sama lag valið af tveimur:** leyft, ekki hindrað (val er blint/samtímis) → "Great Minds" bónus við afhjúpun.
- **Enginn skilar lagi í tæka tíð:** umferð heldur áfram, viðkomandi fær 0 stig fyrir þá umferð.
- **Hópstærð:** miðað við 4–10 spilara fyrir bestu upplifun.
- **Lengd leiks:** sjálfgefið EIN umferð (einn flokkur) = ~20–30 mín. "Extended Play" valkostur bætir við öðrum flokki fyrir þá sem vilja lengri leik.

## Tæknileg nálgun fyrir fyrstu útgáfu
- Einfalt vefapp (mobile-first), ekkert niðurhal — virkar í vafra á síma.
- Enginn Spotify/tónlistar-API í v1. Handvirk innslátur á lag/flytjanda eða hlekk sem texta.
- Kjarnaáskorunin er rauntímasamstilling milli síma (svipað og Kahoot/Jackbox arkitektúr): einn "leikstjóra"-skjár + símar sem tengjast með leikkóða/QR, líklega með websockets fyrir lifandi stöðu (lobby, hver er búinn að skila, núverandi umferð o.s.frv.).
- Fyrsta skref: static/frontend frumgerð með gervigögnum og 4 "leikmönnum" til að sannreyna leikjaflæðið, áður en alvöru fjölspilun (bakendi + websockets + gagnagrunnur) er byggð.

## Næstu skref
1. Byggja smellanlega frumgerð af 6 skjáunum með gervigögnum (engin raunveruleg fjölspilun ennþá).
2. Prófa leikjaflæðið með alvöru hópi (pappír/Figma eða frumgerðin sjálf).
3. Byggja raunverulega fjölspilun (bakendi, websockets, gagnagrunnur fyrir leiki/spilara/lög/stig).
4. Safna notkunargögnum (fjöldi leikja, endurkoma, meðaltími í leik).
5. Þegar traustur notendafjöldi/gögn liggja fyrir: hafa samband við Spotify/Tidal viðskiptaþróun með tilbúna vöru og gögn.

## Fjölspilun — Arkitektúr (viðbót við upprunalega spec)

### Ákvörðun
Netshýst lausn, EKKI staðarnet (local WiFi). Ástæða: gestir geta verið á farsímagögnum (5G/4G) í stað sama WiFi-nets, og staðarnets-lausn myndi bresta fyrir þá. Netshýst lausn virkar óháð network — WiFi eða farsímagögn, sama hvað.

### Tækni
- **Frontend**: sama Vite + React + TypeScript + Tailwind + Zustand grunnur og áður — engin ástæða til að endurskrifa það sem er þegar til.
- **Realtime bakendi**: Firebase Realtime Database (eða Supabase Realtime sem jafngildur valkostur). Ástæða: ELDIR er ekki þörf á að skrifa/hýsa eigin websocket-server — client SDK-ið talar beint við þjónustuna, og allar breytingar sem einn síma gerir birtast sjálfkrafa á öllum öðrum símum sem eru „subscribed" á sama leik.
- **Hýsing fyrir frontend**: Vercel eða Netlify — ókeypis, sjálfvirk dreifing beint úr git repo-inu sem er nú þegar til.
- **Gagnalíkan**: eitt tré `games/{roomCode}` í Firebase sem inniheldur: `players` (nafn + id hvers leikmanns), `phase` (lobby / submit / playing / guessing / results), `categories`, `submissions`, `guesses`, `ratings`. Allir símar sem hlusta á sama `roomCode` fá breytingar í rauntíma sjálfkrafa, engin handvirk endurhleðsla.
- **Auðkenni leikmanns**: engin innskráning eða reikningar. Bara nafn + slembinn client-ID sem er vistaður í `localStorage` símans, bundinn við þennan `roomCode`. Ef síminn missir samband og tengist aftur (t.d. lyftan, veikt merki), finnur hann sjálfan sig aftur í sama leik með sama ID.
- **Host-arftaki**: ef host (,,lobby master") leaves-ar leikinn (`leaveGame`, t.d. Home-takkinn í hamborgara-glugganum, EÐA „Leave Game" á Results) fær herbergið sjálfkrafa nýjan host — sá sem hefur verið lengst í `players`-listanum (fyrir utan þann sem er að fara), aldrei tilviljunarkennt val. Uppfærslan er EIN `update()`-köll svo herbergið er aldrei stundarkorn án host fyrir aðra spilara sem hlusta. Athugið: þetta grípur bara sjálfviljuga „leave" — ef host lokar bara flipanum/appinu án þess að ýta á neitt er ekkert „presence"-kerfi til að taka eftir því, svo `hostId` breytist ekki fyrr en einhver leaves-ar formlega.
- **„Leave" fjarlægir röðina úr `players` EINGÖNGU í allra fyrsta lobby-inu:** `leaveGame(removeFromRoom)` eyðir röðinni bara ef `removeFromRoom` OG `phase === 'lobby'` OG `roundsCompleted === 0`. Í öllum öðrum tilvikum (mið-umferð um Home-takkann, „Leave Game" á Results, EÐA — mikilvægt — Home-takkinn í lobby-inu Á MILLI umferða) er röðin skilin eftir og `lobbyReady/{id}: true` + `finalConfirmations/{id}: true` skrifað fyrir viðkomandi í staðinn. Ástæðurnar eru þrjár:
  1. Ef röðin er tekin úr `players` mið-umferð, festist hópurinn — hvorki `finalizeRoundIfReady` (bíður `lobbyReady` frá ÖLLUM `players`) né „See Results" (bíður `finalConfirmations`/`allConfirmed` frá ÖLLUM `players`) kemst nokkurn tímann áfram ef einhver sem er farinn er samt talinn með. Villan sem kom upp í alvöru: host fór úr leiknum á Results, hinir tveir ýttu á „Go to lobby" og sátu fastir á „Waiting for everyone to head back to the Lobby..." að eilífu.
  2. Röðin þarf að lifa áfram svo lagið/giskin/einkunnirnar sem eru geymd á sama `playerId` glatist ekki, og svo reconnect-með-nafni (næsta punktur) hafi eitthvað til að finna.
  3. **`totalScore` er geymt Á sömu röðinni** — svo eftir að a.m.k. ein umferð er búin (`roundsCompleted > 0`) þýðir „lobby" EKKI lengur „ekkert er í húfi hér". Villan sem kom upp: einhver leaves-aði á milli umferðar 3 og 4, `phase === 'lobby'` blekkti gömlu skilyrðin til að halda að það væri óhætt að eyða röðinni, og öll uppsöfnuðu stigin hans hurfu með henni — endurtenging bjó bara til nýjan spilara með 0 stig því ekkert var eftir til að finna.
  Bæði flögg (`lobbyReady`/`finalConfirmations`) núllstillast hvort sem er við næstu umferð (`finalizeRoundIfReady`), og að senda inn svar aftur eftir reconnect hreinsar `finalConfirmations` sjálfkrafa (sjá `submitGuess`/`submitRating`) — svo þetta getur aldrei falið alvöru ókláraða vinnu á bak við falska „confirmed" stöðu.
- **Reconnect með sama nafni** (`joinGame`): ef nafn sem einhver skrifar passar (case-insensitive) við núverandi spilara í `players`, er það meðhöndlað sem ENDURTENGING í stað þess að búa til nýjan spilara — sama `playerId` er tekið upp aftur (þeirra fyrra lag/gisk/einkunnir/`totalScore`, allt geymt á því ID-i, kemur með). Þetta gildir: ALLTAF þegar `phase !== 'lobby'` (umferð þegar hafin — þar getur nafnasamsvörun aldrei verið neitt annað en endurtenging, því glæný manneskja kemst ekki inn þá hvort eð er), OG í `phase === 'lobby'` EF `roundsCompleted > 0` (þ.e. herbergið er að byrja aðra umferð — nákvæmlega þegar „quiet"-leave að ofan getur skilið eftir stigaða röð sem einhver gengur svo aftur inn í). Í allra fyrsta lobby-inu (`roundsCompleted === 0`) er nafnasamsvörun EKKI virkjuð — tveir mismunandi vinir sem skrifa báðir „Alex" eiga að fá tvær aðskildar raðir, ekki eina umdeilda. Til viðbótar við `resumeSession()` (virkar bara ef `localStorage` lifir af — sama vafri/tæki), grípur þetta þegar einhver missir sambandið og þarf að byrja join-flæðið alveg upp á nýtt (nýtt tæki, hreinsað `localStorage`, Home-takkinn ýttur óvart, o.s.frv.). Engin „presence"-staðfesting er til að vita hvort upprunalega session-ið sé raunverulega farið — nafnasamsvörun er sami trausts-grunnur og room-kóðinn sjálfur byggir á (ekkert innskráningarkerfi til að byrja með), í lagi fyrir vinahóp, ekki öryggisvörn.
  - **Endurtenging á meðan enn er verið á Results má ekki hoppa fram hjá því:** `leaveGame` merkir þann sem fer sem `lobbyReady`/`finalConfirmations` (sjá að ofan) svo hann festi ekki hina — en það þýddi að endurtenging meðan `phase` er ennþá `'results'` lenti beint í Lobby (`usePhaseNavigation` túlkar `lobbyReady` sem „búinn að ýta á Go to lobby") og viðkomandi missti algjörlega af því að sjá stigatöfluna sína þessa umferð. Endurtenging hreinsar því núna `lobbyReady`/`finalConfirmations` fyrir sig aftur um leið og hún tekur upp gömlu röðina — skaðlaust þegar hvorugt flaggið skiptir máli (`phase` hvorki `'results'` né wrap-up), en tryggir að sá sem kemur til baka lendi á Results (eða confirm-skjánum) og fái sjálfur að staðfesta, ekki að vera talinn búinn án þess að hafa séð neitt.
- **Yfirgefin lota rennur út (eftir ábendingu notanda — lokaði flipanum í lobby og lenti aftur í sama dauða lobby-inu dögum seinna):** `mmr_session` geymir núna líka `lastActiveAt`. `useIdleSessionTimeout` (`App.tsx`) uppfærir hann á mínútu fresti meðan appið er opið og SÝNILEGT í herbergi, og við hverja `visibilitychange` (svo það að loka flipanum skráir lokunartímann). Sé lotan eldri en `SESSION_IDLE_TIMEOUT_MS` (6 klst, `gameStore.ts`): (a) `resumeSession` við fyrstu hleðslu tengist EKKI aftur heldur yfirgefur herbergið með sömu skrifum og Leave-takkinn (`buildLeaveUpdates`, sameiginlegt fall með `leaveGame` — host-arftaki, sæti losað í fyrsta lobby-inu, annars `lobbyReady`/`finalConfirmations`) og byrjar á forsíðunni; (b) flipi sem var aldrei lokað, bara í bakgrunni, kallar `leaveGame()` + fer heim um leið og hann verður sýnilegur aftur. Gildir í ÖLLUM fösum, ekki bara lobby — dauður leikur dögum seinna er sama vandamál. Lotur vistaðar fyrir þessa breytingu (ekkert `lastActiveAt`) teljast ferskar einu sinni. Þekkt: flipi sem er opinn og SÝNILEGUR allan tímann (t.d. tölva sem sefur aldrei) rennur aldrei út. Staðfest með Playwright: fersk endurhleðsla tengist aftur; 7 klst gamall gestur lendir á forsíðu og hverfur úr spilaralista host; 7 klst gamall host lendir á forsíðu og næsti spilari verður host; bakgrunnsflipi sem verður sýnilegur eftir 7 klst fer heim.
- **Join-kóði**: 4-6 handahófskennd tákn (t.d. "BLUE7"), sýnt sem texti OG QR-kóði sem vísar beint í `https://<domain>/join/<roomCode>` — skönnun opnar join-skjáinn með kóðanum útfylltum sjálfkrafa. Auk þess: `RoomCodeBadge` (`src/components/RoomCodeBadge.tsx`) sýnir kóðann sem lítinn merkimiða efst hægra megin á ÖLLUM skjám (á móti hamborgara-takkanum) meðan `roomCode` er til — svo hann gleymist ekki þótt einhver fari óvart í Home og þurfi að reconnecta. Smellur á hann afritar kóðann (`navigator.clipboard`) og sýnir „Copied!" í 1,2 sek. Þess vegna nota Lobby og Results núna `pt-16` (eins og hinir skjáirnir) í stað `py-8` — annars skaraðist stóra „Music Mind Reader" fyrirsögnin við merkimiðann.

### Hvað breytist í núverandi kóða
- `gameStore.ts` breytist úr „uppspretta sannleikans" (allt í client-minni) í „syncaðan spegil" af Firebase-gögnunum. Aðgerðir eins og að skila lagi, giska eða gefa einkunn verða núna skrif til Firebase í stað þess að breyta local state beint — breytingin birtist svo öllum símum um leið, þeirra á meðal þeim sem framkvæmdi hana.
- `PlayerSwitcher`-component (sem lét okkur prófa sem 4 mismunandi leikmenn á einum skjá) er ekki lengur þörf í alvöru fjölspilun — hver sími ER sinn eigin leikmaður núna. Hægt að halda honum til hliðar sem debug-tól fyrir þróun.
- Lobby-skjárinn fær núna ALVÖRU lista yfir hverjir eru komnir inn, uppfærður í rauntíma, í stað gervigagna.
- `scoring.ts` (allar fimm reglurnar) þarf ekki að breytast — sömu hreinu útreikningsfallin, keyrð á endanlegum gögnum úr Firebase þegar öll innsending er búin.

### Röð vinnu
1. Setja upp Firebase-verkefni (ókeypis) og bæta SDK við núverandi React-verkefni.
2. Skilgreina `games/{roomCode}` gagnalíkanið sem endurspeglar núverandi TypeScript-týpur (`Player`, `Song`, `Category`, `Guess`, `Round`).
3. Breyta `gameStore.ts` úr local-state í Firebase-syncað state.
4. Uppfæra Lobby-skjáinn til að sýna alvöru leikmenn sem ganga inn í rauntíma, með join-kóða + QR.
5. Deploya frontend á Vercel/Netlify svo hlekkurinn/QR-kóðinn virki fyrir alla gesti, óháð network.
6. Prófa með alvöru hópi þar sem sumir eru á WiFi og sumir á farsímagögnum samtímis, til að staðfesta að netshýsta lausnin virki fyrir öll tilvik.


## Viðvarandi lobby með uppsafnaðri stigagjöf (viðbót við CLAUDE.md)

### Vandamál sem leyst er
Núna endar leikur á að leysa upp herbergið — hópurinn þarf að stofna/joina nýtt lobby til að spila aftur saman, og stig byrja alltaf á núlli. Notendaábending (frá playtesti): hópurinn vill geta haldið áfram að spila fleiri umferðir í sama lobby-inu, með uppsafnaðri stigatölu sem safnast upp á milli umferða.

### Gagnalíkan
Bæta við `totalScore` (eða sambærilegu) fyrir hvern leikmann í `players/{playerId}` sem lifir áfram milli umferða — ólíkt umferðar-sértækum gögnum (`songs`, `guesses`, `ratings`, `songOrder`, `currentSongIndex`, `selectedCategoryIds`) sem núllstillast við hverja nýja umferð.

### Results-skjárinn
Tveir hnappar, í þessari röð:
1. **„Go to lobby"** (nýr, efri/aðal-hnappur) — bætir stigum þessarar umferðar við `totalScore` hvers leikmanns, núllstillir umferðargögnin, og fer með ALLA aftur í SAMA lobby (sama `roomCode`) — ekki nýtt herbergi.
2. **„Leave Game"** (sami hnappur og er nú þegar til, óbreyttur að staðsetningu/hegðun fyrir neðan) — fyrir þá sem vilja hætta alveg og leysa upp herbergið.

### Lobby-skjárinn
Sýnir „leaderboard" með uppsafnaðri stigatölu (`totalScore`) um leið og a.m.k. ein umferð er búin — falið í allra fyrstu umferð þar sem ekkert er til að sýna enn.

### Nýir leikmenn milli umferða
Leyft — ef einhver joinar eftir að fyrsta umferð er búin, byrjar hann á núlli í `totalScore` en sést strax á leaderboard-inu með hinum. Ef hópurinn vill alveg nýtt herbergi (t.d. fyrir annan/nýjan hóp), fara þeir bara í Home og stofna nýtt lobby eins og áður — það flæði er óbreytt.

### Óbreytt
Sjálf stigaútreikningsrökin í `scoring.ts` fyrir eina umferð breytast ekki — þetta er bara viðbótarlag sem safnar saman niðurstöðum margra umferða ofan á það sem er nú þegar til.

### Staða — útfært
Ábending úr playtesti: það fór í taugarnar á fólki að þurfa að bíða þangað til BÓKSTAFLEGA allir höfðu ýtt á „Go to Lobby" áður en NOKKUR sá uppfærða stigatölu — jafnvel sá sem var fyrstur að ýta sat og horfði á gömlu töluna þangað til sá síðasti loksins ýtti líka. Lagað með því að skilja að tvennt sem áður gerðist í einu skrefi (`finalizeRoundIfReady`, læst á að ALLIR séu tilbúnir):
- **`totalScore`-útreikningur og -skrif** (`applyRoundScoresIfNeeded` í `gameStore.ts`) gerist núna strax þegar FYRSTI leikmaðurinn ýtir á „Go to Lobby" (kallað úr `returnToLobby()`), varið af `roundScoresApplied` fána svo það gerist bara einu sinni sama hvort margir ýti nánast samtímis.
- **Sjálf umferðar-núllstillingin** (`songs`/`guesses`/`ratings`/`songOrder`/`phase`/`roundsCompleted++` o.s.frv.) bíður áfram þangað til ALLIR eru tilbúnir (`finalizeRoundIfReady`), enda þarf sá gögn að haldast óhreyfð fyrir þá sem eru ennþá að skoða Results-skjáinn. `applyRoundScoresIfNeeded` er kallað þar líka, en er þá bara „no-op ef þegar gert" varnarnet.

Niðurstaðan: sá sem ýtir fyrstur sér uppfærða heildarstigatölu sína um leið og hann lendir í lobby-inu, í stað þess að bíða eftir öllum hinum.

**Böggur sem kom upp í alvöru spilun (fannst og lagað sama kvöld):** einn spilari, Results sýndi „+5 stig" (enginn gat giskað á hann), en Lobby-inn rétt á eftir sýndi 0. Rótin: `finalizeRoundIfReady` kallaði `applyRoundScoresIfNeeded()` án þess að BÍÐA eftir henni áður en hún hélt áfram með sjálfa umferðar-núllstillinguna (`songs`/`guesses`/`ratings: null`). Með einum spilara (eða hvenær sem síðasti spilarinn til að ýta á „Go to Lobby" er sá sami og klárar „allir tilbúnir" skilyrðið) gerast bæði kallið úr `returnToLobby()` OG núllstillingin úr `finalizeRoundIfReady()` nánast samtímis á sama tæki — ef núllstillingin nær að skrifa `null` yfir umferðargögnin ÁÐUR en stigaútreikningurinn nær að lesa þau, reiknast allir með 0 stig og EKKERT skrifast (því `roundScore !== 0` skilyrðið sleppir núll-breytingum). Lagað: `finalizeRoundIfReady` er núna `async` og `await`-ar `applyRoundScoresIfNeeded()` (sem sjálf `await`-ar núna líka sína eigin `totalScore`-skrifun) áður en hún snertir umferðargögnin.

**Uppfært eftir ábendingu notanda: „Leave Game" tekið alveg út af Results mitt í leik.** Upprunalega tveggja-hnappa hönnunin hér að ofan („Go to lobby" / „Next Round →" sem aðalhnappur + „Leave Game" fyrir neðan) er núna bara einn hnappur — „Next Round →" (eða „✓ Ready for next round — waiting for others" eftir að ýtt er á hann) — í `06-Results.tsx` þegar umferðin sem lauk EKKI er sú síðasta (`!isLastRound`). Ástæðan: appið á ekki að hvetja fólk til að fara mitt í leik með því að bjóða upp á jafn áberandi „leave" valmöguleika við hliðina á aðalaðgerðinni. „Leave Game" er ekki horfið úr appinu — það er áfram aðgengilegt hvenær sem er í gegnum hamborgara-valmyndina (sjá „Notendaaðgangur..." kaflann, tveggja-þrepa staðfesting þar), bara ekki lengur sem sjálfgefinn valmöguleiki beint undir stigatöflunni í enda hverrar umferðar. Síðasta umferðin (`isLastRound`) er ósnert — þar er áfram bara „Final Results →" sem fyrr, sem endar á endanum í Lobby þar sem „Leave Game" birtist sér (bara þegar leikurinn er í raun búinn, sjá „Fyrirfram valinn umferðafjöldi" kaflann).



## Lagaspilun í appinu (viðbót við CLAUDE.md — næsta stóra skref EFTIR að fjölspilun er staðfest í loftinu)

### Vandamálið sem er verið að leysa
Núverandi flæði (leikstjóri spilar lögin utan appsins, t.d. í Spotify/YouTube Music) er tafsamt í framkvæmd: einn þarf að halda utan um playlist í öðru appi, allir þurfa að koma lögunum sínum til hans, og í hvert sinn sem lag klárast þarf hann að finna og velja næsta lag handvirkt í hinu appinu. Þetta er núningsflötur sem getur drepið stemninguna í samkvæminu.

### Ákvörðun
Bæta beinni lagaspilun við appið sjálft, í gegnum YouTube — EKKI Spotify (áfram bannað í leikjum, staðfest fyrr í þessu ferli) og EKKI Deezer (óljósir skilmálar fyrir leikjanotkun). YouTube leyfir innfellingu (embedding) þriðja aðila forrita samkvæmt þeirra eigin verktakareglum, en með skilyrðum.

### Skilyrði frá YouTube sem VERÐUR að fylgja
- Spilarinn verður að vera SÝNILEGUR á skjánum — má ekki fela hann eða spila bara hljóðið í bakgrunni.
- YouTube-uppruni verður að vera skýr fyrir notandanum (merki/branding sýnilegt).
- Ekki má taka hljóðið úr og einangra það frá myndbandinu — spilarinn verður að virka óbreyttur eins og YouTube hannaði hann.
- Engin sérstök takmörkun fannst á leikja-/spurningakeppna-notkun sjálfri (ólíkt Spotify).

Í praxís þýðir þetta: „Now Playing" skjárinn þarf að sýna alvöru YouTube-spilara (með myndbandi) í stað þess að vera bara texti/hljóð falið á bak við eigið útlit.

### Tæknilegar þarfir
- **YouTube Data API**: notað til að leita að og finna rétt myndbands-ID fyrir lagið sem einhver skrifar inn (t.d. „Master of Puppets — Metallica" → finnur samsvarandi YouTube video-ID). Þarf ókeypis Google Cloud-verkefni og API-lykil — svipað ferli og Firebase-uppsetningin sem þið eruð nú þegar vön.
  - **Kvóti (raunverulegt vandamál, kom upp í alvöru spilun):** `search.list` kostar 100 einingar af 10.000/dag sjálfgefnum kvóta — bara **100 leitir á dag samtals fyrir allan hópinn**, sameiginlegt á einum lykli. Nokkrir spilarar sem leita 1-2x hver klára þetta auðveldlega á 2 umferðum. Þegar kvótinn klárast hættir leit að virka fyrir ALLA samtímis (deilt vandamál, ekki staðbundið).
  - Kóðinn (`src/logic/youtube.ts`) minnkar álagið sjálfkrafa: hver leit sækir núna 9 niðurstöður í EINNI köllun (YouTube rukkar sama verð óháð `maxResults`, allt að 50), og „Show next 3 results" opinberar bara meira af því sem er þegar sótt — engin ný köllun fyrr en allar 9 eru búnar. Það minnkar dæmigerða notkun um allt að 3x.
  - Villuboðin greina núna á milli „ekkert fannst" og „leitin er í raun biluð/kvóti búinn" (`error: 'quota' | 'other'` á `YouTubeSearchPage`) — notandinn sér „Song search has hit its limit for today" í stað villandi „Couldn't find a video for X".
  - **Deildur leitar-cache í Firebase** (`songSearchCache/{normaliseruð fyrirspurn}` í `src/logic/youtube.ts`): fyrsta síða hverrar leitar (þ.e. án `pageToken`) er vistuð þar (30 daga TTL) og LESIN ÞVERT Á ÖLL herbergi — ekki bara þitt eigið. Því vinsælli sem leikurinn verður, því fleiri hópar leita að sömu vinsælu lögunum, og því fleiri þeirra fá svar úr cache-inu ókeypis í stað þess að kosta kvóta aftur — þetta er lykilatriðið sem gerir kerfið SKALANLEGT, ekki bara sparar aðeins. Ef lifandi köllun mistekst (kvóti búinn) en gömul (jafnvel útrunnin) cache-færsla er til fyrir nákvæmlega sömu fyrirspurn, er hún notuð í staðinn fyrir að klikka alveg — einmitt þegar cache-ið skiptir mestu máli (undir álagi).
    - **KREFST BREYTINGAR Á FIREBASE-REGLUM (Realtime Database), UTAN KÓÐA:** staðfest með beinni prófun að núverandi reglur hafna `songSearchCache` (`permission_denied`) því þær ná bara yfir `games/*`. Cache-ið er þar til „off" í praxís (leitin virkar samt eðlilega, bara án cache-ávinnings) þangað til reglunum er breytt. Í Firebase Console → Realtime Database → Rules, bæta `songSearchCache` við sem systurgrein `games`-reglunnar, með sama aðgengi og hún er nú þegar með (ekkert auðkenningarkerfi er í appinu, svo `games` er líklega alveg opið):
      ```json
      "songSearchCache": {
        ".read": true,
        ".write": true
      }
      ```
      (passa að þetta sé INNAN `"rules": { ... }` hlutans, við hliðina á núverandi `"games"` grein — ekki í staðinn fyrir hana.)
  - **ÞARF SAMT AÐGERÐ UTAN KÓÐA — hærri kvóti:** cache-ið og batching-ið hér að ofan STRETCHA sama kvótann lengra, en búa ekki til meiri kvóta. Ef leikurinn verður vinsæll þarf raunverulega hærri dagskvóta hjá Google:
    1. Google Cloud Console (console.cloud.google.com) → veldu rétta verkefnið (sama og YouTube API lykillinn tilheyrir).
    2. APIs & Services → Enabled APIs → „YouTube Data API v3" → flipinn „Quotas & System Limits" (eða beint: APIs & Services → Quotas, sía á „YouTube Data API v3").
    3. Finna „Queries per day" — smella á reitinn, „EDIT QUOTAS" (eða „Request higher quota" hnappur).
    4. Fylla út eyðublaðið: lýsa appinu stuttlega (samkvæmisleikur, party-app, hversu margar fyrirspurnir er ætlast til á dag) og hversu háan kvóta er beðið um — t.d. 50.000-100.000 einingar/dag (500-1000 leitir/dag) er hófleg byrjunarbeiðni.
    5. Google svarar yfirleitt á nokkrum dögum. Ekki víst að beiðnin sé samþykkt að fullu, en oft fæst einhver hækkun fyrir lögmæt lítil verkefni.
    - Ódýrari millileikur ef bið eftir svari er löng: nýtt, ALVEG SÉRSTAKT Google Cloud-verkefni (með sínum eigin YouTube API-lykli) fær sinn eigin sjálfstæða 10.000/dag kvóta — ekki „svindl" af hálfu Google (hvert verkefni fær frían grunnkvóta), en krefst þess að skipta um lykil í GitHub Secrets ef/þegar núverandi klárast, sem er handavinna, ekki sjálfvirk lausn.
- **YouTube IFrame Player API**: notað til að spila valda myndbandið beint í appinu, sýnilegt á skjánum.
- Söngvaleitin (MusicBrainz, sem áður var rædd fyrir autocomplete) og YouTube-leitin geta unnið saman: MusicBrainz gefur „rétt" nafn á lagi/flytjanda, YouTube-leitin finnur svo myndbands-ID til að spila.

### Hvað breytist í leikjaflæðinu
- Í stað þess að leikstjóri „finni og spili" hvert lag handvirkt utan appsins, spilar appið sjálft næsta lag sjálfkrafa þegar röðin kemur að því (nýtir sömu „phase"/röð-strúktúr og fjölspilunar-planið notar nú þegar fyrir `songOrder`/`currentSongIndex`).
- Allir sjá sama YouTube-spilarann samtímis (ekki bara leikstjórinn) — sem er í raun betri upplifun en núverandi fyrirkomulag þar sem bara leikstjórinn horfir á skjáinn sem spilar tónlistina.
- Handvirki textainnslátturinn helst sem öryggisnet: ef YouTube-leitin finnur ekkert samsvarandi myndband fyrir lagið sem einhver skrifaði inn, þarf notandinn samt að geta klárað innsendinguna (t.d. með því að líma inn beinan YouTube-hlekk sjálfur í staðinn).

### Röð — EKKI byrja fyrr en núverandi fjölspilunarvinna er staðfest í loftinu
1. Klára núverandi skref: öryggisreglur birtar, GitHub Secrets komin inn, deployað, prófað með alvöru hópi á mismunandi netum.
2. Stofna Google Cloud-verkefni + YouTube Data API lykil (þið gerið, svipað og Firebase-skrefin).
3. Bæta YouTube-leit við lagaskil-flæðið (finna video-ID við innsendingu eða þegar „Now Playing" hefst).
4. Skipta út „leikstjóri spilar utan appsins" fyrir alvöru IFrame-spilara á Now Playing-skjánum, tengdan við `songOrder`/`currentSongIndex`.
5. Handvirkt öryggisnet: leyfa beinan YouTube-hlekk sem varaleið ef sjálfvirk leit finnur ekki réttan hlut.
6. Prófa með alvöru hópi — staðfesta að sjálfvirk spilun/framvinda virki fyrir alla samtímis.

## Flæðandi lobby + dýnamísk stigagjöf (viðbót við CLAUDE.md)

### 1. Enginn fyrirfram valinn spilarafjöldi

Leikstjóri velur flokk(a) og fer beint inn í lobby-ið — ALDREI spurður hversu margir eigi að spila. Það er ekkert „slots"-hugtak.

- `players`-nóðan í Firebase er listi sem stækkar lífrænt eftir því sem fólk joinar. Hver nýr spilari = nýr lykill undir `players/{playerId}`, ekkert frátekið fyrirfram.
- Lobby-skjárinn sýnir bara þá sem eru komnir inn hverju sinni, uppfært í rauntíma.
- „Byrja leik" hnappurinn virkjast um leið og lágmarksfjöldi (t.d. 2+) er kominn inn. Leikstjóri má samt bíða lengur — 4–10 spilarar er kjörsvið fyrir upplifunina, ekki krafa.
- Join er opið hvenær sem er á meðan `phase === 'lobby'`. Um leið og `phase` fer í `submit` er lokað fyrir nýja spilara þar til næsta umferð (join milli umferða er þegar leyft, sjá viðvarandi-lobby-planið).

### 2. Einkunnaskalinn verður að vera dýnamískur, ekki fastur 0–10

Núverandi kerfi: hver giskandi úthlutar HVERJU lagi (nema sínu eigin) STAKRI einkunn — sama gildi má ekki nota tvisvar hjá sama giskanda. Þetta er í raun röðun/úthlutun stiga, ekki frjáls endurtekin einkunnagjöf.

Fastur skali 0–10 (11 gildi) dugði nákvæmlega fyrir allt að 12 spilara, af því hver giskar á 11 önnur lög. Skalinn á ALLTAF að vera a.m.k. 0–10 — hann stækkar bara ef leikmenn verða fleiri en 12.

**Formúla:**
```
hámarkseinkunn = max(10, N - 2)
```
þar sem `N` = fjöldi laga sem eru í spilun þessa umferð (lög sem raunverulega komust í spilun — ekki heildarfjöldi skráðra spilara, sjá brúnatilvikið um að skila ekki lagi í tæka tíð).

Dæmi:
| Lög í umferð (N) | Skali |
|---|---|
| 3 | 0–10 (lágmark) |
| 12 | 0–10 |
| 13 | 0–11 |
| 14 | 0–12 |

Reiknað í byrjun hverrar umferðar — ekki hardkódað gildi í kóðanum lengur.

### 3. Normalisering — ákveðið gegn (var íhugað, ekki útfært)

Í fyrstu var talið að af því skalinn getur verið mismunandi milli umferða (8 spiluðu → 0–6, 12 spiluðu → 0–10) þyrfti að normalisera hráar einkunnir (`einkunn / (N-2)`) áður en þær leggjast í `totalScore`, svo „besta frammistaða" væri alltaf jafn mikils virði.

**Ákvörðun:** ekki gera þetta. Leikjarökin, meðaltalsútreikningurinn og `totalScore`-uppsöfnunin breytast ekki neitt — hráa einkunnin (nú allt að `N-2`) flæðir í gegn nákvæmlega eins og `0–10` gerði. Eina sem raunverulega breytist er að nú er hægt að gefa hærri en 10 í stærri umferð, og það misræmi milli umferða er samþykkt sem nógu sanngjarnt. `scoring.ts` er því ósnert.


## Mjúk umskipting milli laga (viðbót við CLAUDE.md — hluti af lagaspilun í appinu)

Þegar skipt er úr einu lagi yfir í það næsta (t.d. þegar allir eru búnir að giska/gefa einkunn fyrir núverandi lag), á hljóðið að fjara út frekar en að stoppa/skipta harkalega — ekki harður "cut" á milli laga.

### Útfærsla
- Nota `player.setVolume(0–100)` úr YouTube IFrame Player API-inu — staðlað stýring sem spilarinn sjálfur býður upp á, ekki einangrun á hljóði frá myndbandi, svo þetta brýtur ekki YouTube-skilyrðin sem eru þegar skráð fyrir lagaspilunina.
- Keyra stutt interval sem lækkar hljóðstyrk skref fyrir skref (t.d. 100 → 0 á ~1–1.5 sek).
- Hlaða næsta lag inn (`loadVideoById`) þegar hljóðstyrkur er kominn í 0.
- Hækka hljóðstyrk aftur (fade-in) um leið og nýja lagið byrjar — gefur „crossfade"-tilfinningu í stað harkalegs skiptis.

### Sjónræn mýking (valfrjálst, til viðbótar)
IFrame API hefur enga innbyggða leið til að láta sjálft MYNDIÐ fjara út (bara hljóðið). Ef sjónræn mýking er líka æskileg: nota létt yfirlags-element (t.d. svartur `div` með `opacity`-transition) sem hylur spilarann rétt á meðan skiptingin á sér stað, samstillt við hljóðfade-ið — gefur „fade to black og til baka" tilfinningu.

### Staða
Útfært (`src/components/NowPlayingPlayer.tsx`): spilarinn notar YouTube IFrame Player API-ið í stað hrás `<iframe>` — hljóðið fjarar út (~0.9s), næsta lag hleðst inn með `loadVideoById`, svartur yfirlags-`div` hylur skiptinguna.

**Allir fá spilarann + myndbandið** (ekki bara host) svo fólk sem spilar fjarri (erlendis, annarsstaðar á landinu, kemst ekki í partýið) getur fylgst með. Bara spilari host-tækisins:
- keyrir hópframvindu (`onCap`/`onEnded` → `doAdvance`) — í `05-GuessAndRate.tsx` eru þessi callback + `capSeconds` gefin `null`/no-op nema `isHost`, svo einn ritari helst.
- spilar með hljóði sjálfgefið. Aðrir (`follower` prop = `!isHost`) byrja á **mute** (`playerVars.mute: 1`, því fjar-tæki lendir oft á skjánum án nokkurs user-gesture — phase-breyting kemur frá Firebase) og fá „🔇 Unmute to hear the music" hnapp. Valið geymt per tæki (`localStorage` `mmr-player-sound-on`).

Hljóð-endurheimt: `setVolume`-köll á meðan nýtt lag er enn að buffera geta týnst, svo hljóðstaðan er ekki sett fyrr en `onStateChange` → `PLAYING` (`applyAudioOnPlaying`): sound-on → `unMute()` + fade upp; sound-off → `mute()` + forstilltur `setVolume`. 700ms síðar (sound-on) er athugað `isMuted()` — ef vafrinn neitar að af-þagga birtist „tap to unmute" hnappur yfir spilaranum (smellur = gesture → virkar).

Hljóðstyrkur: eigin volume-slaufa + 🔊/🔇 toggle undir spilaranum (`setVolume`, geymt í `localStorage` `mmr-player-volume`) — YouTube-spilarans eigin stýring er óþægileg, sérstaklega í tölvu.

Í DEV er `window.__mmrPlayer` látið vísa á `YT.Player` til að auðvelda prófun.

Þekkt: fjar-spilarar eru ekki sekúndu-samstilltir við host (hvert tæki spilar sitt eintak frá 0 þegar lag hleðst) — nóg fyrir „fylgjast með", ekki fyrir nákvæma samspilun.

**Aldursbundin/embed-bönnuð myndbönd** (kom upp í alvöru spilun — handvirkur hlekkur á aldursbundið YouTube-myndband): YouTube leyfir alls ekki að fella slík myndbönd inn (`onError`, kóði 101/150 = embedding disallowed by owner, 100 = fjarlægt/prívat) — ekkert sem appið getur gert til að þvinga þau til að spilast, þetta er hörð YouTube-takmörkun. `onError` er núna meðhöndlað: `videoError` state hylur spilarann aftur með eigin skilaboðum („⚠️ This video can't play here... Tap Skip song" fyrir host, „...Waiting for the host to skip it" fyrir aðra) í stað þess að skilja YouTube-eigin villuskjá (rautt „Sorry, this content is age-restricted") standa óútskýrðan. `advanceGroup()`/tímamælingin fá aldrei atburði fyrir svona lag (hvorki `PLAYING` né `ENDED`), svo eina leiðin áfram er handvirkt „Skip song →" — sem virkar óháð spilarastöðu, þannig hópurinn festist ekki, en þarf samt að vita AÐ hann eigi að ýta á hann, sem er einmitt það sem nýja skilaboðin leysa.

**Sjálfvirk spilun blokkeruð af vafra (kom upp í alvöru spilun — DuckDuckGo-vafrinn):** host-tækið er sjálfgefið óþaggað (`soundOn: true`), en sumir vafrar (staðfest: DuckDuckGo) leyfa alls ekki sjálfvirka spilun MEÐ HLJÓÐI yfir höfuð — lagið hlóðst inn en spilaðist aldrei sjálfkrafa, host þurfti að ýta handvirkt á Play. Kross-blendinga-effect-ið (skiptin milli laga) hafði nú þegar svona „nudge" (kallar `playVideo()` handvirkt ef staðan er ekki þegar PLAYING/BUFFERING 1,2 sek eftir hleðslu) fyrir ÖLL lög EFTIR það fyrsta — en `onReady`-höndlarinn fyrir allra FYRSTA lagið sem spilarinn hleður hafði þetta bara fyrir þögguðu (follower) greinina, ekki fyrir host-greinina. Lagað: sama „nudge"-athugun bætt við `onReady` fyrir bæði tilvik, svo fyrsta lagið fái sömu vörn og öll hin.

**„Unmute" hnappurinn var of auðvelt að missa af (kom upp í alvöru spilun — tveir fjar-spilarar áttuðu sig aldrei á að hægt væri að kveikja á hljóðinu):** hnappurinn („🔇 Unmute to hear the music") var mjó ræma FYRIR NEÐAN sjálfan spilarann — auðvelt að skruna framhjá eða einfaldlega ekki taka eftir, sérstaklega á síma þar sem myndbandið tekur mest af skjánum. Notandi stakk upp á að hafa alla sjálfgefið óþaggaða og frekar leyfa að þagga niður spilarann í staðinn — hafnað (staðfest ástæða þess að fjar-tæki byrja þögguð stendur: mörg vöfrur leyfa alls ekki sjálfvirka spilun MEÐ HLJÓÐI án user-gesture, sjá DuckDuckGo-dæmið að ofan — að byrja óþaggað myndi þýða að myndbandið einfaldlega spilist ALLS EKKI sjálfkrafa hjá mörgum, verra en að þurfa að smella til að heyra). Lausnin sem varð fyrir valinu í staðinn: gera SJÁLFAN „tap to unmute" takkann ómögulegt að missa af. Bæði tilvikin sem áður sýndu sinn eigin, ólíka og lítt áberandi takka (venjulegt „sound off" ástand OG `audioBlocked`-tilvikið þar sem vafri neitar að af-þagga) eru núna EITT sameinað yfirlag (`absolute inset-0`) OFAN Á sjálfu myndbandinu — dökkur bakgrunnur, stórt blikkandi 🔇-tákn (`animate-pulse`) og feitletrað „Tap to unmute", nær yfir alla spilarann svo það er bókstaflega í vegi fyrir að horfa á myndbandið þar til smellt er á það.

**Sami takki, of áberandi í ÖÐRU tilviki (kom upp eftir ábendingu notanda — skjáskot af Wheatus „Teenage Dirtbag" með stóra yfirlagið hylja myndbandið):** yfirlagið hér að ofan var hannað fyrir vandamálið sem það leysti — fjar-spilarar sem áttuðu sig aldrei á að þeir mættu kveikja á hljóðinu. En sama yfirlag birtist líka þegar HÓPURINN er saman í einu herbergi (fjarspilun EKKI virkjuð) — þar er fylgjandi-tækið sjálfgefið þaggað af réttri ástæðu (herbergið heyrir nú þegar tónlistina úr HOST-símanum, margir símar sem allir spila ofan í hvorn annan væri óreiða) og á að VERA áfram þaggað, ekki „vandamál" sem þarf að leysa með áberandi ábendingu. Að hylja myndbandið sem fólk hefur bara gaman af að horfa á, til að bjóða upp á að af-þagga eitthvað sem enginn þarf, var tap án ávinnings.
- Lausn: `remotePlayEnabled` (sama flagg og virkjar textaspjallið, sjá „Textaspjall fyrir fjarspilun" kaflann) gefið sem ný prop til `NowPlayingPlayer`. Stóra, áberandi yfirlagið (`showBigUnmuteOverlay`) birtist núna BARA þegar annað hvort á við: (a) `audioBlocked` — vafri neitar að af-þagga tæki sem VILL hljóð, óháð host/fylgjanda eða fjarspilun, alvöru bilun sem þarf tafarlausa athygli — eða (b) fylgjandi er þaggaður OG fjarspilun er virkjuð, þar sem tækisins eigið hljóð gæti verið eina leiðin til að heyra leikinn yfir höfuð.
- Þegar hvorugt á við (venjuleg sama-herbergi spilun, fylgjandi þaggaður af sjálfgefnu) kemur núna lítill, hógvær „🔇 Tap to unmute" textahnappur FYRIR NEÐAN spilarann í staðinn — sama stíll og 🔊-takkinn/hljóðstyrksrenna sem birtast þar þegar hljóð ER á — svo hver sem vill samt heyra sjálfur (t.d. með heyrnartólum) getur það áfram, án þess að nokkuð hylji myndbandið fyrir þá sem ekki þurfa þess.
- Staðfest með lifandi Playwright-prófun (host + gestur, gestur sem fylgjandi með alvöru myndband hlaðið): sjálfgefið (fjarspilun af) sýnir bara litla textahnappinn, ENGINN stór `absolute inset-0` yfirlagshnappur til staðar; um leið og host kveikir á fjarspilun kemur stóra yfirlagið í staðinn; slökkt aftur á fjarspilun skilar litla hnappnum til baka.

**„Invalid video id" — óheimil YouTube-ID braut spilarann alveg (kom upp í alvöru spilun, staðfest gegnum Sentry):** ólíkt aldursbundnu myndböndunum að ofan (sem YouTube grípur sjálft og sendir `onError`), hendir IFrame Player API-ið ÓGRIPANLEGRI („uncaught, unpromised-catchable") villu djúpt inni í eigin widget-skjali sínu ef `videoId` er ekki nákvæmlega 11 löglegir stafir — `try/catch` í kringum köllin okkar grípur þetta EKKI, af því villan verður til ósamstillt inni í YouTube's eigin loforði (promise), ekki samstillt í okkar eigin kallstæði. Fannst tvöfalt vandamál við beina prófun:
1. Ný `isValidYouTubeVideoId()` (`youtube.ts`) staðfestir sniðið áður en gildi er sent til spilarans yfir höfuð — óheimilt gildi er meðhöndlað nákvæmlega eins og aldursbundið myndband (`videoError` hylur skjáinn, „Tap Skip song").
2. **Mikilvægara:** jafnvel EFTIR þessa hreinsun sprakk villan samt — af því `videoId: undefined` sem LYKILL í `new YTns.Player(host, { videoId: undefined, ... })` hagar sér ÖÐRUVÍSI hjá YouTube en að SLEPPA lyklinum alveg. Lagað með `...(videoId ? { videoId } : {})` í staðinn fyrir `videoId: videoId ?? undefined`. Staðfest með beinni margendurtekinni prófun (þurfti að rekja í gegnum að Vite bætir auka línum við skrána í development-ham, svo línunúmerin í villuboðunum í Sentry pössuðu ekki við frumkóðann beint — náði réttu línunni með því að sækja skrána eins og hún er raunverulega send út).


## Lobby og Game Setup aðskilin (viðbót við CLAUDE.md)

Lobby-skjárinn gerði tvennt á einu korti: sýndi spilaralista OG lét host velja flokk. Þessu er skipt í tvo skjái / tvær phase-ir:

- **Lobby** (`phase: 'lobby'`, `02-Lobby.tsx`) — bara „eru allir komnir?": QR, game code, spilaralisti, „waiting for more players", og (frá 2. umferð) uppsöfnuð stigatafla. Host smellir á **„Set up round"**.
- **Game Setup** (`phase: 'setup'`, `02b-GameSetup.tsx`) — rúmgóður umferðar-stillingaskjár. Núna bara flokkavalið (`CategoryPicker`, syncað lifandi með `chooseCategories`), en lagt upp fyrir fleiri stillingar seinna (Extended Play, umferðarlengd). Host: „Start Submitting Songs" + „← Back to lobby". Aðrir: sjá valinn flokk lifandi + „host is setting up".

Nýjar store-aðgerðir: `startRoundSetup()` (lobby→setup), `backToLobby()` (setup→lobby, opnar join aftur). Join er áfram bara leyft í `phase === 'lobby'` — ef host er kominn í setup og einhvern vantar, fer host „← Back to lobby". Milli umferða: `finalizeRoundIfReady` → `phase: 'lobby'` (stigatafla), svo host í setup aftur.

Þar sem eldri kaflar segja „host velur flokk í Lobby" er átt við þennan Game Setup skjá núna.

**Fyrirsagnir á Game Setup í `text-primary` (eftir ábendingu notanda):** „Round length"/„Number of rounds"/„Remote play"/„Category for this round" voru í sama lit (`text-text-secondary`) og textinn undir þeim, svo allt rann saman. Núna í áherslulit þemans (grænn í dökku, fjólublár í ljósu).

**Gestir sjá allt flokkavalið (eftir ábendingu notanda):** áður sáu aðrir en host bara valinn flokk sem lítinn miða (eða „The host is choosing a category…"). Núna fá þeir sama `CategoryPicker` í `readOnly` ham — allar síður, hægt að fletta (örvar/punktar/sveifla) svo þeir geti stungið upp á flokki upphátt, en reitirnir eru ekki smellanlegir (`aria-disabled`, engin `onClick`) og enginn 🎲 Random takki. Fyrirsögnin segir „{host} is picking the category. Tell them which one you want!". **Val host er vísvitandi EKKI sýnt gestum** (ekkert hak/litur, engin síðuelting) — hópurinn velur saman upphátt, svo gestir vita alltaf hvað varð fyrir valinu (staðfest af notanda; fyrsta útgáfan sýndi valið og elti síðuna, tekið út). Staðfest með Playwright (host + gestur).

### Staða — útfært (🎲 Random takki á flokkavalinu)
Ábending frá notanda (skjáskot af 5-síðna flokkavalinu): bætt við „🎲 Random" hnappi við hliðina á „Pick a category" (`CategoryPicker.tsx`). Útilokar núverandi val úr slembivalinu þegar fleiri en einn flokkur er í boði (svo takkinn breyti alltaf einhverju sýnilegu, aldrei „dauður" smellur sem endurvelur það sem er þegar valið), og hoppar sjálfkrafa á þá síðu sem nýja valið lenti á (`setPage` út frá heildarvísitölu flokksins) — annars hefði slembivalið getað lent á síðu sem host er ekki að skoða, og smellur hefði virst gera ekki neitt. Kallar `chooseCategories([id])` beint (nýtt `onRandomPick`-prop, sér frá `onToggle`) frekar en að endurnýta toggle-rökréttina — að „toggla" flokk sem er þegar valinn myndi afvelja hann, ekki það sem „gefðu mér eitthvað nýtt" takki á að gera. Staðfest með lifandi Playwright-prófun: tveir smellir í röð völdu tvo ólíka flokka, og skjárinn flettist sjálfkrafa yfir á rétta síðu með nýja valið merkt.

## Long/Short lagalengd + sjálfvirk framvinda (viðbót við CLAUDE.md — hluti af lagaspilun í appinu)

Leikstjóri velur hvort umferðin keyrir í „long" eða „short" ham (t.d. valið í lobby-inu, samhliða flokkavali).

### Short
Hópurinn velur á Game Setup nákvæmlega hversu lengi hvert lag spilast: **1 mín / 90 sek / 2 mín** (`SHORT_MODE_CAP_OPTIONS`, sjálfgefið 90 sek, `chooseShortModeCap`, syncað, helst milli umferða eins og `roundMode`).

Lagið spilast ALLTAF valda tímann og skiptir svo yfir í næsta — óháð því hvort allir séu búnir að giska/gefa einkunn eða ekki. Eina sem getur stytt það er annað hvort a) lagið er styttra en valdi tíminn og klárast sjálft (`onEnded`), eða b) leikstjórinn (sá sem bjó til lobby-ið) ýtir á „Skip song".

### Long
Lagið fær að klárast (náttúrulegt `ENDED` frá YouTube IFrame Player API) og þá er sjálfkrafa skipt í næsta lag — nema sá sem bjó til lobby-ið (leikstjórinn) velji að skipta handvirkt yfir í næsta lag fyrr sjálfur.

Í báðum hömum er sjálf skiptingin gerð með fade-út/fade-inn (mjúk hljóðlækkun/hækkun gegnum `setVolume` á IFrame-spilaranum), ekki harkalegt skipti.

### Mikilvægt atriði #1 — tónlistin má ALDREI stoppa
Um leið og skiptiskilyrðið næst (lag klárast, valdi tíminn í short-ham næst, eða host skippar) VERÐUR næsta lag að byrja sjálfkrafa — óháð því hvort einhver einstakur notandi er ennþá ófinished með að giska/gefa einkunn fyrir núverandi lag. Ef tónlistin stoppar af því einhver var ekki tilbúinn, drepur það stemninguna í partýinu (buzz killer). M.ö.o.: framvinda tónlistarinnar fyrir HÓPINN og staða HVERS EINSTAKS notanda eru tvö algjörlega aðskilin kerfi — annað ræður hvenær næsta lag byrjar fyrir alla, hitt er persónulegt og hindrar aldrei hitt.

### Mikilvægt atriði #2 — ólokin giskun/einkunn: farið til baka + sjónræn merking
Ef umskiptin verða áður en einhver notandi er búinn að giska/gefa einkunn fyrir það lag, má hann klára það seinna — fara til baka í listann yfir spiluð lög umferðarinnar og klára giskið/einkunnina þá. Þetta er óhætt af því eigendur laga eru ekki afhjúpaðir fyrr en á Results-skjánum í lok umferðarinnar, svo enginn hefur upplýsingaforskot þótt hann klári seinna en aðrir.

Til að gera þetta skýrt fyrir notandanum: spjaldið fyrir lag sem hann á enn eftir að giska/gefa einkunn fyrir á að vera í ÖÐRUM LIT en lög sem hann er búinn með — áberandi merking sem segir „þú átt eftir að gera þetta hér", og breytist í venjulegan/„lokið" lit um leið og hann klárar það.

### Staða — útfært
- `roundMode: 'short' | 'long'` valið á Game Setup (`chooseRoundMode`), syncað. Sjálfgefið `'short'`, helst milli umferða.
- `advanceGroup()` er EINI ritarinn að hópframvindu — kallað bara af host-tækinu (driver-effect + „Skip song" takki). Fer í næsta lag eða, komið fram hjá síðasta lagi, setur `roundPlaythroughDone: true`.
- **Short**: host advanc-ar þegar `onCap` (valda tímalengdin, `shortModeCapSeconds`) EÐA `onEnded` — ekki lengur tengt við hvort giskað/einkunn gefin er. Lag án video → wall-clock jafn lengi og `shortModeCapSeconds`.
- **Long**: host advanc-ar bara við `onEnded` eða „Skip song".
- `NowPlayingPlayer` (host) fylgist með `getCurrentTime()` (1s poll) og `PlayerState.ENDED` og kallar `onCap`/`onEnded` (hvert latch-að einu sinni per video). Pollið er ræst frá `onReady`/lagaskipta-effectinu — EN líka frá sér effect á `[capSeconds]`, því annars situr eftirmaður hosts (sjá Host-arftaki) sem var „follower" þegar núverandi lag byrjaði (pollið skilaði sér snemma af því `capSeconds` var þá `null`) fastur án pollunar á því sama lagi þar til næsta lag — short-reglan hætti að virka og lagið kláraðist alveg í staðinn. `startPoll` er alltaf óhætt að kalla aftur (byrjar á `clearPoll()`).
- Wrap-up (`roundPlaythroughDone`): spilari stoppaður, „All songs played — finish your answers below.", klára ólokið lög, „Confirm final answers" → host „See Results".
- Persónuleg sýn (`viewIndex`) fylgir hópnum bara ef spilari er búinn með lagið sem hann er á — annars situr hún kyrr.
- Vafur milli laga: „← Previous" / „Next →" stepper, stór (`py-3.5`, `flex-1`), beint undir lagaspjaldinu (fyrir ofan „Whose song is it?"/rating/submit) svo hann sé áberandi þegar fólk er að fara fram og til baka til að klára/breyta svörum. Í spilun nær hann aftur að lagi í gangi; í wrap-up yfir öll lög. Hvorugur takkinn hreyfir hópinn. „Reviewing an earlier song — jump back…" banner þegar spilari er ekki á laginu í gangi.
- Eftir Submit/Update Answer: skjárinn hoppar EKKI lengur sjálfkrafa til baka í lagið sem er í gangi (var `setViewIndex(currentSongIndex)` í `handleSubmit`, tekið út) — spilari er kyrr á laginu sem hann var að klára, svo hann geti farið yfir/leiðrétt fleiri eldri lög í röð án þess að þurfa að flakka til baka eftir hverja breytingu. Takkinn sjálfur sýnir „✓ Saved" (grænn, stutt scale-pop) í `SAVED_FLASH_MS` (1.4s) áður en hann fer aftur í „Update Answer"/„Submit".
- Þegar spilari á eftir að giska/gefa einkunn fyrir lagið sem hann skoðar verður `SongCard` bleikt (`needsAnswer` → `border-pink`/`bg-pink/15`/`text-pink`) — „umhverfið" gefur til kynna að hann sé ekki búinn.
- Þekkt takmörkun: ef host bakgrunnar appið mið-lag stoppa timer-ar; host-failover er sérstakt seinna verk.

### Staða — útfært (þriðji hamur: Short = sjálfvirk framvinda þegar allir eru búnir að svara)
Eftir ábendingu frá notanda: Short/Long hamirnir tveir eru núna orðnir ÞRÍR, endurskírðir til að forðast árekstur við eldra gildi sem gæti verið geymt á virku herbergi (`RoundMode` er núna `'auto' | 'timer' | 'full'`, ekki lengur `'short' | 'long'`):
- **„Short"** (`'auto'`, NÝR hamur) — hópurinn heldur áfram í næsta lag um leið og ALLIR sem eiga að giska/gefa einkunn fyrir núverandi lag eru búnir — enginn tímamælir, enginn bíður eftir að lagið klárist. Náttúrulegur endir lagsins (`onEnded`) og handvirkt „Skip song" hjá host virka áfram sem varnet (t.d. ef einhver svarar aldrei), nákvæmlega eins og í hinum hömunum.
- **„Timer"** (`'timer'`) — sami hamur og áður hét „Short": fastur tímamælir (1/90/2 mín), engin breyting á hegðun.
- **„Full Song"** (`'full'`) — sami hamur og áður hét „Long": allt lagið spilast, engin breyting á hegðun.
- **Nöfnin á geymdu gildunum breytt** (ekki bara UI-merkimiðar) af ásettu ráði: að endurnýta strenginn `'short'` fyrir nýja sjálfvirka-framvindu-haminn hefði þýtt að herbergi sem var þegar statt í miðri umferð með `roundMode: 'short'` (gamla merking: fastur tímamælir) myndi við deployment skyndilega fá NÝJU merkinguna án þess að neinn hafi valið hana. Ný `normalizeRoundMode()` í `gameStore.ts` þýðir gömul/óþekkt gildi yfir á nýja týpu-kerfið afturvirkt-öruggt: gamalt `'long'` → `'full'` (sama hegðun), gamalt `'short'` (eða hvað sem er annað/vantar) → `'timer'` (varðveitir gömlu sjálfgefnu hegðunina, ekki nýja sjálfvirka haminn).
- `chooseShortModeCap`/`shortModeCapSeconds`/`SHORT_MODE_CAP_OPTIONS` halda sínum gömlu nöfnum þrátt fyrir endurnefninguna (lýsa enn tímamælinum sem „Timer"-hamurinn notar) — vísvitandi, til að halda breytingunni minni og áhættuminni.
- Nýtt host-only `useEffect` í `05-GuessAndRate.tsx` keyrir `answeredComplete(currentSong)` (fallið er þegar til, notað annars staðar) í hvert sinn sem `guesses` breytist, og kallar `doAdvance()` um leið og allir tilskyldir hafa svarað — sama „advancedForRef" vörn og allir hinir hamirnir nota, svo tvöföld framvinda er útilokuð.
- **Auka lagfæring beðið um í leiðinni**: „X/Y have answered this song" línan var földuð fyrir EIGANDA lagsins sjálfs (`!isOwnSong` skilyrði) — sem þýddi að sá sem á lagið (sá sem hefur mestan áhuga á að vita hversu margir eru búnir að dæma það) sá aldrei töluna, ekki einu sinni host á sínu eigin lagi. Skilyrðið er tekið út (á báðum stöðum sem línan birtist — í sjálfri umferðinni og í eftir-á-breyta-skjánum úr yfirlitinu), talan sjálf þurfti enga breytingu (reiknast nú þegar rétt óháð því hver skoðar).
- Staðfest með lifandi Playwright-prófun (3 spilarar, alvöru `devSubmitGuessAs`-köll ekki bara UI-smellir þar sem það hentaði): Game Setup sýnir Short/Timer/Full Song, tímamælis-undirvalið sést bara undir Timer; í Short-ham framvindar hópurinn EKKI eftir bara eitt af tveimur tilskyldum svörum en gerir það samstundis um leið og bæði eru komin; eigandi lags sér núna „X/Y have answered" á eigin lagi; gömul `'long'`/`'short'` gildi skrifuð beint í gagnagrunninn þýðast rétt yfir í `'full'`/`'timer'`.

## Overview-yfirlitskort í lok umferðar (viðbót við CLAUDE.md — hluti af lagaspilun í appinu)

Þegar síðasta lagið í umferðinni klárast (eða skipt er yfir í það, sbr. long/short-hamana) er ÖLLUM sjálfkrafa flett yfir á nýtt „overview"-yfirlitskort — engin bið eftir aðgerð frá neinum.

### Uppbygging kortsins

**Efri tafla (persónuleg, ólík fyrir hvern notanda):** ein lína á hvert lag sem spilað var þá umferð — `Lag — Giskið mitt — Einkunn mín`. Sýnir eigin svör hvers og eins, ekki annarra.
- Hver lína er SMELLANLEG: smellt er á línu til að fara beint aftur í það lag og breyta gisk/einkunn.
- Ef notandi á eftir að svara einhverju (gleymdi, var upptekinn þegar lagið spilaði) er sú lína merkt í ÖÐRUM LIT — smellt er á hana til að fara beint í lagið og ljúka skráningunni.

**Neðri tafla (sameiginleg, sýnileg öllum eins):** `Player | Confirmed` — sýnir hvort hver spilari í leiknum hafi merkt sín svör „confirmed". Fylgir statusinn í rauntíma (t.d. „2/2 have answered this song" texti ofar á skjánum).

**„Confirmed — waiting for others" hnappur:** hver notandi ýtir sjálfur á þennan hnapp þegar hann er sáttur við sín svör (allar línur í efri töflunni búnar/staðfestar). Hnappurinn verður óvirkur/grár eftir að ýtt er á hann og sýnir bara stöðu („waiting for others").

**„See Results →" hnappur:** sýnilegur fyrir LEIKSTJÓRA einan, virkjast/verður áberandi þegar neðri taflan sýnir að (næstum) allir séu „confirmed". Leikstjóri ýtir sjálfur á hann þegar hann metur stundina rétta — ENGIN sjálfvirk tímamörk. Sama mynstur og „Byrja leik" í lobby-inu: leikstjóri stýrir taktinum, ekki klukka.

### Af hverju þetta skiptir máli
Þetta kort er jafnframt svarið við því hvernig spilarar komast til baka og klára/breyta giski og einkunn fyrir fyrri lög umferðarinnar — kortið ER sú leið, ekki sér listi einhvers staðar annars staðar. Það er líka óhætt af sömu ástæðu og áður: eigendur laga eru ekki afhjúpaðir fyrr en á Results-skjánum, svo engin ósanngirni fylgir því að einhver klári/breyti svörum sínum síðar en aðrir.

### Staða — útfært
- `05-GuessAndRate.tsx`: `wrapUpEditing` (local, sjálfgefið `false`) skiptir wrap-up-skjánum milli tveggja stiga — núllstillt í `false` í hvert sinn sem `roundPlaythroughDone` verður `true`, svo ALLIR lenda á yfirlitskortinu sjálfkrafa, aldrei beint inn í eitt lag.
- **Yfirlit** (`!wrapUpEditing`): „All songs played!" + smá staða-lína (talning ólokinna laga eða „Check your answers below"). Efri taflan er `songs.map(...)` — Song / Your guess / Rating; `Your song` fyrir eigið lag, annars giskaði spilarinn eða „Tap to answer"; röð með ólokið svar er bleik (`bg-pink/10`, `text-pink`, sami litur og `SongCard`s `needsAnswer`). Sérhver röð er `<tr onClick>` sem kallar `openSongInOverview(i)` → `setViewIndex(i); setWrapUpEditing(true)`. Neðri taflan (Player/Confirmed) og „Confirm final answers" óbreytt frá fyrra korti.
- **Að breyta einu lagi** (`wrapUpEditing`): „← Back to overview" banni (sami stíll og gamla „Reviewing an earlier song" bannerinn), svo `SongCard` + Prev/Next + `AnswerForm` fyrir bara það lag sem valið var. Hér — ólíkt mið-umferð — HOPPAR skjárinn sjálfkrafa til baka í yfirlitið eftir Submit/Update Answer: „✓ Saved" fær að sjást í `RETURN_TO_OVERVIEW_DELAY_MS` (1s), svo `setWrapUpEditing(false)`. Tímarinn er geymdur í `returnToOverviewRef` og hreinsaður (`clearReturnToOverview`) ef spilari smellir sjálfur á Prev/Next/aðra röð/„Back to overview" áður en hann rennur út, svo hann geti aldrei rykkt manni óvænt til baka úr lagi sem viðkomandi er þegar farinn að skoða.
- „See Results →": birtist ekki fyrr en `allConfirmed` (BÓKSTAFLEGA allir spilarar staðfestir) — reynt var að sleppa þessari lás alveg (host má sjálfur ákveða hvenær), en það leyfði host að fara í úrslit áður en allir voru búnir að staðfesta gisk/einkunnir sínar, sem er ekki ætlunin. Lásinn er því aftur inni, óbreyttur frá upprunalega korti fyrir yfirlitið. Ekkert sjálfvirkt tímamark eftir sem áður — host ýtir sjálfur á hnappinn þegar hann birtist. Aðrir sjá hnappinn óvirkan með „Waiting for {host} to see results" (bara eftir að hann birtist, þ.e. eftir að allir eru staðfestir).

## „Triple Down" — endurúthlutun á einkunn með sjálfvirkri keðjulækkun (viðbót við CLAUDE.md — hluti af einkunnagjöf)

### Samhengi
Einkunnagjöfin er STÖK úthlutun, ekki frjáls endurtekin einkunn: hver giskandi úthlutar hverju lagi (nema sínu eigin) einu gildi úr skalanum 0 til N−2, og sama gildi má ekki nota tvisvar (sjá „Einkunnaskalinn — uppfært, dynamískt" í spec-skjalinu). Í grunnútfærslunni þýðir þetta að þegar notandi er kominn áleiðis í að gefa einkunnir (t.d. búinn að úthluta 1, 3, 4, 5, 6, 7, 8 á sjö lög, og á þá eftir 0, 2, 9 og 10 fyrir þau lög sem eftir eru) er hann bundinn við að velja næsta gildi ÚR ÞEIM sem enn eru laus.

„Triple Down" er flýtileið sem leyfir notanda að velja gildi sem ÞEGAR ER í notkun hjá öðru lagi — appið sér þá sjálfkrafa um að endurraða gildunum fyrir neðan svo skalinn haldist gildur (engin tvítekning).

### Dæmi
Notandi er búinn að úthluta: 1, 3, 4, 5, 6, 7, 8 (lög A–G). Ónotuð gildi: 0, 2, 9, 10. Hann vill núna gefa nýju lagi (t.d. því sem hann telur nýjasta lagið) einkunnina **7** — sama gildi og lag F er nú þegar með.

Útkoman:
- Nýja lagið fær **7**.
- Lag F (var 7) → **6**
- Lag E (var 6) → **5**
- Lag D (var 5) → **4**
- Lag C (var 4) → **3**
- Lag B (var 3) → **2** (fyllir upp í eyðuna sem var þar)
- Lag A (var 1) → **helst óbreytt í 1** — keðjan brotnar á milli 3 og 1 af því 2 var autt (eyða) áður en B færðist þangað.

### Almenna reglan (algorithm)
Þegar notandi velur gildi **V** sem er þegar í notkun:
1. Finndu samfellda runu af NÚVERANDI úthlutuðum gildum sem byrjar á V og heldur áfram niður á við ÁN eyðu (þ.e. V, V−1, V−2, … svo lengi sem hvert þeirra er þegar í notkun).
2. Láttu þessa runu „falla" um eitt þrep hvor — hver haldari lækkar um 1 (V → V−1, V−1 → V−2, o.s.frv.), þar til neðsta gildið í runinni fellur inn í fyrstu eyðuna sem er fyrir neðan hana (autt gildi sem enginn hélt á).
3. Þar STOPPAR keðjan sjálfkrafa — allt fyrir neðan þá eyðu er ósnert, af því eyðan „gleypir" hreyfinguna og engin frekari árekstur verður.
4. Nýja lagið fær sjálft gildið V.

Þetta er í raun „insert-and-cascade": sett er tvítekið gildi efst í rununa, og allt sem á undan var samfellt undir því ýtist niður um eitt þrep þar til fyrsta lausa sætið tekur við höggið.

### Brúnatilvik sem þarf að ákveða
Hvað gerist ef runan sem er samfelld niður frá V nær alla leið niður í 0 — þ.e. EKKERT autt gildi er fyrir neðan V til að „gleypa" keðjuna? Þá er ekkert pláss til að láta keðjuna stoppa (0 getur ekki lækkað í −1). Möguleikar:
- Banna þessa tilteknu endurúthlutun í UI (t.d. gráa út þann valmöguleika) þegar engin eyða er fyrir neðan.
- Eða keðjan gæti í staðinn leitað UPP á við eftir eyðu fyrir ofan og ýtt gildunum þar í staðinn — flóknara og ekki hluti af upprunalegu hugmyndinni.

Einfaldasta og öruggasta útfærslan er líklega sú fyrri: „Triple Down" er einfaldlega ekki í boði fyrir gildi sem hafa enga eyðu fyrir neðan sig í augnablikinu.

### Staða — útfært
- `src/logic/ratingCascade.ts`: hrein `computeCascade(valueToSongId, value)` — gengur niður frá `value` á meðan gildið er þegar í notkun, skilar lista af `{songId, newValue}` (hvert `newValue = gamla gildið - 1`), eða `null` ef keðjan myndi fara niður fyrir 0 (engin eyða). `hasCascadeRoom(...)` er sama fall, bara boolean fyrir UI-notkun.
- `gameStore.ts` — `submitRating(songId, value)`: finnur flokk lagsins, byggir `valueToSongId` (gildi → lagId) úr `ratings` viðkomandi giskanda fyrir HIN lögin í sama flokki (ekki lagið sem er verið að gefa einkunn núna), keyrir `computeCascade`, og skrifar ALLAR breytingarnar (keðjuna + nýja gildið) í EINA `update()`-köll — annaðhvort allt eða ekkert (ef `computeCascade` skilar `null` er ekkert skrifað, ver gegn tvítekningu ef eitthvað kallar þetta án þess að UI hafi þegar útilokað gildið).
- `05-GuessAndRate.tsx` / `AnswerForm`: `takenRatings: Map<number, boolean>` (gildi → má cascade-a) í stað gamla `unavailableRatings: Set<number>`. Takkarnir: frjálst gildi = venjulegur stíll; tekið en cascade-anlegt = `border-dashed border-cyan bg-cyan/10 text-cyan` — SÝNILEGA merkt en samt smellanlegt; tekið án pláss = `disabled` + gamli grái stíllinn. Smá skýringartexti fyrir ofan töfluna („Dashed, cyan numbers are already used...") birtist bara þegar a.m.k. eitt gildi er tekið.
- Prófað: 4 spilarar, gaf gildi 0, síðan 5, síðan reyndi 5 aftur á þriðja laginu — takkinn „5" var sýndur strikóttur/cyan og SMELLANLEGUR (ekki disabled), og eftir Submit hafði annað lagið (sem átti 5) sjálfkrafa lækkað í 4 meðan þriðja lagið fékk 5.

## Villuvöktun — Sentry (viðbót við CLAUDE.md)

### Af hverju
Kom skýrt í ljós í alvöru spilun/playtesti: nokkrir alvöru production-bögglar (t.d. 3x-tvítekin stigagjöf við samtíma „Go to Lobby" smelli) uppgötvuðust bara af því notandinn sjálfur tók eftir skrýtnum tölum og sagði frá — ekkert kerfi hefði annars vitað af því. Villuvöktun grípur svona hluti sjálfkrafa, óháð því hvort einhver labbi á það og nenni að tilkynna.

### Útfærsla
- `@sentry/react` bætt við sem dependency.
- `src/sentry.ts`: `initSentry()` — no-op ef `VITE_SENTRY_DSN` er ekki sett (sama mynstur og `API_KEY`-vörnin í `youtube.ts`), annars `Sentry.init(...)`. Vísvitandi bara villu-vöktun — `tracesSampleRate: 0`, ENGIN Session Replay — appið er nú þegar brennt einu sinni í kvöld af ókeypis-kvóta sem kláraðist (YouTube-leit), svo þetta byrjar íhaldssamt í staðinn fyrir að taka sjálfkrafa þátt í Sentry's eigin kvóta-takmörkuðu eiginleikum.
- `src/components/ErrorFallback.tsx` + `SentryErrorBoundary` (`Sentry.ErrorBoundary`) vefur `<App />` í `main.tsx` — ef eitthvað hrynur í rendering sér notandinn núna „Something went wrong... Reload" í staðinn fyrir tóman hvítan skjá (sem er versta mögulega bilunin mitt í samkvæmisleik).
- `VITE_SENTRY_DSN` bætt við `.env.example` og `.github/workflows/deploy.yml` (sama mynstur og hinir `VITE_*` lyklarnir).

### Staða — útfært og staðfest virkt
`VITE_SENTRY_DSN` GitHub Secret komið inn (Sentry-verkefni „Music Mind Reader" stofnað, org tengt við GitHub repo-ið fyrir stack-trace-samhengi). Staðfest með beinni prófun á lifandi síðunni (tímabundinn `window.__forceCrash` krókur, fjarlægður strax aftur): villa send á lifandi DSN-slóð, Sentry svaraði 200, tölvupóstur barst með fullum stack trace, `environment: production` rétt merkt. Villuvöktunin er raunverulega í gangi, ekki bara uppsett.

Þekkt smáatriði: stack trace sýnir minified fallanöfn (t.d. `Zh`, `pT`) af því engin „source maps" eru uppi hlaðin — lagfæranlegt seinna meir (valfrjálst „Upload Source Maps" skref í Sentry-uppsetningunni) ef það verður til ama, ekki forgangsmál.

## Notkunargögn — GoatCounter funnel-atburðir (viðbót við CLAUDE.md)

### Vandamál sem leyst er
GoatCounter (`index.html` script-taggið, þegar til frá áður) telur bara hráar síðuhleðslur — af því appið er einnar-síðu app sem skiptir um skjái án endurhleðslu, sér það EKKI muninn á einhverjum sem opnar hlekkinn og fer strax út, og hópi sem spilar heilan leik til enda. Spurningin „eru gestir í alvöru að spila leikinn" var ósvarandi með gömlu uppsetningunni.

### Staða — útfært
- `src/analytics.ts`: `trackEvent(name)` — kallar `window.goatcounter.count({ path: name, event: true })` ef scriptið er til staðar (no-op annars, t.d. ef auglýsingablokkari lokar á það — greiningar mega aldrei sjálfar brjóta leikinn).
- Fjórir lykil-atburðir bætt við `gameStore.ts`, hver á sínum eina rétta stað (kallað af einu tæki per raunverulegan atburð, ekki endurtekið á hverju tengdu tæki):
  - `game_created` — `createGame()` tekst
  - `game_joined` — `joinGame()` skilar `'ok'` (bæði glænýr spilari og endurtenging)
  - `round_started` — host ýtir „Start Submitting Songs" (`startSubmitting()`)
  - `round_completed` — host ýtir „See Results" (`finishRound()`)
- Sama GoatCounter-þjónusta og var þegar til — engin ný utanaðkomandi þjónusta, ekkert nýtt kvóta-vandamál til að vakta.
- Skoðað í GoatCounter-mælaborðinu undir „Events" — gefur „funnel": hlutfall gesta sem stofna leik → fá einhvern til að joina → byrja umferð → klára umferð.

## Fyrirfram valinn umferðafjöldi + „Final Scoretable" (viðbót við CLAUDE.md)

### Hugmyndin
Host velur fyrirfram, í fyrstu Game Setup (samhliða umferðarlengd og flokki), hversu margar umferðir hópurinn ætlar að spila (1–4). Appið heldur svo utan um „umferð X af Y" sjálfkrafa — enginn spurður aftur. Þegar síðasta valda umferðin er búin, í stað þess að fara beint í „Go to Lobby"/„Leave Game" eins og allar hinar umferðirnar, birtist á Results-skjánum einn hnappur: **„Final Scoretable →"**. Hann opnar spjaldastokk (paginated, ENGIN hreyfimynd — bara spjöldin) með 6 verðlaunaspjöldum: fimm núverandi lokatitlarnir (Music Mind Reader, Best Taste, Master of Disguise, Most Predictable, Musical Criminal), en núna reiknaðir SAMANLAGT yfir allar spiluðu umferðirnar (ekki bara þá síðustu), auk eins nýs spjalds sem krýnir þann sem endar með HÆST heildarstig („Game Winner"). Fyrst eftir að hafa flett í gegnum spjöldin fer spilarinn í Lobby og sér lokauppsafnaða stigatöfluna. „Leave Game" er alveg tekið út af Results-skjánum fyrir síðustu umferðina — það býr núna bara til í Lobby-inu, og bara EFTIR að leikurinn er í raun búinn (spilaðar umferðir ≥ fyrirfram valinn fjöldi).

### Staða — útfært
- **Gagnalíkan**: `totalRounds` (1–4, sjálfgefið 1) valið einu sinni í fyrstu Game Setup (`chooseTotalRounds` í `gameStore.ts`), helst milli umferða eins og `roundMode`. Fjórir nýir uppsafnaðir teljarar á hverjum leikmanni (`Player` í `types.ts`): `cumulativeCorrectGuesses`, `cumulativeRatingSum`, `cumulativeOwnedSongCount`, `cumulativeGuessedByOthersCount` — færðir inn á sama stað og `totalScore` (`applyRoundScoresIfNeeded`), aldrei núllstilltir milli umferða.
- **`scoring.ts`**: innri per-leikmanns útreikningur `computeTitles` er núna þrjú endurnýtanleg, útflutt föll (`countCorrectGuesses`, `ownSongRatingStats`, `countGuessedByOthers`) — sama rökfræði og áður, bara nafngreind svo bæði stök-umferð og uppsöfnun deili sama upprunakóða. Nýtt `computeCumulativeTitles(players)` — nákvæmlega sama „allir sem deila jaðargildi fá titilinn" rökfræði og `computeTitles`, en les uppsöfnuðu teljarana í staðinn fyrir að endurreikna úr hráum umferðargögnum. Nýtt `computeOverallWinners(players)` fyrir „Game Winner" spjaldið (hæsta `totalScore`, jafntefli innifalið).
- **Mikilvæg tímasetningarlagfæring, fannst í prófun sama kvöld:** verðlaunaspjöldin lesa `players`-fylkið eins og það er ÞEGAR ýtt er á „Final Scoretable →" — en `totalScore`/uppsöfnuðu teljararnir fyrir SÍÐUSTU umferðina færast venjulega ekki inn fyrr en `returnToLobby()` er kallað (sem gerist ekki fyrr en EFTIR að spjöldin hafa þegar verið skoðuð!). Ný `applyFinalRoundScores()` aðgerð (sama innri idempotent fall og `returnToLobby` notar) er því kölluð BEINT úr „Final Scoretable →" hnappnum, á undan því að spjöldin birtast — staðfest með beinni margra-umferða prófun að tölurnar eru réttar (handreiknað og borið saman við skjáinn, allt passaði).
- **Ný component**: `src/components/AwardCard.tsx` (eitt spjald — sérsniðin innfelld SVG-tákn í brand-litunum sem eru þegar til, `AWARD` yfirskrift, titill, nafn/nöfn sigurvegara, undirtexti) og `src/components/FinalScoretableCards.tsx` (heldur utan um hvaða spjald er sýnt, Prev/Next + punktar, „Continue to Scoreboard" sem kallar á núverandi `returnToLobby()` — snertir aldrei sjálft leikjastate).
- **`06-Results.tsx`**: `isLastRound = roundsCompleted + 1 >= totalRounds`. Ný staðbundin `showingFinalCards` staða (sama mynstur og `wrapUpEditing` í `05-GuessAndRate.tsx` — hrein UI-staða, engin ný samstillt fasi/flögg þarf). Titill sem enginn á rétt á er einfaldlega sleppt úr spjaldastokknum.
- **`02-Lobby.tsx`**: nýr „Leave Game" hnappur, sýnilegur bara þegar `roundsCompleted >= totalRounds`.
- **`02b-GameSetup.tsx`**: nýr „Number of rounds" pillu-veljari (1–4), bara gagnvirkur fyrir host ÁÐUR en fyrsta umferð er spiluð (`roundsCompleted === 0`) — annars bara texti („Playing X rounds").
- **„New Game" í Lobby**: þegar leikurinn er búinn (`roundsCompleted >= totalRounds`) kemur „New Game" hnappur (host) í staðinn fyrir „Set up round" — `startNewGame()` núllstillir `totalScore` og öll fjögur uppsöfnuðu teljarana á öllum leikmönnum, og `roundsCompleted` í 0 (sama herbergi/kóði/spilarar haldast). Af því `roundsCompleted` fer í 0, verða „Round length" og „Number of rounds" reitirnir sjálfkrafa gagnvirkir aftur á Game Setup — engin sérstök viðbótarrökfræði þarf fyrir það.
- **Uppfært eftir ábendingu notanda**: „New Game" hnappurinn var virkur óháð spilarafjölda (ólíkt „Set up round" sem er `disabled` þar til `MIN_PLAYERS_TO_START` næst) — sama `disabled={players.length < MIN_PLAYERS_TO_START}` skilyrði bætt við hann í `02-Lobby.tsx`. Að auki fer `startNewGame()` núna beint í `phase: 'setup'` (var `'lobby'`) — host sleppir því að þurfa að ýta á „Set up round" strax á eftir, enda er hann augljóslega á leið þangað hvort eð er þegar hann ýtir á „New Game".

## Kick spilara (viðbót við CLAUDE.md)

### Vandamálið
Kom upp í alvöru spilun: tveir spilarar fóru úr leiknum í miðjum klíðum (líklega með því að loka bara flipanum/appinu, ekki með Home-takkanum) — appið hefur ekkert „presence"-kerfi til að taka eftir svoleiðis (sjá „Host-arftaki" kaflann), svo hópurinn sat fastur og beið eftir giski/einkunn/staðfestingu sem aldrei kom, og engin leið var til að laga það handvirkt.

Sér-tilvik af sama meiði: einhver getur ýtt á „til baka" í vafranum og lent aftur á join-forminu meðan hann er ennþá í herberginu (nafnasamsvörun grípur þetta ekki í allra fyrsta lobby-inu, sjá „Reconnect með sama nafni"), og ef hann nær að skrá sig inn aftur með ÖÐRU nafni áður en `usePhaseNavigation` nær að ýta honum til baka í rétta phase, endar hann með TVÆR raðir í sama leik.

### Staða — útfært
- **`kickPlayer(playerId)`** (host-only, `gameStore.ts`) — aðgengilegt hvenær sem er í leiknum, ekki bara í Lobby. ALLTAF full fjarlæging úr `players` (öfugt við `leaveGame`s hljóðláta mið-leiks-leið sem heldur röðinni eftir) — af ásettu ráði: sum skilyrði annars staðar (t.d. „hafa allir skilað lagi?" í `03-SubmitSong.tsx`) eru reiknuð beint út frá `players.length`, svo bara að merkja einhvern „tilbúinn" (`lobbyReady`/`finalConfirmations`) leysir EKKI þá stöðu — bara að fækka í listanum gerir það. Staðfest með beinni prófun: „Start Guessing" fór úr óvirkum í virkan um leið og kickað var á þann sem vantaði lag.
- **„Players" flipi í hamborgara-valmyndinni** (`MenuOverlay.tsx`), listar alla spilara — aðgengilegt frá ÖLLUM skjám samtímis, ekki bara Lobby, af því valmyndin er alltaf til staðar.
- **`useKickedWatcher`** (`App.tsx`) — nýr watcher: ef þetta tæki á enn `localPlayerId` en finnur sjálft sig ekki lengur í `players`-fylkinu (kickað, eða fjarlægt á annan hátt), keyrir `handleRemovedFromRoom()` (sama staðbundna núllstilling og `leaveGame` gerir, en SKRIFAR EKKERT til baka í herbergi sem tækið á ekki lengur heima í) og siglir heim á forsíðuna sjálfkrafa.
- Ekki reynt að þétta „til baka í vafra" glugga bilsins sjálfan (hætta á brothættri lagfæringu fyrir lítinn ávinning) — „kick" er staðgengillinn: hvað sem gerist, getur host núna hreinsað upp svona tilvik strax.

### Staða — útfært (uppfært: sýnilegt öllum, ekki bara host)
„Players" flipinn er núna sýnilegur ÖLLUM spilurum í herberginu (var áður host-læstur bæði á flipanum sjálfum og innihaldinu) — undirbúningur fyrir „bæta við vin" hnapp á hverja röð þegar vina-fídusinn kemur (sjá „Notendaaðgangur..." kaflann). „Kick" hnappurinn sjálfur er samt ENN bara sýnilegur host — ekki bara að `kickPlayer` hafni öðrum kalli (það gerði hann þegar áður), heldur er sjálfur hnappurinn faldur fyrir alla nema host, svo aðrir sjái ekki takka sem lítur út fyrir að virka en gerir í raun ekkert.

### Staða — útfært (símaútgáfan af valmyndinni — drill-down í stað þess að skruna niður)
Á síma stóðu valmöguleikarnir (Account/How to Play/Players/o.s.frv.) og innihaldið hvort á sínum stað í `flex-col`, svo að velja eitthvað bætti bara efni FYRIR NEÐAN takkana — þurfti að skruna niður til að sjá það. Lagað (`MenuOverlay.tsx`): nýtt `mobilePanelOpen` state — á síma sýnir valmyndin annað hvort takkalistann EÐA valda innihaldið, aldrei bæði (CSS-stýrt með `hidden`/`sm:flex`/`sm:block`, ekkert breytt á breiðari skjám þar sem bæði eru alltaf sýnileg samtímis eins og áður). Að velja Account/How to Play/Players opnar innihaldið beint og sýnir nýjan „← Back" hnapp (bara sýnilegur á síma, `sm:hidden`) sem fer til baka í listann. Sömu leið notuð fyrir utanaðkomandi opnun (CreateJoin's „Sign in"/„CREATE ACCOUNT" í gegnum `uiStore`) svo hún opni beint á innihaldið, ekki bara listann. Privacy Policy/Terms of Service tekin út úr Contact-blokkinni í valmyndinni (voru tvítekin) — lifa núna bara sem fótfesta á forsíðunni.
Staðfest með lifandi Playwright-prófun (4/4 grænt).

### Staða — útfært (drill-down, annað þrep: Account → Friends/My Lists/Stats á síma)
Sama hugmynd endurtekin einu þrepi dýpra: innan Account, að velja Friends/My Lists/Stats á síma skiptir núna alveg yfir í það efni (felur prófíl-hausinn og flipa-röðina) með sínum EIGIN „← Back" sem fer til baka í flipa-listann, ekki alla leið í aðal-valmyndina. Vandamál sem kom upp og var lagað: `mobileSubTabOpen` var upphaflega local state í `AccountPanel.tsx` sjálfu, sem þýddi TVEIR „← Back" hnappar sáust í einu (ytri úr `MenuOverlay` + innri úr `AccountPanel`) þegar farið var inn í t.d. Friends, því ytri hnappurinn vissi ekkert um innra ástandið. Lagað með því að FÆRA `accountSubTabOpen`-state-ið upp í `MenuOverlay` sjálft og gefa það niður sem prop (`subTabOpen`/`onSubTabOpenChange`) — núna felur `MenuOverlay` sinn eigin „← Back" þegar `panel === 'account' && accountSubTabOpen`, svo bara EINN „← Back" sést hverju sinni, og hann fer nákvæmlega eitt þrep til baka. Á breiðari skjám (`sm:` og upp) er þetta allt ósýnilegt — hausinn, flipa-röðin og valda efnið eru öll sýnileg samtímis eins og áður, ekkert drill-down þar.
Staðfest með lifandi Playwright-prófun (7/7 grænt): rétt fjöldi „← Back" hnappa á hverju þrepi, farið rétt til baka eitt þrep í einu, desktop alveg óbreytt.

### Staða — útfært (Account á vafra/borðtölvu: lóðréttur undir-listi + innihald við hliðina, í stað láréttra flipa fyrir ofan)
Notandi benti á fyrra útlitið (láréttir My Lists/Friends/Stats flipar fyrir ofan innihaldið) og bað um að hafa það frekar eins og óvænt („bilað") útlit sem kom upp í fyrri skjáskotum — reyndist ekki galli heldur betri hönnun að mati notanda. `AccountPanel.tsx`s `ReadyView` er núna `sm:flex` gámur: vinstri dálkur (`sm:w-36`) með Account-haus + nafn/númer/tölvupóst + LÓÐRÉTTAN My Lists/Friends/Stats lista (`sm:flex-col`) + Sign out neðst (fært niður fyrir flipana, var áður fyrir ofan þá); hægri dálkur (`sm:flex-1`) sýnir valda innihaldið við hliðina, ekki fyrir neðan. Bara `sm:` og upp — síminn er ALGJÖRLEGA óbreyttur (láréttir flipar, drill-down eins og áður), staðfest með skjáskotum eftir breytinguna.

-------------------------
Ideas going forward:
* Létt, valfrjáls notandaauðkenning (t.d. tengt tæki eða Google-reikningi) — grunnur fyrir tölfræði og „crew"-vinahópa
* Persónuleg tölfræði milli kvölda (flest rétt gisk, hæsta meðaleinkunn, career-titlar, lengsta rétt-gisk-runa)
* Big-screen/TV-hamur fyrir leikstjóra — Now Playing + stigatafla á stærri skjá meðan símar eru controllers
* Deilanleg niðurstöðu-mynd eftir leik (Wordle-stíll) til að deila á samfélagsmiðlum
* i18n / enskt tungumálaval inni í appinu sjálfu (ekki bara markaðsefni)
* Notkunargögn + villuvöktun (t.d. Sentry) áður en notendahópurinn stækkar
---------------------------

## Textaspjall fyrir fjarspilun (viðbót við CLAUDE.md)

### Af hverju
Ef allir spilarar eru í sama herbergi tala þeir bara saman upphátt — spjall-eiginleiki í appinu væri þar bara truflandi klúður á skjánum. En ef einhver er ekki á staðnum (fjarspilun) þarf hann leið til að vera hluti af stemningunni. Þess vegna er spjallið EKKI alltaf til staðar, heldur skilyrt.

### Virkjun
Í Game Setup er valkostur „fjarspilun" sem leikstjóri (eða hver sem er) merkir við ef einhver í hópnum er ekki á staðnum. Sé hann virkjaður birtist fljótandi spjall-tákn neðst á skjánum fyrir alla í leiknum. Sé hann EKKI virkjaður er ekkert spjall-tákn til staðar.

### Hegðun táknsins
- Táknið opnar og lokar spjallinu — sami takki er notaður fyrir bæði (toggle), ekkert sér-lokunartákn.
- Þegar ný, ólesin skilaboð berast verður táknið RAUTT.
- Um leið og notandi OPNAR spjallið hreinsast rauða merkið hjá honum (staðfestir að hann hafi séð skilaboðin).

### Umfang og geymsla
- Hreint TEXTASPJALL — ekki raddspjall/myndspjall. Byggt á sama Firebase Realtime Database-mynstri og annað í leiknum (players/submissions/guesses), t.d. `games/{roomCode}/chat/{messageId}` með sendanda, texta og tímastimpli.
- Spjallið er bundið við lobby-ið sjálft (sama `roomCode`-tré), ekki einstaka umferð eða lag. Spjallsagan lifir þar til allir eru farnir úr lobbyinu — hverfur ekki á milli umferða eða þegar skipt er um skjái innan sama leiks.

### Staðsetning/UX
Spjallið opnast sem létt yfirlag (ekki fullur skjár sem tekur yfir), svo það trufli hvorki Now Playing né giskun/einkunnagjöf — í takt við regluna um að tónlistin/framvindan má aldrei stoppa.

### Staða — útfært
- Gagnalíkan (`gameStore.ts`/`types.ts`): `remotePlayEnabled: boolean` og `chatMessages`/`chatLastRead` á `games/{roomCode}` — `chat/{messageId}` (senderId/senderName/text/timestamp) og `chatLastRead/{playerId}` (tímastimpill síðasta lesturs hvers spilara). `sendChatMessage(text)` sker á `MAX_CHAT_MESSAGE_LENGTH` (500), hunsar tómt/whitespace-only, og skrifar bæði nýja skilaboðið OG sendandans eigin `chatLastRead` í einni `update()` (sendandi telst sjálfur búinn að lesa sitt eigið skilaboð). `markChatRead()` uppfærir bara kallandans eigin `chatLastRead`.
- **Virkjun**: „Remote play" pillu-valkostur (Off/On) á Game Setup, fyrir NEÐAN „Number of rounds" — breytanlegt í HVERRI umferð (ólíkt „Round length"/„Number of rounds" sem læsast eftir fyrstu umferð), en BARA af host (eftir ábendingu notanda — upphaflega mátti hver sem er breyta því). Aðrir sjá bara „On"/„Off" texta og „Ask {host} to turn this on…"; `setRemotePlayEnabled` hafnar líka kalli frá öðrum en host.
- **`src/components/ChatOverlay.tsx`**: fljótandi tákn (`fixed bottom-4 right-4`, sami stíll og hamborgari/CODE-merkimiði í hinum hornunum) — sjálf-gagnrýnt á `roomCode && remotePlayEnabled`, birtist því hvergi nema fjarspilun sé virkjuð, en þá á ÖLLUM skjám (mounted í `App.tsx` við hlið `MenuOverlay`/`RoomCodeBadge`). Rautt (`border-danger bg-danger`) þegar nýjasta skilaboðið er yngra en notandans eigin `chatLastRead`; hreinsast um leið og hann OPNAR spjallið (`markChatRead()` kallað beint í smell-höndlara, ekki inni í `setIsOpen`-uppfærslufalli — að kalla state-breytandi hliðarverkun þar olli „Cannot update a component while rendering a different component" villu í React, fannst og lagað í þessari yfirferð). Yfirlagið sjálft (`bottom-20 right-4`, `h-96 w-80`) er lítið spjald, ekki fullur skjár — listi með skilaboðum (eigin hægra megin/primary-litur, annarra vinstra megin með nafni fyrir ofan) + textainnslátur.
- Prófað með Playwright (host + guest, tveir aðskildir `BrowserContext`): tákn ósýnilegt fyrir virkjun, birtist báðum megin um leið og host kveikir á „Remote play", skilaboð frá host birtast hjá guest með rauðu-merki þar til guest opnar spjallið (hreinsast þá), guest svarar í gegnum alvöru UI-innslátt (ekki bara store-köll), host sér svarið og rauða merkið hreinsast þegar hann opnar. Tákn hverfur báðum megin þegar „Remote play" er slökkt aftur.

### Staða — útfært (emoji-viðbrögð við skilaboðum)
- **Gagnalíkan**: `ChatMessage.reactions?: Record<emoji, Record<playerId, true>>` (`types.ts`/`RoomRecord.chat` í `gameStore.ts`) — sama „safn af lyklum sem eru til = satt" mynstur og `lobbyReady`/`finalConfirmations` nota nú þegar, ekki teljari. `toggleChatReaction(messageId, emoji)` les núverandi `chatMessages` úr `get()`, athugar hvort kallandinn eigi nú þegar `reactions/{emoji}/{playerId}`, og skrifar `true` (bæta við) eða `null` (fjarlægja) á nákvæmlega þann eina reit — aldrei endurskrifar restina af skilaboðinu.
- **`src/components/ChatOverlay.tsx`**: fastur listi af 4 emoji (`REACTION_EMOJIS`: 👍 ❤️ 😂 🎉) — nóg til að hylja algeng viðbrögð án þess að þurfa fullan emoji-veljara/leit í svona litlu spjaldi. Undir hverju skilaboði: merki (badge) fyrir hvert emoji sem einhver er þegar búinn að nota (emoji + fjöldi), lituð öðruvísi (`border-primary bg-primary-soft`) ef kallandinn sjálfur er í hópnum sem notaði það — smellur á merki KALLAR EINFALDLEGA `toggleChatReaction` aftur (bætir við sig eða fjarlægir sig af því merki, breytir ekki öðrum). Lítill „+" hringur við hliðina opnar/lokar 4-emoji veljaranum (`pickerForMessageId`, bara eitt skilaboð opið í einu); að velja úr veljaranum kallar `toggleChatReaction` og lokar honum sjálfkrafa.
- Tómt `{}` (allir hafa afturkallað sama viðbragðið) er SÍAÐ út úr birtingunni frekar en eytt úr gagnagrunninum — einfaldara skrifunar-slóð (bara einn reitur breytist í einu), kostar ekkert að sía stakt tómt hlutfall úr við lestur.
- Staðfest með lifandi Playwright-prófun (host + guest): viðbragð frá guest sést samstundis hjá host (fjöldi 1); host bætir sama emoji við, fjöldi verður 2; host afturkallar sitt eigið, fjöldi fer aftur í 1 — allt í rauntíma á milli tveggja tækja, engin endurhleðsla þarf.

## Notendaaðgangur, vinir, einkalistar og tölfræði (viðbót við CLAUDE.md)

### Af hverju
Leikurinn er í dag algjörlega nafnlaus/session-based — fólk skrifar bara nafn og joinar herbergi með kóða, engin varanleg auðkenning milli leikja. Notendaaðgangur er grunnstoðin sem eftirfarandi virkni hvílir á: vinir, einkalistar, tölfræði yfir ferilinn, og (síðar) að "remove ads"-kaup fylgi notandanum milli tækja í staðinn fyrir að vera bundið einu tæki/vafra.

Útfært með Firebase Authentication ofan á núverandi Firebase-uppsetningu.

### Auðkenni: nafn + auðkennisnúmer
Hver notandi fær, við skráningu, stutt auðkennisnúmer sem fylgir nafninu sjálfkrafa — t.d. „Jón Þór #4821" (svipað og Discord gerir það). Ástæðan: birt nöfn eru ekki einstök (fleiri en einn getur heitið sama nafni), svo hrein nafnaleit ein og sér gæti skilað mörgum, óljósum niðurstöðum. Með auðkennisnúmerinu til hliðar er alltaf hægt að finna nákvæmlega réttan notanda, jafnvel þótt nafnaleitin sjálf sé einföld og frjáls.

### Vinir
Notandi getur leitað að öðrum notendum eftir nafni (með auðkennisnúmerið til að greina í sundur ef fleiri en einn passar) og bætt þeim við sem vinum.

### Einkalistar — einn per flokk
Hver notandi getur átt sinn eigin, EINKA lista af lögum fyrir hvern flokk sem er til í leiknum (Guilty pleasure, Lag fyrir ræktina, o.s.frv.). Þegar notandi er að skila lagi í umferð þar sem flokkurinn passar við einn af listunum hans, birtast lögin úr þeim lista sem flýtileið til hliðar við handvirku YouTube-leitina — notandinn þarf ekki að muna/leita að góðum lögum upp á nýtt í hvert skipti.

Listarnir eru EINKAMÁL — vinir sjá þá ekki. Þetta er mikilvægt af tveimur ástæðum: annars vegar venjuleg persónuvernd, hins vegar af því sýnilegir listar gætu lekið upplýsingum um hvaða lag einhver er líklegur til að velja í næstu umferð, sem grefur undan sjálfri kjarnahugmynd leiksins (að giska á óþekktan eiganda).

### „+" flýtileið í Now Playing — bjarga lagi sem heyrist í leiknum
Í ramma Now Playing-skjásins er lítill + takki. Ef notandi heyrir gott lag (frá einhverjum öðrum) á meðan á umferð stendur getur hann ýtt á + til að vista það í sinn EIGIN lista. **Uppfært eftir upprunalega drög:** í stað þess að vista sjálfkrafa í flokk virkrar umferðar án spurninga, opnar + takkinn núna lítinn lista yfir alla flokkana svo notandi velji sjálfur hvaða lista lagið á að fara í (umferðar-flokkurinn er efstur/forvalinn í listanum sem líklegasta valið, en ekkert því til fyrirstöðu að velja annan) — notandans eigin skipulag ræður, ekki endilega umferðin sem lagið kom úr.

Þetta er algjörlega óhætt gagnvart privacy-reglunni um að eigendur laga séu ekki afhjúpaðir fyrr en á Results-skjánum: + takkinn vistar eingöngu sjálft lagið (titil/flytjanda/YouTube-ID), ALDREI hver átti það — notandinn er bara að bjarga laginu fyrir sjálfan sig, ekki að læra neitt um eigandann.

**Uppfært aftur, eftir ábendingu notanda:** + takkinn birtist núna líka á EIGIN lagi, ekki lengur falinn þar. Upprunalega ástæðan („netagagnslaust að bjarga eigin lagi til sjálfs sín") stóðst ekki í reynd — notandi getur vel viljað eiga sitt eigið val vistað í sinn persónulega lista fyrir næsta skipti (nýtir þá „flýtileið við innsendingu" hér að neðan alveg eins og hvert annað vistað lag). `SaveSongButton` sjálft þurfti enga breytingu (var þegar algjörlega óháð eignarhaldi) — bara `!isOwnSong` skilyrðið sem faldi hnappinn í `05-GuessAndRate.tsx` (báðum stöðum sem `action`-sneiðin er sett) var fjarlægt.

### Tölfræði yfir ferilinn
Notandi fær yfirlit yfir eigin sögu í leiknum — t.d. flest rétt gisk, hæsta meðaleinkunn, career-titlar (Music Mind Reader, Best Taste, o.s.frv.) og lengsta rétt-gisk-runu, safnað yfir öll skipti sem hann hefur spilað, ekki bara eina umferð/leik.

### Frestað — stjórnun á listum (seinni tíma verkefni)
Skoðunarskjár er kominn (sjá „Staða — útfært" neðar), en að EYÐA lögum úr lista eða FÆRA lag milli lista er ennþá ekki hannað, meðvitað frestað. Kjarnavirknin (vista sjálfkrafa, birta sem flýtileið eftir flokk, + í Now Playing, skoða listana) er það sem skiptir máli fyrst; endurröðun/eyðing er hrein pólering sem hægt er að bæta við hvenær sem er án þess að hafa áhrif á neitt annað sem er lýst hér að ofan.

### Staða — útfært (hamborgaravalmynd endurskipulögð + „My Lists" skoðunarskjár)
Valmyndin var orðin of full (Home var óljóst — bæði „farðu heim" OG „leaves-aðu leikinn" án staðfestingar — og MMR-sagan átti ekki heima í valmynd sem er opnuð mitt í leik). Endurröðun (`src/components/MenuOverlay.tsx`): **Account · How to Play · þema · (deilir) · Players (host) · Leave Game (bara í herbergi) · Contact**.
- „Home" tekið út, í staðinn kemur **„Leave Game"** (rautt/danger-litað), bara sýnilegt þegar `roomCode !== null`. Krefst staðfestingar — ENGIN native `confirm()` (appið hefur aldrei notað slíkt), heldur einfalt tveggja-þrepa „Yes, leave" / „Cancel" beint í valmyndinni.
- „About"/MMR-sagan tekin alveg út sem flipi — færð í nýja stöðu-síðu **`public/about.html`** (nákvæmlega sama mynstur og `privacy.html`/`terms.html`, sem appið notaði nú þegar fyrir svona lesefni), tengd með „Our Story" hlekk niðri hjá Contact.
- Ónefndi sjálfgefni „Rules"-flipinn fékk loksins sinn eigin, merktan hnapp: **„How to Play"** (sama efni og áður, Rules+Scoring).
- **„My Lists" undir Account**: `ReadyView` í `AccountPanel.tsx` fékk þrjá undirflipa — **My Lists · Friends · Stats** — fyrir neðan prófíl-upplýsingarnar. Friends/Stats sýna heiðarlegt „coming soon", ekkert falsað UI. Ný `src/components/MyListsPanel.tsx`: ein-skipta sókn (ekki lifandi `onValue`, þetta er einn-notandi-að-skoða samhengi) á `users/{uid}/lists`, sýnir bara flokka sem eiga a.m.k. eitt vistað lag (ekki alla 41), sama fellilista-mynstur og `ScoreBoard.tsx` notar nú þegar (▾ sem snýst við, smella á röð til að opna/loka). Skoðun ein — engin eyðing/færsla ennþá.
- Staðfest með lifandi Playwright-prófun (16/16 grænt): Home/About horfin, How to Play/Leave Game til staðar (Leave Game bara í herbergi), staðfestingarflæðið virkar (Cancel heldur áfram í herberginu, Yes leaves í alvöru), `/about.html` opnast rétt, My Lists sýnir vistað lag og opnast/lokast, Friends/Stats sýna „coming soon".
- **`public/privacy.html` uppfærð í leiðinni**: sagði áður „There is no login system"/„No accounts, no sign-in", ekki lengur satt. Nýir kaflar: „Playing without an account" (gamla textann, endurnefndur), „Optional accounts" (Google/tölvupóstur+lykilorð, nafn+númer opinbert en tölvupóstur aldrei sýnt), „Saved song lists" (einkamál, aldrei hver átti lagið).

### Staða — útfært (Áfangi 1: innskráning + prófíll — vinir/einkalistar/tölfræði enn eftir)
Fyrsti áfangi af þessu er kominn í loftið: Firebase Authentication (bæði Google og tölvupóstur+lykilorð, staðfest val) og opinber prófíll með „Nafn #1234" auðkennisnúmeri, í anda Discord. Innskráning er algjörlega valfrjáls og hefur engin áhrif á núverandi nafnlausa flæðið — `gameStore.ts`, `crypto.randomUUID()`-auðkennið og `mmr_session` eru öll ósnert.

- **Gagnalíkan** — tvær nýjar greinar í Firebase, systur við `games`/`songSearchCache`: `users/{uid}` (`name`, `nameKey`, `discriminator`, `createdAt`) og `usernames/{nameKey}/{discriminator} -> uid` (einkvæmnis-vísitala). `users/{uid}` er heimslesanlegt (þarf að vera fyrir vina-leit síðar) en bara eigandi má skrifa — tölvupóstfang er ALDREI geymt þar, bara í Firebase Auth sjálfu.
- **Auðkennisnúmer-úthlutun** (`claimDisplayName` í `src/state/userStore.ts`): allt að 8 tilraunir af handahófskenndu 4-stafa númeri, hvert `runTransaction`-varið svo tvítekning sé útilokuð (`current === null ? uid : undefined`); mistakist allar 8 (þúsundir nota nú þegar sama nafn) fær notandi skilaboð um að velja annað nafn.
- **`src/state/userStore.ts`** (nýtt) — hrein Zustand-búð, ENGIN persist-middleware (Firebase Auth geymir sitt session sjálft í IndexedDB). `initAuth()` er kallað einu sinni úr `App.tsx` (verndað `authInitialized`-fáni gegn React 19 StrictMode tvíkalli), tengist `onAuthStateChanged` út líftíma síðunnar. Staða: `loading` → `signed-out` | (`needs-profile` ef `users/{uid}` er ekki til, sem grípur bæði fyrstu Google-innskráningu OG nýja tölvupóstsskráningu) → `ready`, eða `profile-error` ef lestur mistekst (ólíkt `songSearchCache` er þetta EKKI falið hljóðlega — notandi þarf að vita að reglurnar gætu vantað).
- **`src/components/AccountPanel.tsx`** (nýtt) — nýr „Account" flipi í hamborgaravalmyndinni (`MenuOverlay.tsx`), ekki host-læstur, virkur á ÖLLUM skjám þ.m.t. allra fyrsta skjánum. Google-hnappur + tölvupóstur/lykilorð-form (sign in/sign up togglað), „Forgot password?" hlekkur, nafnaval-skref fyrir nýja notendur, og prófíl-yfirlit (`Nafn #1234` + sign out) fyrir innskráða.
- **`src/screens/01-CreateJoin.tsx`** — nafnareiturinn fyllist sjálfkrafa út frá prófílnafni EF innskráður og reiturinn er tómur — alltaf breytanlegt eftir á, aldrei krafa.
- **Handvirk Firebase Console skref sem VORU nauðsynleg** (ekkert í kóða/GitHub Secrets, `authDomain` var þegar til staðar): Authentication → Sign-in method → kveikt á Email/Password og Google; Authentication → Settings → Authorized domains → `musicmindreader.com` bætt við (var bara `.firebaseapp.com`/`.web.app` sjálfgefið); Realtime Database → Rules → `users`/`usernames` greinarnar bættar við sem systur `games`/`songSearchCache`.
- **Staðfest með lifandi Playwright-prófun** gegn alvöru dev Firebase-verkefninu (14/14 próf grænt): nýskráning → nafnaval → `Nafn #1234` birtist rétt → lifir af endurhleðslu → sign out → sign in aftur skilar sama nafni/númeri; tveir notendur með sama nafni fá tvö ólík númer (staðfest bæði í UI og með beinni REST-fyrirspurn á `usernames`); óinnskráð skrif á `users/{annar-uid}` hafnað af reglunum (401 Permission denied); nafnlausa flæðið (stofna/joina leik) algjörlega óbreytt; nafnareitur forfyllist en er áfram breytanlegur. Google OAuth-gluggasamþykktarflæðið sjálft var EKKI sjálfvirkt prófað (ekki raunhæft), bara handvirkt af notanda.
- **Forsíðan (`01-CreateJoin.tsx`) endurhönnuð** eftir mockup-um frá notanda, bara sýnileg fyrir ÓinnskráðA: „Sign in" texti efst hægra megin (á móti hamborgaranum, sama horn og `RoomCodeBadge` notar síðar þegar herbergi er til) og nýtt kynningarspjald (`src/components/AccountPromoCard.tsx`) fyrir neðan Join Game hnappinn — bæði opna hamborgaravalmyndina beint á Account-flipann í gegnum nýja, örsmáa `src/state/uiStore.ts` (`pendingMenuPanel`) svo `MenuOverlay` þurfi ekki að afhjúpa sitt innra `isOpen`/`panel` state. Á breiðari skjám (`md:` og upp) raðast spjaldið við hliðina á aðal-dálkinum í stað fyrir neðan (sami stíll og mockup-in sýndu fyrir vafra vs. síma). Nafnareiturinn fékk líka mann-tákn og vinstrijafnaðan texta (í stað miðjujafnaðs) til að passa við mockup-in. Textinn á spjaldinu er vísvitandi aðlagaður að því sem er í raun til NÚNA („Friends, stats and saved songs are coming soon") frekar en mockup-textann sem lofaði þeim eiginleikum strax — forðast að selja notendum eitthvað sem er ekki komið.

### Staða — útfært (+ flýtileið til að vista lög — bara vistunin, ekki flýtileið-við-innsendingu/tölfræði ennþá)
- **Galli fannst og lagaður í leiðinni í ÞEGAR-ÚTFÆRÐU `users`-reglunum frá Áfanga 1:** `.read: true` var sett á `users`-greinina sjálfa (fyrir ofan `$uid`), ekki á stök svæði innan hennar — af því lestrarheimildir í Firebase „cascade-a" niður og er ALDREI hægt að afturkalla neðar í trénu, þýddi þetta að HVER SEM ER gat lesið gagnagrunninn allan (`GET /users.json`) eða heilan prófíl hvers sem er, ekki bara nafn/númer sem átti að vera opinbert — og hefði gert nýju `lists`-greinina (sem á að vera EINKAMÁL) opinbera líka. Lagað með því að færa `.read: true` niður á bara `name`/`nameKey`/`discriminator` sjálf, og hafa `$uid` sjálft (þar með `lists` og `createdAt`) læst á eigandann einan — staðfest með Rules Playground-hermi FYRIR birtingu og REST-prófunum EFTIR (`/users.json` og `/users/{uid}/lists.json` hafna óinnskráðum, `/users/{uid}/name.json` leyfir).
- **Gagnalíkan**: `users/{uid}/lists/{categoryId}/{songKey} -> {title, artist, youtubeVideoId?, youtubeTitle?, savedAt}` — `songKey` er YouTube-video-ID-ið sjálft þegar það er til (tvítekningarvörn ókeypis: sama lag vistað tvisvar í sama flokk skrifar bara yfir sömu færsluna), annars slembið UUID. Ekkert `playerId`/upprunaflokkur geymt — vistunin er nafnlaus af ásettu ráði, sami andi og restin af leiknum (aldrei hægt að læra hver átti lagið af listanum).
- **`src/components/SaveSongButton.tsx`** (nýtt) — sjálfstæð eining ofan í `SongCard`s nýja `action`-slotti (efst hægra megin á kortinu). Falin sjálfkrafa fyrir óinnskráða (athugar `userStore`-stöðu sjálf); kallandinn (`05-GuessAndRate.tsx`) sér bara um að fela hana á EIGIN lagi. Smellur opnar lítinn fellilista yfir alla 41 flokkana (umferðar-flokkurinn efstur undir „THIS ROUND"), val vistar samstundis og takkinn blikkar „✓" í 1,4 sek (sama mynstur og „✓ Saved" á `AnswerForm`).
- **Staðfest með lifandi Playwright-prófun** (15/15 grænt): + birtist á hins spilarans lagi, hverfur á eigin lagi og fyrir óinnskráðan spilara; vistun staðfest með beinni REST-lestri af eiganda-idToken; sama lag vistað tvisvar í sama flokk skilar EINNI færslu (ekki tveim); allar reglu-afturkræfingarprófanir standast; `loadProfile`-lagfæringin (sjá næst) staðfest að hún haldi áfram að virka rétt eftir endurhleðslu.
- **Fylgilagfæring í `userStore.ts`**: `loadProfile` notaði áður `snap.exists()` á ALLAN `users/{uid}` hnútinn til að ákveða hvort prófíll væri til, og `snap.val() as UserProfile` beint — bilaði um leið og `lists` gat verið til sem systurgrein án fullklárðs prófíls. Lagað í `snap.child('name').exists()` + handvirka smíði á `profile`-hlutnum úr nafngreindum reitum, svo `lists`-gögnin blandist aldrei óvart inn í `profile`-hlutinn í state.
- **Böggur sem kom upp í alvöru spilun sama kvöld:** „Couldn't save — try again" á lagi fundið með YouTube-leit. Rótin: `title`/`artist` á `Song` eru það sem var VÉLRITAÐ í leitina — oft autt eða bara brot af texta (sjá `songLabel.ts`), því raunverulega birta nafnið kemur úr `youtubeTitle` þegar leitarniðurstaða er valin. Reglurnar sem settar voru upp kröfðust þess samt að `title`/`artist` væru EKKI tómir strengir (`length > 0`), sem hafnaði nákvæmlega svona lögum. Lagað (Firebase Console, `.validate` á `title`/`artist` undir `lists/$categoryId/$songKey`): tekið `&& newData.val().length > 0` út, bara `isString() && length <= 200` eftir standandi — tómur `title`/`artist` er í lagi svo lengi sem `youtubeTitle` ber alvöru nafnið, alveg eins og restin af appinu meðhöndlar þetta nú þegar. Staðfest með beinni prófun: sama tilvik (tómur artist + youtubeTitle) vistast núna rétt.
- Frestað áfram: að SÝNA/nota vistuðu listana (flýtileið við innsendingu, skjár til að skoða/eyða/færa milli lista) og tölfræðin — sér verkefni.

### Staða — útfært (eyða úr lista + flýtileið við innsendingu)
Tvö af því sem var frestað hér að ofan eru núna komin:
- **„Remove" takki í `MyListsPanel.tsx`**: hver lína undir opnum flokki fékk rauðan „Remove" takka (sami stíll og „Remove" á vinalista í `FriendsPanel.tsx`) sem eyðir beint úr `users/{uid}/lists/{categoryId}/{songKey}` (`remove()`, engin `.validate`-athugun á eyðingu frekar en annars staðar í appinu). Staðbundna state-ið er uppfært samstundis (ekki endursótt) — heill flokkur hverfur sjálfkrafa úr listanum um leið og síðasta lagið í honum er fjarlægt, sami háttur og `nonEmptyCategories`-síunin virkar nú þegar.
- **Flýtileið við innsendingu (`03-SubmitSong.tsx`)**: `SongForm` sækir núna (ein-skipta `dbGet`, ekki lifandi) `users/{uid}/lists/{category.id}` í hvert sinn sem flokkurinn sem er verið að skila í breytist. Ef eitthvað er vistað þar birtist „Your saved songs for this category" listi FYRIR OFAN leitarformið (bæði eru sýnileg saman — flýtileiðin kemur ekki í staðinn fyrir leitina, enda gæti spilari viljað eitthvað nýtt eða átt ekkert vistað fyrir þennan flokk ennþá) — smellur á „Use this" skilar laginu samstundis (`onSubmit` beint úr vistuðu færslunni), engin leit þarf að eiga sér stað. Staðfestingarspjaldið á eftir endurgerir smámynd úr YouTube's opinbera `i.ytimg.com/vi/{videoId}/default.jpg` slóð (engin API-köllun/kvóti þarf) svo það lítur eins út og þegar lag er valið úr alvöru leit.
- Staðfest með lifandi Playwright-prófun: „Remove" eyðir bæði úr Firebase og staðbundnu state-i, tómur flokkur hverfur sjálfkrafa; flýtileiðin birtist með rétt nafn (úr `youtubeTitle`), „Use this" skilar laginu inn í leikinn með réttu `youtubeVideoId`, og staðfestingarskjárinn sýnir það rétt.

### Staða — útfært (My Lists — sjónræn aðgreining + síðuskipting)
Ábending frá notanda: opna flokka-röðin og lagið undir hana litu of svipað út (`bg-surface-muted` var — og er enn — sama gildi og `bg-surface` í myrkva-þema, svo hausinn og innihaldið undir voru bókstaflega sami litur), og áhyggjur af að langur listi af flokkum yrði endalaus skrun-runa fyrir duglega safnara.
- **Sjónræn aðgreining** (`MyListsPanel.tsx`): opnaða lagalistann er núna sökkt ofan í `bg-bg` (sjálfan síðubakgrunninn, dekkri en `bg-surface-muted` flokka-hausinn) í stað þess að deila sama lit og hausinn fyrir ofan — les núna skýrt sem „innihald undir hausnum" í stað „annar liður í sama lista". Flokka-nafnið er líka orðið `font-semibold` (var `font-medium`) fyrir aukinn stigsmun.
- **Síðuskipting**: `CATEGORIES_PER_PAGE = 6` — bara flokkar með a.m.k. einu vistuðu lagi eru sýndir eftir sem áður, en núna í síðum af 6 í senn með ← / → örvum og „X / Y" teljara fyrir neðan, í stað þess að sýna alla í einu löngu skruni. Örvarnar birtast bara þegar meira en ein síða er til. Núverandi síða er „clömpuð" (`Math.min(page, totalPages - 1)`) svo að eyðing á síðasta lagi á síðustu síðu skilji aldrei eftir tóma síðu í staðinn fyrir að detta sjálfkrafa til baka á síðustu gildu síðuna.
- Staðfest með lifandi Playwright-prófun (innskráður notandi með 8 vistaða flokka): síða 1 sýnir 6 flokka + „1 / 2", síða 2 sýnir hina 2 + óvirkan „næsta" takka; opnaður flokkur sýnir laglistann greinilega dekkri en hausinn fyrir ofan.

### Staða — útfært (vinir — beiðni + samþykki, online/offline, „Add friend" úr Players)
Fyrsta helmingnum af „Vinir" kaflanum hér að ofan er lokið: leitað er að vin eftir nafni+númeri undir Account → Friends, beiðnin þarf GAGNKVÆMT samþykki (ekki einhliða „follow"), og vinalistinn skiptist í Online/Offline. Að auki, eftir ábendingu frá notanda um mockup: hægt er líka að senda vinabeiðni beint úr núverandi „Players" flipanum í leiknum (sjá „Kick spilara" kaflann) — ekki sér „+" takki í Lobby eins og upphaflega var lýst.

- **Gagnalíkan** — tvær nýjar systur-greinar við `users`/`usernames`/`games`/`songSearchCache`:
  ```
  friendships/{uid}/{otherUid} -> { status: 'pending' | 'accepted', requestedBy: uid, createdAt: number }
  presence/{uid}/{connectionId} -> true
  ```
  **Speglað, ekki deilt** — vinasamband milli A og B er geymt TVISVAR, á `friendships/A/B` OG `friendships/B/A`, alltaf skrifað saman í einni gagnaskrifun (`update()` með mörgum slóðum í einu, allt-eða-ekkert). Valið gagngert framyfir eitt sameiginlegt `friendships/{pairKey}` skjal: sameiginlegt skjal þyrfti `.orderByChild()`-fyrirspurn til að finna „öll mín vinasambönd", og staðfest er (sjá `users`-lekann að ofan) að staka-barns `.read`-reglur heimila EKKI fyrirspurnir á söfn — sami veikleikaflokkur og `users`-lekinn. Speglaða hönnunin þarf enga fyrirspurn yfir höfuð: „öll mín vinasambönd" er einn flatur lestur á `friendships/{minUid}`.
  - Af hverju A má yfirhöfuð skrifa inn í B's eigin undirtré: Firebase-reglur leyfa það EF reglan nefnir hitt UID-ið beint á þeim stað (`$otherUid` í `.write`-skilyrðinu), ekki bara `$uid` eitt og sér — staðfest með sjálfstæðri reglu-yfirferð áður en kóðinn var skrifaður.
  - `presence` notar `push()`-lykil-undirhnút per tengingu (ekki einn boolean), sama mynstur og allar aðrar „online núna" lausnir í Firebase — þannig lokar það á eitt flipa af tveimur ekki að merkja mann offline.
  - Nafn/númer vinar er EKKI af-normaliserað inn í vinasambands-færsluna — `users/{otherUid}/name`/`discriminator` eru nú þegar opinberlega lesanleg (frá Áfanga 1), svo `FriendsPanel`/`PlayersPanel` gera litla lifandi uppflettingu í staðinn fyrir að eiga á hættu úrelt afrit.
- **RTDB-reglur** (nýjar systur-greinar, sömu birtingar-aðferð og allar aðrar reglubreytingar: Playground → publish → REST-próf):
  ```json
  "friendships": {
    "$uid": {
      ".read": "auth != null && auth.uid === $uid",
      "$otherUid": {
        ".write": "auth != null && $uid !== $otherUid && (auth.uid === $uid || auth.uid === $otherUid)",
        ".validate": "newData.hasChildren(['status', 'requestedBy', 'createdAt'])",
        "status": {
          ".validate": "(!data.exists() && newData.val() === 'pending') || newData.val() === data.val() || (data.val() === 'pending' && newData.val() === 'accepted' && data.parent().child('requestedBy').val() !== auth.uid)"
        },
        "requestedBy": { ".validate": "data.exists() ? newData.val() === data.val() : newData.val() === auth.uid" },
        "createdAt": { ".validate": "data.exists() ? newData.val() === data.val() : newData.val() === now" },
        "$other": { ".validate": false }
      }
    }
  },
  "presence": {
    "$uid": {
      ".read": true,
      "$connId": { ".write": "auth != null && auth.uid === $uid" }
    }
  }
  ```
  - `$uid !== $otherUid` bannar að biðja sjálfan sig um vináttu. `requestedBy`/`createdAt` eru „write-once" (má bara skrifa í fyrsta sinn, aldrei breyta síðar) — kemur í veg fyrir að falsa hver bað hvern eða falsa tímastimpilinn. `$other: false` hafnar hvaða auka-reit sem er. `remove()` (afþakka/hætta við/hætta vinskap) sleppur alveg við `.validate`-athuganir (Firebase-regla), svo það virkar alltaf óháð þessu öllu.
  - **Alvöru öryggisgalli fannst og lagaður EFTIR fyrstu birtingu, með sjálfvirkri Playwright-prófun:** upprunalega `status`-reglan notaði `data.child('requestedBy')` — en á `status`-reitnum sjálfum vísar `data` í GILDI ÞESS REITS (t.d. strengurinn `"pending"`), ekki foreldra-hlutinn, svo `data.child('requestedBy')` var alltaf `null`. Þar með varð `null !== auth.uid` alltaf satt, og skilyrðið sem átti að banna þeim sem bað um vináttu að samþykkja sína EIGIN beiðni gerði ekkert — staðfest með beinni REST-tilraun að A gat skrifað `status: 'accepted'` á sína eigin sendu beiðni. Lagað með `data.parent().child('requestedBy')` (fer upp í foreldrahlutinn fyrst) — REST-próf eftir lagfæringu staðfesti bæði að sjálf-samþykki er núna hafnað (401) OG að lögmætt samþykki frá móttakanda virkar áfram eðlilega.
- **`src/state/friendsStore.ts`** (nýtt) — `friendships` (flatur lestur/`onValue` á `friendships/{minUid}`) og `onlineUids` í Zustand, `initFriends()` kallað einu sinni úr `App.tsx` (sama `initAuth()`/`resumeSession()` mynstur), tengist/aftengist `friendships`- og `presence`-hlustendum sjálfkrafa við inn-/útskráningu. `sendFriendRequest`/`acceptFriendRequest`/`removeFriendship` skrifa ALLTAF báðar spegluðu afritin í einni `update()`-köllun. Eigin `registerMyPresence()` notar staðlaða `.info/connected` + `push()` + `onDisconnect()` rununa.
- **`src/components/FriendsPanel.tsx`** (nýtt, undir Account → Friends): leitarform (nafn + 4 stafa númer, notar `normalizeNameKey()`/`usernames`-vísitöluna sem er þegar til), „Requests" hluti (móttekin beiðni, Accept/Decline), „Sent" lína (útsend beiðni sem beðið er eftir), og sjálfur vinalistinn skiptur í **Online** (grænn punktur)/**Offline**, hvor um sig með „Remove".
- **`Player.uid?: string`** (`types.ts`) — nýr, valfrjáls reitur á hverri leikmanns-röð í herbergi, settur af `createGame`/`joinGame` (`gameStore.ts`) EINGÖNGU ef viðkomandi er innskráður á því augnabliki (`useUserStore.getState().uid`) — aldrei bætt við eftir á, aldrei til staðar fyrir nafnlausa spilara. Þetta er fyrsta tengingin milli herbergis-auðkennis (`crypto.randomUUID()`) og reikningsauðkennis (Firebase Auth uid), sem voru að öðru leyti tvö algjörlega aðskilin kerfi.
- **„Players" flipinn** (`MenuOverlay.tsx`) fékk nýjan `AddFriendControl` fyrir hverja ÖÐRU röð (aldrei sína eigin, athugað bæði með `localPlayerId` og `uid`): `player.uid` vantar (nafnlaus) → ekkert birtist; `uid` er til en engin vinasamband-færsla → **„Add friend"** hnappur; `status: 'pending'` → **„Pending"** merki; `status: 'accepted'` → **„Friends"** merki. Alveg óháð host-stöðu/Kick-hnappnum sem er við hliðina.
- **Staðfest með lifandi Playwright-prófun** (tvö alvöru innskráð próf-reikningar): senda beiðni → sést sem „incoming" hjá móttakanda og „outgoing" hjá sendanda (bæði spegluðu afritin staðfest með beinni REST-lestri) → sjálf-samþykki hafnað (401, staðfestir öryggislagfæringuna) → alvöru samþykki frá móttakanda virkar (bæði afrit fara í `accepted`) → presence-staða sést rétt hjá vininum → hætt við vinskap fjarlægir bæði afritin → ný beiðni eftir það virkar hreint → „Add friend" í Players-flipanum (alvöru UI-smellur, ekki bara store-köll) flettir yfir í „Pending" og sést samstundis sem móttekin beiðni hjá hinum leikmanninum.

## Leik-lokaflæði — Winner reveal, tilnefningar og leiktölfræði (viðbót við CLAUDE.md)

### Af hverju
Í dag lítur "Round Results" (eftir hverja umferð) og umbreytingin yfir í "Final Results" (eftir síðustu umferð leiksins) nánast eins út — sami taktur, sami stíll, eini munurinn er að takkinn heitir "See Final Results" í stað "Next Round". Eftir nokkra leiki í röð á sama kvöldi blandast þetta saman í eina langa runu af score-yfirlitum, og fólk missir yfirsýn yfir hvenær ein LEIKUR (ekki bara umferð) er í raun búinn. Þetta olli beinlínis rugli í raunverulegu spili — einn leikmaður áttaði sig ekki á því að tveir heilir leikir voru búnir þegar hópurinn var komin í þann þriðja.

Lausnin er að gera lok leiks að sjónrænt ólíkri, ótvíræðri stund í stað þess að vera "enn eitt score-yfirlitið".

### Hvenær þetta á við
Alltaf þegar LEIKUR klárast — óháð fjölda umferða. Einnar umferðar leikur fær sama flæði og margra umferða leikur, af því ruglingurinn kom upp í bæði tilvikum.

### Flæði
1. **Round Results** — óbreytt, nákvæmlega eins og í dag, fyrir síðustu umferð leiksins.
2. **"See Final Results"** — takkinn og orðalagið haldast óbreytt frá því sem er í dag.
3. **Winner reveal** — nýr skjár, sjónrænt allt öðruvísi en restin af leiknum til að rjúfa mynstrið. Sigurspjaldið snýst nokkra hringi og þegar það stöðvast koma ljós/geislar út frá því í átt að áhorfandanum. Endurnýtir tækni sem var þegar þróuð fyrir award-animations-demo/award-reveal-sequence vinnuna sem var lögð til hliðar fyrr (glow/burst-effects, einskots Web Animations API áhrif sem endurstillast hreint milli skoðana).
4. **"See other nominations"** — hin verðlaunaspjöldin birt sem tilnefningar. Endurnýtir uppbyggingu úr eldra reveal-sequence-skjalinu, en í nominee-stíl frekar en stigmagnandi spennuröð frá fyndnu upp í raunverulegt.
5. **Leiktölfræði-spjald** (sjá að neðan) — nýtt.
6. **Final scoreboard** — lobby-ið með uppfærðu heildarstigi, eins og í dag.

### Leiktölfræði-spjald — persónulegt „mind reader" yfirlit
Reiknað úr giska-gögnum leiksins sem eru þegar til (hver giskaði á hvern, rétt/rangt, per umferð) — hrein samantekt í lok leiks, engin ný skrifaðgerð þarf í rauntíma.

Mikilvægt: spjaldið er PERSÓNULEGT. Hver leikmaður sér sína eigin útgáfu á sínu tæki, ekki eitt sameiginlegt spjald sem allir sjá eins.

Grunnlínur (birtar öllum, ef gögn eru til):
- „[Nafn] read you like a book — guessed your song [N] times" — hver giskaði oftast RÉTT á lögin þín.
- „You had [Nafn]'s number — guessed them right [N] times" — hvern ÞÚ giskaðir oftast rétt á.

Til viðbótar:
- „Hardest to read" — leikmaður sem enginn giskaði rétt á allan leikinn.
- „Most in sync" — parið sem gaf hvort öðru hæstu einkunnir að meðaltali („you and X have similar taste").
- Flest-rétt-giskandi leikmaður kvöldsins í heild (ekki pöruð tala, bara hæsta heildarsumma réttra giska).

### Jaðartilvik
- Engin gögn til fyrir línu (t.d. enginn giskaði rétt á neinn allan leikinn) → sleppa henni þegjandi og hljóðalaust, aldrei sýna tóma/villu-línu.
- Jafntefli → nefna alla sem eru jafnir saman í sömu línu, t.d. „Tryggvi og Birgir read you best."

### Account > Stats — meiri tölfræði á profile-síðunni
Grunnstikin þrjú úr notendaaðgangs-skjalinu (heildarfjöldi réttra giskana, meðaleinkunn, titlafjöldi) eru byggingareiningin. Á Account > Stats síðunni sjálfri — sem notandi heimsækir viljandi, ólíkt fljótlegu leiktölfræði-spjaldinu í lok leiks — má bæta við meiri talnadýpt:

- **Nákvæmnihlutfall** — réttar giskanir sem hlutfall af heildarfjölda tilrauna (þarf að fylgjast með heildarfjölda giskana, ekki bara réttu).
- **Meðaleinkunn í báðar áttir** — bæði meðaleinkunn sem notandi GEFUR öðrum og meðaleinkunn sem hann FÆR fyrir sín lög, sem tvær aðskildar tölur í stað einnar.
- **Lengsta rétt-gisk-runa** — áður frestað úr post-game flæðinu af því hún hentaði ekki þar, en á passar vel á ferils-síðu þar sem engin pressa er um að reikna hana á staðnum.
- **Hversu erfitt er að lesa þig** — hlutfall þess hversu oft notandans eigin lög eru rétt giskuð af öðrum, ferils-útgáfa af „mind reader" hugmyndinni úr leiktölfræðispjaldinu.
- **Fjöldi leikja/umferða spilaðar í heild** — einföld þátttökutala sem gefur samhengi við hinar tölurnar.

Þessi listi er byrjunarpunktur — viðbætur eða fjarlæging seinna er ekki vandamál, tekið sem breytingar á þessum kafla þegar þörf er á.

### Staða — útfært (Winner reveal + tilnefningar + leiktölfræði-spjald — Account>Stats-kaflinn hér að ofan er ENN ógert, sér verkefni)
Sjálf leik-lokafl​æðið (fyrri helmingur kaflans) er komið: `06-Results.tsx`s gamla `showingFinalCards` boolean er núna `finalStep: 'scoreboard' | 'winner' | 'nominations' | 'stats'`. „Final Scoretable →" hnappurinn er alveg óbreyttur (staðsetning/orðalag), en fer núna í `'winner'` í staðinn fyrir að opna gamla flata spjaldastokkinn beint.

- **`src/components/WinnerRevealCard.tsx`** (nýtt) — vefur utan um `AwardCard` (endurnýtt óbreytt fyrir `'overall-winner'`-spjaldið) með einskots Web Animations API-hreyfingu (engin ný pakkaháð): kortið byrjar snúið/smátt/ósýnilegt, snýst niður í flatt/fullt/sýnilegt á ~1,3 sek (`rotateY` + `scale`, hægist á leiðinni — les sem „stöðvun"). Um leið og snúningnum lýkur skjóta tvö lög af sér: hvítur „sunburst" (`repeating-conic-gradient` fleygir) fyrir skörp ljósgeisla-tilfinningu, og mýkri litaður hringur (`conic-gradient` í sömu cyan/violet/pink breytum og vinningshringurinn í `AwardCard` notar nú þegar) fyrir aftan — bæði stækka og dofna. „Continue" takkinn er alltaf smellanlegur, ekki læstur á meðan hreyfingin klárast — stöm hreyfing á hægu tæki á aldrei að festa neinn.
- **Nýtt gagnalíkan — parað (pairwise) uppsöfnun**: fjórir SKALAR-teljarar sem `applyRoundScoresIfNeeded` safnaði nú þegar (cumulativeCorrectGuesses o.s.frv.) dugðu ekki fyrir spurningar eins og „hver giskaði oftast á ÞITT lag" — hrá gisk/einkunnagögn hverrar umferðar eru þurrkuð út um leið og næsta umferð byrjar. Tveir nýir PARAÐIR reitir á `Player` (`types.ts`), fylltir út í sama skrefi (`applyRoundScoresIfNeeded`, `gameStore.ts`) og hinir fjórir, núllstilltir í `startNewGame` eins og þeir:
  ```
  cumulativeCorrectGuessesByTarget?: Record<otherPlayerId, count>
  cumulativeRatingGivenByTarget?: Record<otherPlayerId, {sum, count}>
  ```
  Bæði frá SJÓNARHÓLI þess sem giskar/gefur einkunn (ekki þess sem fær) — að skanna ALLRA hinna spilaranna kort eftir eigin ID svarar „hver giskaði á MIG" jafn vel án þess að skrifa sömu staðreyndina tvisvar. Ný hrein föll í `scoring.ts`: `correctGuessesByTargetThisRound`/`ratingsGivenByTargetThisRound` (per-umferð útgáfur, sama munstur og `countCorrectGuesses`/`ownSongRatingStats`) og `computeGameStatsForViewer(players, viewerId)` sem býr til allt sem leiktölfræði-spjaldið þarf úr lokauppsöfnuðu `players`-fylkinu — hrein aðgerð, engin ný skrif.
- **`src/components/GameStatsCard.tsx`** (nýtt) — birtir línurnar úr `computeGameStatsForViewer` sem lítinn lista, ein lína á stak; lína sem á ekki við (t.d. enginn giskaði rétt á neinn allan leikinn) er ÞEGJANDI SLEPPT, aldrei sýnd tóm — staðfest í prófun. „Most in sync" er reiknað EINU SINNI fyrir allan leikinn (sama par fyrir alla), en orðalagið er persónugert: „You and X" ef áhorfandinn er í parinu, annars „X and Y" í þriðju persónu.
- **`06-Results.tsx`** flæðið: `'winner'` (ef enginn sigurvegari finnst, sem ætti aldrei að gerast, er hoppað beint í `'nominations'`) → `'nominations'` (núverandi `FinalScoretableCards`, en Game Winner-spjaldið SÍAÐ ÚT úr fylkinu sem sent er inn — það fékk þegar sína eigin stund) → `'stats'` (`GameStatsCard`, „Continue to Scoreboard" kallar á óbreytt `returnToLobby()`).
- **Staðfest með lifandi Playwright-prófun** (3 alvöru spilarar, handhannað gisk/einkunna-atburðarás svo hægt væri að reikna út vænt gildi fyrirfram og bera saman): parað gagnalíkan lendir rétt í Firebase eftir umferð; Winner reveal sýnir réttan sigurvegara (stigareikningur sjálfur — 12,5 stig — passaði nákvæmlega við handreikning); Game Winner-spjaldið endurtekur sig EKKI í tilnefningunum; hver leikmaður sá SÍNA EIGIN, ólíku útgáfu af leiktölfræði-spjaldinu (t.d. leikmaður sem enginn giskaði á sá hvorki „read you like a book" línuna né sjálfan sig ranglega á öðrum línum, en sá sjálfan sig rétt í „hardest to read"); „Continue to Scoreboard" úr stats-spjaldinu skilar sér alla leið í Lobby.
- **Uppfært eftir ábendingu notanda (skjáskot af „Continue to Scoreboard" undir tilnefningaspjaldinu — takkinn sagði rangt, af því hann fór í raun í stats-spjaldið næst, ekki stigatöfluna)**: í fyrstu var takkinn bara endurnefndur („See Your Stats →"), en notandinn ákvað svo að tilnefningaspjöldin og leiktölfræði-spjaldið eigi einfaldlega heima á SÖMU skjámynd — bæði eru „tölfræði á sinn hátt". `finalStep` er núna bara `'scoreboard' | 'winner' | 'nominations'` (þriðja gildið `'stats'` alveg tekið út) — `'nominations'`-þrepið birtir núna `FinalScoretableCards` (enga eigin takka lengur, hrein flettivél) OG `GameStatsCard` (líka takkalaus núna) STAFLAÐ Á SAMA SKJÁ, með EINUM sameiginlegum „Continue to Scoreboard" takka fyrir neðan bæði í `06-Results.tsx` sjálfu.
- **Aðlögunarlota eftir lifandi skoðun** (nákvæmlega sú lota sem var boðuð hér að ofan): sunburst-ið endurhannað sem `mask` (`repeating-conic-gradient`) OFAN Á `radial-gradient(hvítt → gull/appelsínugult → gagnsætt)` í staðinn fyrir flatan hvítan lit — hver geisli er núna skær hvítur næst kortinu og gulnar/dofnar út á við, auk þess mjórri og fleiri (`1.2deg` breiðir, `8deg` millibil). Tímasetning tveggja laga (sunburst + litaði hringurinn) endurgerð með fjölda keyframe-punkta (`offset`) svo þau nái FULLRI birtu fljótt eftir að snúningnum lýkur („arrive sooner") og HALDIST þar lengi áður en þau dofna alveg í restina, í stað einnar línulegrar stækkunar sem leit út fyrir að vera horfin um leið og hún birtist. „Results" fyrirsögnin ofarlega á skjánum er falin á meðan `finalStep !== 'scoreboard'` (skarst sjónrænt við geislana). Sýnilegi „Continue" takkinn er alveg farinn — spjaldið sjálft er nú `<button>` sem fer beint áfram við snertingu (falið öryggisnet ef hreyfingin klikkar), EN að auki framlengir sig sjálfkrafa (`onContinueRef` í `setTimeout`) ~2 sek eftir að báðar sprengingarnar hafa dofnað alveg út — enginn þarf að snerta neitt í venjulegu falli.
- **`src/logic/winnerFanfare.ts`** (nýtt, eftir ábendingu notanda) — ÞRJÁR tilraunir, í þessari röð:
  1. Tónræn (sveiflugjafar sem spiluðu stutt „fanfare"-stef) — notandi sagði hljóðin einfaldlega „hræðileg".
  2. Tilbúið (synthesized) klapp/fagnaðarlæti úr síuðu hvítu suði — notandi sagði þetta hljóma eins og „rigning eða eitthvað suð", ekki fólk.
  3. **Núverandi lausn**: notandi bjó sjálfur til `public/sounds/` möppu og setti þar inn 8 alvöru `.wav` hljóðbrot (freesound.org-stíl skráarnöfn, t.d. „clapping-hands", „group-of-people-cheering-outside", „congrats") — í stað þess að reyna smíða fagnaðarlæti frekar, spilar appið núna eina af ÞESSUM alvöru skrám, valda af handahófi. Ábyrgð notanda að skrárnar séu heimilar til notkunar (t.d. réttindafrjálst frá Freesound), sama regla og annars staðar í appinu um að hýsa aldrei höfundarréttarvarið efni beint (sjá Spotify/YouTube ákvarðanirnar) — appið sjálft bætir engu höfundarréttarvörðu við, spilar bara það sem er þegar til staðar í `public/`.
  - Ein af þessum 8 skrám (`198305__klankbeeld__and-the-winner-is-male-original.wav`) er 13MB — margfalt stærri en hinar 7 (allar undir 2MB) — og er VÍSVITANDI ÚTILOKUÐ úr slembivalinu (`WINNER_SOUND_FILES` í `winnerFanfare.ts`, athugasemd útskýrir af hverju) frekar en eytt, ef notandi vill nota hana seinna (t.d. eftir að hafa stytt hana). Aðeins VALDA skráin er sótt (`fetch` + `decodeAudioData`, í gegnum sömu `AudioContext` og `primeWinnerFanfare()` undirbjó) — EKKI allar 8 í hvert sinn, til að spara gagnamagn á síma.
  - `playWinnerCheer()` skilar `stop()` sem `WinnerRevealCard`s effect-hreinsun kallar (við hliðina á `spinAnim.cancel()`) — stöðvar `AudioBufferSourceNode`-ið samstundis ef component-ið er tekið úr DOM áður en skráin er búin að spilast (raunveruleg snemmbúin „tap to skip", eða React StrictMode's tvöfalda dev-mode mount/cleanup/mount).
  - Byrjar SAMSTUNDIS þegar spuna-hreyfingin byrjar, spilast svo út sína eigin náttúrulegu lengd óbreytt (þarf ekki að klippa/lengja til að passa við hreyfinguna — þetta eru nú þegar tilbúin, afmörkuð hljóðbrot). Örstutt fade-in (~30ms) til að forðast „klikk" í upphafi.
- Staðfest með lifandi Playwright-prófun: allar 7 leyfðu skrárnar sækjast og afkóðast án villu (þvingað í gegnum hverja að handahófi, ekki bara treyst á tilviljun); raunverulegur UI-smellur á „Final Results" kveikir á alvöru afspilun. Sjálf hljóðgæðin eru huglægt mat sem sjálfvirk próf ná ekki utan um — þarf lifandi hlustun, en þar sem þetta eru núna ALVÖRU hljóðbrot (ekki tilbúin úr grunni) er miklu líklegra að þau hljómi rétt en fyrri tvær tilraunirnar.

### Staða — útfært (hljóðbrotin endurnýjuð eftir lifandi hlustun)
Notandi skipti út 5 af upprunalegu 7 skránum fyrir 3 nýjar (samtals 5 núna — tvær upprunalegu, `769801__thelastoneonearth...`/`547657__awrecordingit...`, héldu sæti). `WINNER_SOUND_FILES` í `winnerFanfare.ts` uppfært til að passa nákvæmlega við `public/sounds/` eins og það er núna. Staðfest með beinni prófun: allar 5 skrár sækjast og afkóðast villulaust (`decodeAudioData`, 2–10 sek langar), og alvöru „Final Results"-smellur keyrir í gegnum sömu kóðaslóð án villu. Sjálf hljóðgæðin/upplifunin er aftur huglægt mat sem þarf lifandi hlustun frá notanda.
- **Hljóðstyrkur á sigur-fagnaðarlátunum lækkaður eftir lifandi hlustun**: spilaðist áður á fullum styrk (`gain` fór alltaf í `1`, enginn þak var til). Nýtt `MAX_VOLUME = 0.5` í `winnerFanfare.ts`, sama mynstur og `backgroundMusic.ts` notar. Að auki: `VOLUME_OVERRIDE` — per-skrá ALGERT gildi (ekki margfaldari) sem hnekkir `MAX_VOLUME`, notað fyrir `pw23check-winning-218995.mp3` sem var lækkuð sérstaklega niður í `0.35`.
- **„Round Result" í stað „Results"** á venjulega umferðar-skjánum (`06-Results.tsx`): eftir ábendingu notanda — af því fyrirsögnin sagði „Results" fyrir HVERJA umferð, þ.m.t. þá síðustu, leit skjárinn út fyrir að VERA lokaúrslitin áður en ýtt var á „Final Results →" hnappinn fyrir neðan, sem er nákvæmlega sú tveggja-orða-rugling sem „Leik-lokaflæði" kaflinn hér að neðan var upphaflega hannaður til að losna við. „Scoreboard" undirfyrirsögnin er óbreytt.
- **Winner reveal stytt um 0,5 sek** eftir ábendingu notanda: `HOLD_AFTER_BURST_MS` í `WinnerRevealCard.tsx` lækkað úr `2000` í `1500` — bara lokabiðin eftir að ljósgeislarnir eru að fullu dofnaðir er stytt, sjálf snúnings/springu-hreyfingin er óbreytt. Heildartími fyrir sjálfvirka framvindu fer úr ~5,6 sek í ~5,1 sek.

### Staða — útfært (bakgrunnstónlist mýkist líka niður/upp í hamborgara-valmyndinni)
Ábending frá notanda: tónlistin ætti að fade-a niður þegar hamborgara-valmyndin opnast og upp aftur þegar hún lokast — auk staðfestingar á að Round Result ↔ Winner reveal ↔ tilnefningar mýkingin (sem var þegar til) virki rétt.
- **Endurhannað sem safn af „ástæðum til að þegja"** (`silenceReasons: Set<'phase' | 'winnerReveal' | 'menu'>` í `backgroundMusic.ts`) í stað staks flags — nauðsynlegt af því ástæðurnar geta skarast (t.d. valmyndin opnuð mitt í `submit`-fasa). Ein miðlæg `applyPlaybackState()` ákveður núna í eitt skipti hvort tónlist eigi að heyrast (`silenceReasons.size === 0 && ekki muted`) og mýkir þangað — kölluð eftir HVERJA breytingu á ástæðunum, mute-búðinni, eða nýju lagi. Þetta þýðir að ef valmyndinni er lokað á meðan fasinn sjálfur segir samt „þegi" (t.d. `submit`), helst tónlistin réttilega þögul í stað þess að ýtast ranglega í gang.
- **`setMenuOpen(open)`** (nýtt, exportað) — kallað úr nýju `useEffect` í `MenuOverlay.tsx` sem fylgist með núverandi `isOpen` state-inu.
- **Alvöru böggur fannst og lagaður í leiðinni**: `pickAndPlay()` (kjarninn í `enterLobby()`/`enterScoreboard()`) fór áður alltaf beint í spilun óháð `silenceReasons` — eftir endurhönnunina fer það núna í gegnum `applyPlaybackState()` eins og allt annað, sem afhjúpaði að `useBackgroundMusic` í `App.tsx` hreinsaði ALDREI `'phase'`-ástæðuna þegar farið var úr `submit`/`guess` yfir í `lobby`/`scoreboard` hóp — nýja lagið hlóðst inn en var þagað niður af gömlu, aldrei-hreinsuðu `phase`-ástæðunni. Lagað með því að kalla `resumePlaying()` (hreinsar `'phase'`) ALLTAF við að fara inn í `lobby`/`scoreboard` hópinn, ekki bara þegar hópurinn er óbreyttur.
- Staðfest með lifandi Playwright-prófun: opna/loka valmynd mýkir niður/upp rétt; að loka valmynd MEÐAN `submit`-fasi er í gangi heldur tónlistinni réttilega þögulli; Round Result → Winner reveal → tilnefningar mýkist rétt niður og upp aftur (staðfesti í leiðinni bugginn hér að ofan, sem hefði annars þaggað niður tónlistina varanlega eftir fyrstu umferð).
- **Frestað sér verkefni (nú útfært, sjá „Staða — útfært" undir Account > Stats-kaflanum sjálfum hér að ofan)**: „Account > Stats" ferils-tölfræðin (yfir ALLA leiki innskráðs notanda, þarf nýja varanlega skrifleið per reikning, alveg aðskilið frá `players/{playerId}` sem er bundið einu herbergi/leik) — `StatsPanel` í `AccountPanel.tsx` sagði áfram „coming soon" þangað til nú.

### Staða — útfært (Account > Stats — ferils-tölfræði yfir alla leiki)
- **Gagnalíkan**: nýtt `users/{uid}/careerStats` — algjörlega aðskilið frá `players/{playerId}`s room-sértæku uppsöfnuðu teljurunum (sem núllstillast við `startNewGame`). Inniheldur: `roundsPlayed`, `gamesPlayed`, `totalCorrectGuesses`, `totalGuessAttempts` (fyrir nákvæmnihlutfall), `totalOwnedSongCount`/`totalGuessedByOthersCount` (fyrir „hversu erfitt er að lesa þig"), `ratingGivenSum`/`ratingGivenCount` og `ratingReceivedSum`/`ratingReceivedCount` (tvær aðskildar meðaleinkunnir eins og beðið var um), `currentGuessStreak`/`longestGuessStreak`, og `titleCounts` (hversu oft hver af fimm titlunum + „Game Winner" hefur unnist).
- **Mikilvæg arkitektúr-uppgötvun**: það er engin leið að láta EITT tæki skrifa uppsafnaða tölfræði fyrir ALLA spilara í herberginu (eins og `applyRoundScoresIfNeeded` gerir fyrir room-sértæku teljarana) — engar Cloud Functions eru í þessu verkefni, og Firebase-reglurnar geta bara heimilað skrif fyrir þann `uid` sem er í alvöru innskráður á því tæki sem sendir skrifið. Þess í stað foldar HVERT innskráð tæki sína EIGIN account-tölfræði sjálft, kallað úr `returnToLobby()` (`gameStore.ts`s nýja `applyCareerStatsIfNeeded()`) — sama kall-staður og allir spilarar nota nú þegar, bæði mitt í leik og í leikslok.
- **Fundinn og lagaður raunverulegur böggur í eigin prófun sama kvöld**: `returnToLobby()` er ekki varið gegn því að vera kallað aftur eftir að umferð/leikur er þegar búinn (t.d. „til baka" í vafra á gamla Results-skjáinn eftir að `finalizeRoundIfReady` er þegar búið að núllstilla og senda hópinn í Lobby) — ólíkt room-sértæka foldinu, sem er náttúrulega skaðlaust við endurtekið kall (umferðargögnin eru þá tóm, svo allar upphæðir reiknast 0), hefði endurtekið kall á `applyCareerStatsIfNeeded()` tvöfaldað `roundsPlayed`/`gamesPlayed`/`titleCounts` í alvörunni, af því þau lesa `players`-fylkið sem geymir gögn sem ALDREI tæmast milli umferða. Lagað með einfaldri vörn: fallið byrjar á `if (phase !== 'results') return` — ósvikið kall gerist alltaf meðan Results-skjárinn fyrir þessa umferð er ennþá uppi (`finalizeRoundIfReady` getur ekki verið búið að breyta phase, því það krefst þess að ÞETTA tæki sé sjálft þegar orðið `lobbyReady`, sem gerist ekki fyrr en rétt á eftir), en endurtekið/villt kall lendir alltaf á að herbergið er þegar farið í `'lobby'`.
- **Engin breyting þurfti á Firebase-reglunum**: staðfest með beinni prófun (skrifun í `users/{uid}/careerStats/*` gekk strax án `permission_denied`) — `.write`-reglan á `$uid` sjálfu (owner-only, sett upp fyrir `lists`) cascade-ar sjálfkrafa niður á hvaða nýja systurgrein sem er, nákvæmlega eins og Firebase's cascade-hegðun sem kom í ljós sem böggur annars staðar í þessum kafla.
- **`src/logic/scoring.ts`**: þrjú ný hrein föll — `countGuessAttempts`, `ratingsGivenStats` (spegilmynd af núverandi `ownSongRatingStats`, bara frá gefandans hlið), `guessSequenceForPlayer` (röð rétt/rangt fyrir giskin sem þessi spilari gerði, í spilunarröð — notað fyrir runu-útreikninginn).
- **`src/components/StatsPanel.tsx`** (nýtt, kom í staðinn fyrir „coming soon" stubbinn) — sama ein-skots-sóknarmynstur og `MyListsPanel.tsx` (`dbGet` við mount, engin lifandi tenging). Sýnir vinaleg „Play a full game while signed in..." skilaboð ef `gamesPlayed` er 0, annars alla töluna + titlana sem hafa unnist.
- Staðfest með beinni Playwright-prófun (2 umferðir, einn innskráður + einn nafnlaus spilari): réttar tölur í `users/{uid}/careerStats` eftir umferð 1 OG eftir leikslok (umferð 2), nafnlaus spilari fær ENGA skrifun, endurtekið `returnToLobby()`-kall breytir engu (staðfestir `phase`-vörnina að ofan), og Stats-flipinn í UI-inu sýnir nákvæmlega sömu tölur og REST-lesturinn.

### Staða — útfært (verðlaunaspjöld skipt út fyrir hönnuð badge-myndir)
Notandi bjó til `public/badges/` með sex fullbúnum JPG-spjöldum (eitt per titil + „Round Winner" fyrir heildarsigurvegarann) — hvert þeirra er nú þegar heil hönnuð eining (litaður rammi, tákn, titill OG undirtexti bakað inn í myndina sjálfa), ekki bara hrátt tákn. `AwardCard.tsx` skipt algjörlega út: gömlu innfelldu SVG-táknin (og eyðubrún/titil/undirtexti sem appið teiknaði sjálft ofan á þau) eru farin — `AwardCard` sýnir núna bara viðeigandi badge-mynd (`BADGE_IMAGE`-uppfletting eftir `AwardIconKind`, sama munstur og `WINNER_SOUND_FILES` í `winnerFanfare.ts`) plús nafn sigurvegarans/sigurvegaranna fyrir neðan — það eina sem myndirnar geta ekki innihaldið sjálfar. `title`/`subtitle` proppin haldast á `AwardCardProps` (kallendur senda þau enn) en eru ekki lengur teiknuð — hefði bara verið endurtekning á öðruvísi orðuðum texta sem myndin sjálf sýnir nú þegar.
- **„Round Winner" badge-inn** notaður fyrir `'overall-winner'` — af því `WinnerRevealCard` vefur `AwardCard` almennt (ekki sértækt fyrir gamla SVG-táknið), fær nýja myndin sjálfkrafa sömu spuna+ljósgeisla-hreyfingu og áður án nokkurrar viðbótarvinnu.
- **Þekkt málamiðlun**: JPG-skrárnar hafa ógegnsæjan, nær-svartan bakgrunn utan um sinn eigin ávala ramma (ekkert alfa-gagnsæi) — `overflow-hidden rounded-2xl` á umgjörðinni mýkir ferköntuðu ytri hornin, og í myrkva-þema blandast þetta óaðfinnanlega við restina af appinu. Í ljósa-þema sést spjaldið sem dökkur ferhyrningur á ljósum bakgrunni — læsilegt en sjónrænt ekki fullkomlega samræmt. Ekki lagað (þyrfti gegnsæjar PNG-myndir í staðinn), flaggað fyrir notanda til að meta.
- `music_mind_reader_badges_all.jpg` (samsett yfirlitsmynd sem notandi deildi til viðmiðunar, sýnir öll sex spjöldin saman) er vísvitandi EKKI hluti af `public/` í git-inu — appið notar hana aldrei, sama regla og 13MB hljóðskráin sem var skilin eftir ónotuð í „Leik-lokaflæði" kaflanum.
- Staðfest með lifandi Playwright-prófun: Winner reveal sýnir nýja „Round Winner" spjaldið með fullri hreyfingu; sameinaði tilnefninga+tölfræði-skjárinn (sjá næst) sýnir hvert badge rétt með nafni undir; bæði þemu skoðuð.
- **Uppfært**: notandi endurnefndi „Round Winner" í **„Game Winner"** (réttara heiti — spjaldið er fyrir HEILDARSIGURVEGARA leiksins, ekki bara umferðar) og lagaði undirtextann í leiðinni („Highest combined score across all rounds."), auk þess að fínpússa **Musical Criminal** badge-ið („Guilty of the lowest-rated song."). Bæði skil sem ný skráarnöfn (`game-winner-card-v3-corrected.png`, `musical-criminal-v3.png`, PNG núna í stað JPG) — `BADGE_IMAGE`-uppflettingin í `AwardCard.tsx` uppfærð til að vísa á þau, gömlu skrárnar (`round_winner.jpg`/`musical_criminal.jpg`) fjarlægðar. Staðfest með lifandi prófun: Winner reveal sýnir „GAME WINNER" með fullri hreyfingu, Musical Criminal birtist rétt í tilnefningaþokknum.


### Staða — útfært (orðalagsfjölbreytni + skýringarlínur á leiktölfræði-spjaldinu)
- **Grunnlínurnar tvær** (`bestGuesserOfYou`/`yourBestGuess` í `GameStatsCard.tsx`) fá núna eina af þremur orðalags-útgáfum hvor, valið af handahófi — ekki lengur alltaf sömu tvær setningarnar. Valið gerist EINU SINNI per mount (`useState`-löt frumstilling, ekki bein `Math.random()` í render-hlutanum), svo orðalagið stekkur ekki milli útgáfa ef eitthvað annað veldur endurteikningu á meðan spjaldið er uppi.
- **Skýringarlína undir hverjum af „Til viðbótar"-punktunum þremur** (hardestToRead/mostInSyncPair/topOverallGuesser): hver punktur er núna FYRIRSÖGN + minni SKÝRINGARLÍNA fyrir neðan (`text-xs text-text-secondary`), sama taktur og badge-myndirnar hér að ofan (titill + undirtexti) — t.d. „Carol — Hardest to Read" / „Nobody guessed Carol's song correctly all night."
- Staðfest með lifandi Playwright-prófun (3 spilarar, handhannað svo öll fimm línurnar ættu við samtímis): allar fimm birtust réttar, orðalagsvalið kom fram í reynd (mismunandi setning valin milli keyrslna), fyrirsögn+skýringarlína birtist rétt fyrir öll þrjú „til viðbótar" atriðin.

## Bakgrunnshljóð eftir fösum leiksins (viðbót við CLAUDE.md)

### Af hverju
Audio cues gefa leikmönnum skýrari tilfinningu fyrir framvindu leiksins — hvenær er verið að bíða/skipuleggja, hvenær á að einbeita sér að hlustun, og hvenær má slaka á og skoða úrslit.

### Hvenær hljóð/þögn
- **Lobby / Game Setup** — bakgrunnstónlist (lúppa).
- **Verið að velja lag / hlusta á lög (Now Playing)** — EKKERT bakgrunnshljóð. Tónlist leiksins sjálf (YouTube-lagið sem er í gangi) á sviðið óskipt.
- **Eftir Winner-spjaldið**, meðan fólk er að skoða tilnefningar/leiktölfræði/úrslit — bakgrunnstónlist byrjar aftur.
- **Þegar allir eru komnir aftur í lobby** — tónlist byrjar upp á nýtt, en ekki endilega sama lag og áður. Slembivalið úr safninu í hvert sinn.

### Tæknileg staðsetning — Firebase Storage, ekki Realtime Database
Realtime Database (sem allt annað í leiknum notar í dag — players/phase/categories o.s.frv.) hentar ekki fyrir hljóðskrár, það er JSON-tré hannað fyrir smáan skipulagðan texta/tölur. Hljóðskrár eiga heima í **Firebase Cloud Storage** — sér þjónusta innan sama Firebase-verkefnis, hönnuð fyrir svona skráageymslu, tengist jafn einfaldlega og Realtime DB gerir í dag.

### Stærð og kostnaður
Á ókeypis Spark-áætluninni: 5 GB heildargeymsla, 1 GB flutningur á dag (~30 GB/mánuði), 20.000 upphal og 50.000 niðurhal á dag. Fyrir örfáar stuttar lúppur (1-3 MB hver skrá) er heildargeymslan hverfandi hlutfall af þakinu — dags-flutningsþakið er raunhæfari takmörkunin, en dugar samt fyrir mörg hundruð leiki á dag frítt. Blaze greiðsluáætlunin tekur við sjálfkrafa eftir það á lágu verði (~$0,026/GB geymt, ~$0,12/GB flutt umfram þakið).

Ábending: láta tækið **cache-a** skrárnar staðbundið (browser cache/IndexedDB) eftir fyrsta niðurhal, svo sami leikmaður sæki sömu tónlistarskrá ekki aftur í hverjum leik — lækkar raunverulega notkun verulega eftir því sem fólk spilar meira.

### Réttindi á tónlistinni
Ólíkt lögunum sem leikmenn velja sjálfir (koma frá YouTube, hýst og dreift af þeim, ekki af okkur), er bakgrunnstónlistin skrá sem VIÐ sjálf hýsum og dreifum beint úr Firebase Storage — það þarf raunverulegt, staðfest leyfi fyrir hana.

- **Pixabay Music** — má nota frítt, án þess að geta höfundar, svo lengi sem lagið er notað sem hluti af stærra verki (leiknum) en ekki endurselt/endurdreift eitt og sér sem hrá skrá ("standalone"). Einfaldasti og öruggasti kosturinn miðað við núverandi athugun.
- **Epidemic Sound** — ódýrasta áskriftin (Personal/Creator) DUGAR EKKI, hún nær bara yfir efni á YouTube/samfélagsmiðlum. Þyrfti Commercial/Pro/Business áskrift fyrir notkun inni í seldri/auglýsingafjármagnaðri vöru. Óljóst úr þeirra eigin efni hvað gerist við tónlist sem þegar er bökuð inn í útgefna vöru ef áskrift er sögð upp seinna — fá skriflegt svar beint frá þeim áður en reitt er á þetta til lengdar.
- **Öruggasti kosturinn til lengri tíma**: tónlist með ótímabundnu/kaup-einu-sinni leyfi (t.d. Pixabay, eða keypt buyout-leyfi) frekar en viðvarandi áskriftarþjónustu, fyrir föst bakgrunnslög sem verða varanlega bökuð inn í appið.
- Gott að vista skjáskot/heimild af leyfisskilmálum og nákvæmlega hvaða lag var sótt hvenær, til að eiga sönnun ef spurt er seinna.

### Mute-hnappur í valmyndinni
Staðsettur í hamborgara-valmyndinni, rétt undir light/dark theme-takkanum — sama svæði, sama eðli (persónuleg tækjastilling, ekki leikjaástand sem þarf að samstillast milli leikmanna).

- Slekkur/kveikir á bakgrunnstónlistinni sem er lýst hér að ofan (ekki á tónlist leiksins sjálfs sem kemur frá YouTube — það er sér mál).
- Táknmynd/staða breytist eftir því hvort kveikt eða slökkt er (t.d. hátalari vs. hátalari-með-striki), sama mynstur og theme-takkinn notar fyrir sína tvo stöðu.
- Vistast staðbundið á tækinu (t.d. localStorage), rétt eins og þema-valið er líklega vistað í dag — persónuleg stilling sem á að muna sig milli heimsókna, ekki eitthvað sem þarf að fara í gegnum Firebase.
- Opið: á takkinn bara að ná yfir bakgrunnstónlistina eins og hún er hér lýst, eða á hann líka að ná yfir hljóðbrellur/effects sem gætu bæst við seinna (t.d. í Winner reveal-animationinu)? Einfaldast er að hafa þetta einn allsherjar "Music/Sound"-takki í byrjun, en vert að ákveða áður en fleiri hljóðheimildir bætast við.

### Næstu skref / opið
- Velja endanlegan tónlistarbanka (Pixabay einfaldast miðað við ofangreint, nema annað komi í ljós).
- Ákveða fjölda lúppa sem slembivalið er úr fyrir hvern fasa.
- Ákveða umfang mute-takkans (sjá að ofan).

### Staða — útfært
Bæði opnu spurningarnar hér að ofan eru útkljáðar: mute-takkinn nær EINGÖNGU yfir bakgrunnstónlistina (ekki hljóðbrellur eins og Winner reveal-fagnaðarlætin — sér ákvörðun, staðfest af notanda), og sami 6-laga pottur er notaður fyrir öll fösin sem fá tónlist (engin sérstök skipting eftir fasa).

- **Firebase Storage sett upp**: verkefnið uppfært í Blaze (nauðsynlegt fyrir Storage, jafnvel þó notkun haldist innan frí-magnsins), $1 fjárhags-viðvörun sett (bara tölvupóstur, engin hörð takmörkun), sex `.mp3` lúppur (Pixabay) hlaðið upp í rót geymslunnar (engin undirmappa). Reglur (`allow read: if true; allow write: if false;` fyrir öll slóðir) birtar — sama helgisiði og allar aðrar reglubreytingar (birt, staðfest með beinni prófun).
- **`src/logic/backgroundMusic.ts`** (nýtt) — spegilmynd af `winnerFanfare.ts`s stíl: skrárnöfnin handskráð (`BACKGROUND_MUSIC_FILES`), niðurhals-slóðir sóttar með `getDownloadURL()` (ekki hörð HTTPS-slóð — lifir af ef skrá er endurhlaðin með nýju tóki), forsóttar strax við module-hleðslu (ekki löt) svo bilið milli smells og fyrstu spilunar sé sem styst fyrir vafra-sjálfvirknireglur. Eitt sameiginlegt `HTMLAudioElement` (aldrei í DOM — þarf það ekki), sama `setInterval`-þrepa hljóðstyrks-mýking og `NowPlayingPlayer.tsx`s `fadeVolume` notar nú þegar (bara á 0–1 skalanum í stað YouTube's 0–100).
- **Fasa-drifin stjórn** (`useBackgroundMusic` í `App.tsx`, alltaf mounted eins og `useFinalizeRoundWatcher`): `lobby`/`setup`/`results` spila (`lobby` sérstaklega stokkar upp nýju handahófsvöldu lagi — sama „aldrei endurvelja það sem er þegar í gangi" regla og Random-takkinn á flokkavalinu notar), `submit`/`guess` þagna, ekkert herbergi = engin tónlist yfir höfuð.
- **Winner reveal-undantekningin**: `WinnerRevealCard.tsx`s núverandi mount/cleanup-effect (þar sem `playWinnerCheer()`/`stopCheer()` eru nú þegar kölluð) fékk tvö ný köll (`pauseForWinnerReveal()`/`resumeAfterWinnerReveal()`) beint við hliðina — hrein viðbót, engin ný samstillt staða þurfti (`finalStep` er staðbundið UI-state í `06-Results.tsx`, aldrei hluti af `phase`).
- **Undirbúningur fyrir sjálfvirka spilun** (`primeBackgroundMusic()`): kallað samstundis úr alvöru smellum („Create Game" í `01-CreateJoin.tsx`, „join" í `01b-JoinGame.tsx`) — sama mynstur og `primeWinnerFanfare()`.
- **`src/state/musicStore.ts`** (nýtt) — nákvæm spegilmynd af `themeStore.ts`: `muted`-boolean, vistað í `localStorage` (`mmr_music_muted`). `backgroundMusic.ts` gerist áskrifandi að þessari búð beint svo mute-takkinn hafi tafarlaus áhrif (mýkir núverandi lag niður/upp í stað þess að bíða eftir næstu fasabreytingu).
- **Mute-takki** (`MenuOverlay.tsx`, `MusicMuteControl`) — beint fyrir neðan `ThemeModeControl`, einn hnappur (🔊/🔇 + „Music on"/„Music off") frekar en tveggja-valkosta hópur, enda er þetta einfalt á/af, ekki val úr tveimur nöfnum.
- Staðfest með lifandi Playwright-prófun (tveir spilarar, alvöru UI-smellir fyrir Create Game/mute-takkann): rétt hljóðstyrk/paused staða skoðuð með `window.__mmrBackgroundAudio` DEV-krók (sama mynstur og `window.__mmrPlayer`) á HVERJU fasaskrefi — spilun í lobby/setup, mýking niður í submit/guess, mýking upp aftur í results, pása nákvæmlega á meðan Winner reveal-spjaldið er uppi, mýking upp aftur í tilnefningum, og staðfest að lagið skiptist raunverulega (annað `src`) þegar hópurinn kemur aftur í lobby. Mute-takkinn prófaður sér: mýkir niður í 0 + pásar á smell, mýkir upp aftur við afmute. Sjálf hljóðgæðin/blandan við afspilun er huglægt mat sem þarf lifandi hlustun frá notanda, sama fyrirvari og gilti um Winner reveal-hljóðin.

### Staða — útfært (hljóðstyrks-stilling eftir lifandi hlustun + böggur fannst)
- **Hljóðstyrkur lækkaður fjórum sinnum** eftir endurgjöf notanda á meðan á alvöru spilun stóð: full styrkur → 0.35 („allt of hátt") → 0.12 → 0.1 → **0.08** (núverandi, `MAX_VOLUME` í `backgroundMusic.ts`).
- **Per-laga leiðrétting** (`VOLUME_MULTIPLIER`): „The Mountain – Retro Game" var áberandi hærra en hin lögin (Pixabay-lögin koma frá ólíkum höfundum, ekki hljóðstyrks-samræmd sín á milli) — fékk `0.5` margföldunarstuðul ofan á `MAX_VOLUME`, þ.e. helmingi lægra en hin. `targetVolume()` les núna `currentFile` til að fletta upp margfaldara, sjálfgefið `1` (engin breyting) fyrir öll ónefnd lög.
- **Alvöru böggur fannst og lagaður**: notandi tók eftir að bara ~3 af 6 lögum heyrðust nokkurn tímann eftir margar (~20) leiki. Rótin: `vadim_makes_sound_quiz-...` (undirstrik) í handskráða listanum passaði EKKI við alvöru skráarnafnið í Storage-fötunni, sem er `vadim_makes_sound-quiz-...` (bandstrik) — staðfest með beinni REST-fyrirspurn á `firebasestorage.googleapis.com`s lista-API (`GET /v0/b/{bucket}/o`) sem sýndi nákvæmu skráarnöfnin. Þetta eina rangstafaða nafn skilaði 404 í hvert sinn sem það var valið af handahófi, sem `enterLobby()`s `try/catch` gleypti hljóðalaust (rétt hönnun — tónlist á aldrei að geta brotið leikinn — en falda þar með bilunina þar til notandi tók eftir mynstrinu sjálfur). Lagað með því að leiðrétta stafsetninguna í `BACKGROUND_MUSIC_FILES`.

### Staða — útfært (tónlist bara hjá host — nema í fjarspilun)
Ábending frá notanda: ef allir eru saman í sama herbergi og HVERT tæki spilar sína eigin slembivöldu bakgrunnstónlist óháð hvort öðru, verður útkoman margar ósamstilltar tónlistarlínur ofan í hvor aðra úr mismunandi símahátölurum — ekki það sem til stóð. Lausnin: tónlist er núna bundin við HOST-tækið eitt í venjulegri spilun (allir í sama herbergi, host-síminn er nógu hátt til að heyrast), en um leið og fjarspilun (`remotePlayEnabled`, sjá „Textaspjall fyrir fjarspilun" kaflann) er kveikt, fá ÖLL tæki sína eigin tónlist — enda er þá einhver ekki í sama rými og þarf sinn eigin hátalara — og geta samt mute-að sig sjálf með takkanum sem er þegar til.
- **`useBackgroundMusic` í `App.tsx`**: nýtt `eligible = isHost || remotePlayEnabled` skilyrði bætt við hlið fasa-rökréttarinnar. Óhæft tæki (ekki host, fjarspilun slökkt) keyrir ALDREI `enterLobby()`/`resumePlaying()` — ekkert `<audio>`-element er einu sinni búið til hjá því. „Nýbyrjun"-rökréttin sem áður bara náði yfir „ný stofa" er núna líka virkjuð þegar tæki verður HÆFT í fyrsta sinn (fjarspilun kveikt á meðan einhver er í `setup`/`results`) — sami háttur og fersk stofa fær sitt fyrsta lag.
- Staðfest með lifandi Playwright-prófun (host + gestur): gestur fær ALDREI `<audio>`-element á meðan fjarspilun er slökkt; um leið og host kveikir á fjarspilun byrjar tónlist samstundis hjá gestinum (rétt lag + rétt hljóðstyrkur, þ.m.t. per-laga leiðréttingin); slökkt aftur á fjarspilun → tónlist gestsins mýkist niður og stoppar; host-tækið algjörlega ósnert allan tímann.

### Staða — útfært (tvö aðskilin lagasöfn: Lobby og Scorboard)
Notandi endurskipulagði `public`-fötuna í Storage í tvær möppur: **`Lobby/`** (þrjú lög, notuð fyrir lobby+setup) og **`Scorboard/`** (tvö NÝ lög — `gr0za-upbeat-upbeat-music-596488.mp3`, `sonican-quiz-background-loop-thinking-news-275636.mp3` — notuð sérstaklega meðan fólk er að skoða stig/tölfræði). Í leiðinni fækkaði Lobby-safninu líka úr 6 í 3 lög (`aurectheme-cocktail-jazz`/`andriih-funny-funny-music`/`vadim_makes_sound-quiz...` tekin út).

- **Tvö aðskilin söfn** (`backgroundMusic.ts`): `LOBBY_MUSIC_FILES`/`SCOREBOARD_MUSIC_FILES` (bæði með `Lobby/`/`Scorboard/` forskeyti í skráarnöfnunum sjálfum, enda er það alvöru slóðin í Storage núna). Sameiginlegt `pickAndPlay(files)` hjálparfall (var `enterLobby()` beint áður) tekur núna við fylkinu sem á að velja úr — `enterLobby()`/nýtt `enterScoreboard()` eru þunnar sérhæfingar ofan á það.
- **„Hópur" (group) í stað hrárrar fasa-rökréttar** (`useBackgroundMusic` í `App.tsx`): `musicGroupForPhase()` flokkar hverja fasa í `'lobby'` (lobby+setup), `'scoreboard'` (results) eða `'silent'` (submit+guess). Nýtt lag er BARA valið þegar HÓPURINN sjálfur breytist (t.d. silent→lobby, eða lobby→scoreboard) — að fara á milli lobby og setup (sami hópur) heldur bara áfram sama laginu í stað þess að stokka upp á nýtt, ólíkt því sem gerðist áður þegar hvert „ný lobby" tilvik alltaf endurvaldi.
- **Aukalagfæring fannst í leiðinni**: mute-áskriftin (`useMusicStore.subscribe`) notaði áður `MAX_VOLUME` beint í stað `targetVolume()` þegar kveikt var aftur á hljóði — þýddi að lag með per-laga afslátt (t.d. „The Mountain") hefði stokkið í FULLAN `MAX_VOLUME` í stað síns eigin lægri marks við afmute. Lagað til að nota `targetVolume()` alls staðar.
- Staðfest með lifandi Playwright-prófun: lobby+setup halda sama lagi (Lobby-safn); submit/guess þagna eðlilega; results skiptir yfir í Scorboard-safn með nýju lagi og réttum hljóðstyrk. Engin breyting þurfti á Storage-reglum (`{allPaths=**}` nær yfir undirmöppur nú þegar).

### Staða — útfært (+ takkinn virkjaður á eigin lagi líka)
Upprunalega ákvörðunin um að fela + takkann á eigin lagi („Notendaaðgangur..." kaflinn: „netagagnslaust að bjarga eigin lagi til sjálfs sín") stóðst ekki í reynd — notandi getur vel viljað eiga sitt eigið val vistað fyrir næsta skipti. `SaveSongButton` sjálft þurfti enga breytingu (var þegar algjörlega óháð eignarhaldi laga); `!isOwnSong` skilyrðið sem faldi hnappinn var fjarlægt á báðum stöðum í `05-GuessAndRate.tsx` (mitt í umferð og í yfirlits-breytingarskjánum). Staðfest með lifandi prófun: + birtist núna á eigin lagi, vistun virkar eins og fyrir hvert annað lag.

## Swipe-fítus fyrir spjalda-/lagavafur (viðbót við CLAUDE.md)

### Af hverju
Eftir ábendingu notanda: að fletta í gegnum tilnefningaspjöldin (badges) eða vafra fram/til baka milli laga til að breyta giski/einkunn ætti líka að taka við SWIPE-bendingu (touch), ekki bara Prev/Next-takkana — eðlilegri á síma, sem er aðal-tækið sem leikurinn er spilaður á. Þetta er viðsnúningur á fyrri ákvörðun (`FinalScoretableCards.tsx` sagði áður beinlínis „no swipe gesture ... deliberately, per the host: just the cards") — notandi endurskoðaði það eftir að hafa prófað appið meira.

### Staða — útfært
- **`src/logic/useSwipeNavigation.ts`** (nýtt) — lítil endurnýtanleg hook-fall, hrein `touchstart`/`touchend` `clientX`/`clientY` mæling (ekkert utanaðkomandi bókasafn, í takt við „lágmarks-dependencies" andann sem restin af appinu fylgir). Sveifla til vinstri = next (sama átt og að fletta myndum), til hægri = previous. Lágmarks-fjarlægð (`MIN_SWIPE_DISTANCE_PX = 50`) og hámarks-lóðrétt-drift (`MAX_VERTICAL_DRIFT_PX = 60`) sía burt venjulegt skrun/klapp svo það kallist ekki óvart sem sveifla.
- **Hrein viðbót, engin ný takmörkun**: `onNext`/`onPrevious` sem eru gefin inn eru nákvæmlega sömu föllin og Prev/Next-takkarnir kalla nú þegar (`goPrev`/`goNext` í `05-GuessAndRate.tsx`, `setIndex` í `FinalScoretableCards.tsx`) — öll núverandi endamörk/„clamping"-rökfræði (t.d. má ekki fara lengra en hópurinn er kominn) gildir því sjálfkrafa fyrir sveiflur líka, ókeypis.
- **`FinalScoretableCards.tsx`**: `<AwardCard>` vafið í `<div {...swipeHandlers}>`. Gamla athugasemdin um „ekkert swipe, samkvæmt ákvörðun hosts" fjarlægð/uppfærð.
- **`05-GuessAndRate.tsx`**: sami `swipeHandlers` (einn `useSwipeNavigation(goNext, goPrev)`-kall, endurnýtt á báðum stöðum sem `SongCard` er teiknað — mitt í umferð og í yfirlits-breytingarskjánum) settur á `SongCard`s umlykjandi `<div>`.
  - **Villa fannst og lagað í leiðinni**: `useSwipeNavigation`-kallið (og `goPrev`/`goNext`/`maxReachableIndex` sem það notar) þurfti að flytjast OFAR í component-fallið, upp fyrir núverandi snemmbúna `if (!localPlayerId || songs.length === 0) return (...)` — annars hefði React Hooks-reglan verið brotin (hook kallað eftir skilyrtri endurkomu, sem breytir röð hook-kalla milli teikninga). Ekkert af því sem `goPrev`/`goNext`/`maxReachableIndex` nota (`viewIndex`, `setViewIndex`, `clearReturnToOverview`, `roundPlaythroughDone`, `currentSongIndex`, `songs.length`) þurfti sjálft á `song`-breytunni (sem ÞARF að hafa staðist þá athugun) að halda, svo flutningurinn var öruggur.
- Staðfest með lifandi Playwright-prófun (raunveruleg `TouchEvent`/`Touch`-hlutbjörgun send beint á DOM-hnútinn, ekki bara hook-rökfræðin ein sér): sveifla til vinstri á lagaspjaldi færir `viewIndex` áfram (virt sömu endamörk og Next-takkinn), sveifla til hægri til baka; sveifla til vinstri á tilnefningaspjaldi færir virka punktinn (dot) áfram, til hægri til baka.

### Staða — útfært (Prev/Next-takkarnir í lagavafrinum teknir alveg út — komnir í punkta, sama mynstur og badge-stokkurinn)
Eftir að sveiflan var komin inn benti notandi á að Prev/Next-takkarnir í `05-GuessAndRate.tsx` (báðum stöðum — mitt í umferð og yfirlits-breytingarskjánum) tækju upp pláss sem er ekki lengur nauðsynlegt, og stakk upp á að endurnýta punkta-kerfið sem er þegar undir badge-spjöldunum í staðinn. Spurt og staðfest: punktarnir eiga að KOMA ALGJÖRLEGA Í STAÐINN fyrir takkana (ekki bara „X/Y"-textann), sama og `FinalScoretableCards.tsx` gerir.
- Nýtt `goToIndex(i)` í `05-GuessAndRate.tsx` (við hliðina á `goPrev`/`goNext`) — sama endamarks-vörn og `goNext` (hunsar kall ef `i > maxReachableIndex`), annars `clearReturnToOverview()` + `setViewIndex(i)`.
- Ein sameiginleg `songDots` JSX-breyta (reiknuð einu sinni per teikningu, notuð á báðum stöðum sem gamla takka-blokkin var) — einn punktur á hvert lag í `songs`, `bg-primary` fyrir `viewIndex`, annars `bg-border-strong` (eða daufari `bg-border-strong/30` + `disabled` fyrir lög umfram `maxReachableIndex`, nákvæmlega sama takmörkun og gamli Next-takkinn hafði). `flex-wrap` notað (ólíkt `FinalScoretableCards`s föstu ~6 spjöldum getur `songs.length` orðið stærra en passar á eina línu á síma).
- Sjálf „X/Y"-talan er alveg farin — punktarnir sjálfir sýna stöðuna sjónrænt.
- Sveiflan (næsti kafli hér að ofan) er algjörlega óbreytt og virkar áfram samhliða punktunum — hvorugt kerfið truflar hitt.
- Staðfest með lifandi Playwright-prófun (tvö aðskilin próf: mitt í umferð OG yfirlits-breytingarskjárinn): „← Previous"/„Next →" textinn er hvergi lengur til; réttur punktafjöldi birtist; punktur umfram `maxReachableIndex` er `disabled` og að smella á hann breytir engu; smellur á virkan/nálgast punkt hoppar rétt; sveifla til hægri/vinstri hreyfir punktinn til samræmis í báðar áttir eftir að punkti var smellt á.

### Staða — útfært (sveiflan endurgerð sem alvöru drag-vagn — næsta spjald byrjar að gægjast strax, ekki bara stökk við lok snertingar)
Eftir ábendingu notanda (skjáskot af lagavafranum): gamla `useSwipeNavigation`-útgáfan mældi bara ræsi- og enda-punkt snertingarinnar (`touchstart`/`touchend`) og ákvað EFTIR Á hvort sveifla hefði átt sér stað — fingurinn hreyfði spjaldið ALDREI sjónrænt á meðan á sveiflunni stóð, bara harður „stökk" í næsta/fyrra lag um leið og sleppt var. Notandi bað um mýkra, „lifandi" viðbragð — að næsta spjald byrji að sjást strax og maður byrjar að draga.

- **`src/components/SwipeCarousel.tsx`** (nýtt, kom í staðinn fyrir `useSwipeNavigation.ts` sem er nú fjarlægð) — alvöru þriggja-dálka „vagn" (fyrra/núverandi/næsta spjald hlið við hlið í einni `flex`-röð, `overflow-hidden` gámur utan um), sem fylgir fingrinum 1:1 í `touchmove` (`transform: translateX(-width + dragPx)`) í stað þess að bíða eftir `touchend` til að gera neitt sjónrænt. Þökk sé þessu SÉST næsta/fyrra spjald raunverulega gægjast inn um leið og dregið er, nákvæmlega umbeðið.
  - **Ásaxlás** (axis lock): fyrstu ~10px hreyfingar ákveða hvort þetta er lárétt sveifla eða lóðrétt skrun (borið saman `|dx|` við `|dy|`) — lóðrétt hreyfing sleppir taki alveg (`draggingRef.current = false`) svo síðuskrun heldur áfram að virka eðlilega, betri/nákvæmari aðferð en gamla fasta `MAX_VERTICAL_DRIFT_PX`-mörkin sem `useSwipeNavigation` notaði.
  - **Mörk virt sjónrænt, ekki bara í rökfræði**: `canGoPrev`/`canGoNext` stjórna bæði hvort `renderPrev`/`renderNext` er yfirhöfuð kallað (aldrei ef ekki leyft — kemur í veg fyrir að gægjast á ólæst/ófundið efni, t.d. næsta lag sem er ekki komið að enn í umferð) OG hversu langt er hægt að draga í þá átt (`BLOCKED_RESISTANCE = 0.3`, hert þak `width * 0.4`) — smá „gefur eftir" tilfinning frekar en að frjósa alveg, en ALDREI nóg til að klára sveifluna í þá átt.
  - **Staðfesting við sleppingu**: framhjá `MIN_SWIPE_DISTANCE_PX` (50, óbreytt frá `useSwipeNavigation`) klárar CSS-transition-ið alla leið út (`translateX` í heilan `width` til viðbótar) — SJÁLF vísitalan (`viewIndex`/`index`) breytist ekki fyrr en ÞEIRRI hreyfingu er lokið (`resolveSettle`), svo nýja innihaldið er þegar á réttum stað þegar það birtist, ekkert „flökt". Óklárað (undir mörkum) → sama transition-ið en til baka í miðju, ekkert breytist.
  - **Alvöru böggur fannst í PEIRRI, lifandi Playwright-prófun sem staðfesti þetta** (ekki fræðileg athugun): þegar sveifla lenti á mörkum (t.d. reynt að draga lengra en `maxReachableIndex` leyfir) og „gaf eftir" svo skoppaði til baka í NÁKVÆMLEGA sama `transform`-gildi og fyrir sveifluna, kom í ljós að vafrinn (staðfest í höfuðlausum Chromium, endurtekið) skilar sér EKKI alltaf `transitionend`-atburði fyrir svona hreyfingu — líklega af því vafrinn ákveður að engin raunveruleg sjónræn breyting hafi átt sér stað þess virði að tilkynna. Þetta skildi component-ið eftir FAST í `settling: true` ástandi til frambúðar (því `onTouchStart` neitar að byrja nýja sveiflu á meðan `settling` er satt) — EIN mörk-sveifla og allar sveiflur eftir það hættu einfaldlega að svara. Lagað með `setTimeout`-öryggisneti (`SNAP_TRANSITION_MS + 60`) sem leysir sömu `resolveSettle()`-rökfræðina óháð því hvort `transitionend` skilar sér — hvort heldur kemur fyrst „vinnur", varið af `settledRef` svo endurtekið kall geri ekkert.
- **`05-GuessAndRate.tsx`**: `songCarousel` (ein sameiginleg `<SwipeCarousel>` skilgreining, notuð á báðum stöðum sem gamla `swipeHandlers`-blokkin var) — ný `songCardPropsFor(i)` hjálparfall reiknar `SongCard`-properties (þ.m.t. `needsAnswer` per lag) fyrir HVAÐA lag sem er, ekki bara það sem er í skoðun núna, því vagninn þarf fyrra/næsta spjald tilbúið til að gægjast. `canGoNext` er áfram takmarkað við `maxReachableIndex` (ekki bara `songs.length`), svo aldrei er hægt að gægjast á eða lenda á lagi sem er ekki komið að enn.
- **`FinalScoretableCards.tsx`**: sama mynstur, einfaldara (`cards[index-1]`/`cards[index+1]` beint, engin sérstök „reachable"-takmörkun þar fyrir utan fylkið sjálft).
- Staðfest með lifandi Playwright-prófun (báðir staðir, alvöru fjölþrepa `touchstart`→`touchmove`(oft)→`touchend` runur, ekki bara start/end eins og gömlu prófin): `transform`-gildi bókstaflega lesið OG staðfest breytt Á MEÐAN fingur er ennþá niðri (sannar gægjuna); mörk á báðum endum bæði í lagavafranum (`maxReachableIndex` OG upphaf) og badge-stokknum standast alveg (engin breyting, jafnvel við stóra sveiflu); óklárað sveifla undir mörkum skoppar til baka; ofangreindi `transitionend`-bögguriinn endurtekinn og staðfestur lagaður (margar sveiflur í röð, þ.m.t. margar mörk-sveiflur á eftir hvor annarri, hættu aldrei að svara eftir lagfæringuna).

### Staða — útfært (sama sveifla bætt við flokkavalið á Game Setup)
Eftir ábendingu notanda (skjáskot af flokkavalinu, sem er nú þegar síðuskipt með örvum + punktum, sama mynstur og hin tvö svæðin): sama `SwipeCarousel` bætt við `CategoryPicker.tsx`. Sjálf flokka-„síðan" (2x5-reitatafla af flokka-hnöppum) er núna `renderPageGrid(pageIndex)` — dregin út í fall svo vagninn geti teiknað fyrri/næstu síðu líka (þarf þau tilbúin til að gægjast). Bara VAFIÐ í `SwipeCarousel` þegar `totalPages > 1` — ein síðan er þar áfram bara teiknuð beint, engin ástæða til að bæta snerti-hlustendum við þegar ekkert er til að fletta í. Örvarnar/punktarnir eru algjörlega óbreyttir (sama röklegt og sjónrænt), virka áfram fyrir mús/lyklaborð nákvæmlega eins og áður — sveiflan er hrein viðbót ofan á, ekki staðgengill.
- Engin sérstök tækja-greining (sími vs. tölva) er, eða þarf að vera, til staðar: `touchstart`/`touchmove`/`touchend`-atburðir myndast einfaldlega aldrei af mús/lyklaborði, svo sveiflu-rökfræðin er sjálfkrafa alveg óvirk (og skaðlaus) á borðtölvu án nokkurrar skilyrtrar rökfræði fyrir því.
- Staðfest með lifandi Playwright-prófun: mörk á fyrstu síðu (right-drag, engin fyrri síða) breyta engu; sveifla til vinstri framhjá mörkum flettir áfram og sýnir raunverulegan gægjustíl (`transform` breytt á meðan fingur er niðri, staðfest með beinni lestri); óklárað sveifla skoppar til baka; gamla örin og punkta-takkinn virka bæði áfram óbreytt eftir breytinguna; sveifla alla leið á síðustu síðu og enn ein sveifla þar fram yfir breytir engu (mörk standast).

### Staða — útfært (tölva fær örvar aftur, sími fær bara punkta+sveiflu — sami greinarmunur á öllum þrem sveiflanlegu svæðunum)
Uppfærsla á ákvörðuninni beint fyrir ofan: notandi benti á að úr því hægt er að greina snertiskjá frá mús/lyklaborði (`(pointer: coarse)`, sjá næst), ætti tölva-notandi (sem hefur enga sveiflu-bendingu til að grípa til) að fá Prev/Next-örvarnar til baka, á meðan sími-notandi (sem hefur sveifluna) fær bara punkta — til að spara pláss á litla skjánum í stað þess að sýna bæði kerfin samtímis öllum. Þetta á við ALLA ÞRJÁ staðina sem nota `SwipeCarousel` (lagavafur, flokkaval, badge-stokkur), ekki bara einn.

- **`src/logic/useIsTouchDevice.ts`** (nýtt) — `useIsTouchDevice()` hook, byggt á `window.matchMedia('(pointer: coarse)')` (hlustar líka á `change`-atburði, t.d. ef ytri mús er tengd/aftengd). Vísvitandi EKKI byggt á `navigator.userAgent` — sá strengur er ósamræmdur milli vafra og auðvelt að falsa (t.d. iPad í „Request Desktop Site" ham). Ekki 100% óskeikult (snertiskjár-fartölva, eða spjaldtölva með mús, geta farið hvora leiðina sem er), en nákvæmt í praxís fyrir venjulegan síma-vs-borðtölvu greinarmun — og notað hér BARA fyrir sjónrænt UI-val (hvor stýring birtist), aldrei fyrir neitt sem hefur áhrif á sjálfa leikjaniðurstöðuna.
- **`05-GuessAndRate.tsx`**: `songDots` endurnefnt `songNavControls` — skilar núna annað hvort gömlu punktunum (`isTouchDevice`) EÐA endurvöktum „← Previous / X/Y / Next →" hnöppunum (upprunalega hönnunin frá því áður en punktarnir tóku þá alveg út) fyrir tölvu.
- **`CategoryPicker.tsx`**: sama örva+punkta-blokkin og áður (sjá næsta kafla að ofan) er núna skilyrt í staðinn fyrir alltaf-sýnileg — örvarnar (`!isTouchDevice`) og punktarnir (`isTouchDevice`) skiptast á, „X / Y" talan í miðjunni er áfram alltaf sýnileg fyrir bæði (kostar ekkert pláss, gagnlegt fyrir hvort tveggja).
- **`FinalScoretableCards.tsx`**: sama mynstur — punktar EÐA Prev/Next-hnappar, aldrei bæði samtímis.
- Staðfest með lifandi Playwright-prófun (tveir aðskildir vafra-samhengi: `devices['iPhone 13']` fyrir snertiskjá, venjulegt `newContext` án snertingar fyrir borðtölvu — `matchMedia('(pointer: coarse)')` staðfest `true`/`false` í hvoru samhengi): allir þrír staðir sýna ÖRVAR (0 punktar) á borðtölvu-samhenginu og PUNKTA (0 örvar) á síma-samhenginu, engin blöndun hvorugsstaðar.
### Staða — útfært (verðlaunaspjöldin sýna NÁNARI upplýsingar — hvaða lög/hverjir gáfu titilinn)
Eftir ábendingu notanda: „ef ég fæ Musical Criminal vil ég vita fyrir hvaða lag/lög". Hrá umferðargögn þurrkast út í hverri umferð, svo:
- **Nýtt `gameSongHistory/{roundIndex}__{songId}`** á herberginu (`GameSongRecord` í `types.ts`) — skrifað í `applyRoundScoresIfNeeded` (sama skref og `totalScore`): eigandi, titill/flytjandi/`youtubeTitle`, meðaleinkunn, fjöldi einkunna, `correctGuesserIds`. Núllstillt í `startNewGame`. Lykillinn inniheldur umferðarnúmer því sama `songId` endurtekur sig ef flokkur er spilaður tvisvar.
- **`src/logic/awardDetails.ts`** (`buildAwardDetails`) býr til smáblokk fyrir hvern sigurvegara: Musical Criminal/Best Taste — meðaleinkunn + lögin hans röðuð (lægst/hæst fyrst); Master of Disguise/Most Predictable — hve oft giskað var + „Guessed by A, B"/„Nobody guessed it" per lag; Music Mind Reader — lögin sem hann giskaði rétt á („X's song"); Game Winner — stig. Mest 5 línur, svo „+N more". `AwardCard` teiknar þetta undir nafninu (nafn sem fyrirsögn bara ef jafntefli).
- Leikir sem hófust fyrir þessa breytingu hafa enga sögu — spjöldin sýna þá bara samantektina, engar lag-línur.
- **Alvarlegur böggur fannst í leiðinni og lagaður:** krafa (claim) `applyRoundScoresIfNeeded` (og `applyCareerStatsIfNeeded`) setti `wonClaim = true` INNI Í `runTransaction`-fallinu — en Firebase keyrir það fall oft fyrst á staðbundnu cache-i (þar sem `roundScoresApplied` er enn `null`) og svo aftur með gildi þjónsins, svo flaggið varð satt á ÖLLUM tækjum og umferðin var lögð saman 3x (staðfest með rakningu: öll þrjú tækin „unnu"; Css fékk 28 stig í stað 18,5). Lagað: fallið skilar `undefined` (hættir við) ef þegar krafist, og `result.committed` er notað í stað flaggs. Staðfest: nákvæmlega eitt tæki vinnur hverja umferð, tölurnar passa við handreikning.
- Þekkt (bara í sjálfvirkum prófum): ef næsta umferð er hafin örfáum millisekúndum eftir að lobby opnast getur seint `finalizeRoundIfReady` frá öðru tæki núllstillt `selectedCategoryIds`/`songOrder` aftur. Ekki raunhæft fyrir fólk.

**„Short" endurnefnt „When Ready" (eftir ábendingu notanda):** `'auto'`-hamurinn þarf ekki að vera stuttur — ef fólk bíður með að svara getur allt lagið klárast — svo „Short" var villandi. UI-merkimiðinn í `02b-GameSetup.tsx` er núna „When Ready" (geymda gildið `'auto'` óbreytt, engin gagnabreyting). „Rating" var íhugað en hafnað, af því einkunn er gefin í öllum þremur hömunum.

## Uppsetjanlegt vefapp — PWA (viðbót við CLAUDE.md)
Eftir spurningu notanda um að gera MMR að appi: fyrsta skrefið er PWA (ókeypis, engin app-búð), ekki App Store/Google Play (Capacitor o.fl. — mögulegt seinna, sami kóði nýtist).
- `public/manifest.webmanifest` (nafn „Music Mind Reader", `short_name` „MMR", `display: standalone`, `start_url`/`scope` `/`, bakgrunns-/þemalitur `#010127` = `--mmr-bg` í dökku þema) + tengingar í `index.html` (`manifest`, `apple-touch-icon`, `theme-color`, `apple-mobile-web-app-*`).
- Tákn í `public/icons/` (192, 512, maskable 512 með merkið innan öryggissvæðisins, 180 apple-touch) — búin til úr `src/assets/logo.png` (700px) á `#010127` bakgrunni; `favicon.png` er bara 192px, of lítið.
- **ENGINN service worker, af ásettu ráði**: ekkert er cache-að offline, svo nýtt deploy nær til allra strax eins og áður (service worker sem cache-ar gamla útgáfu væri versti mögulegi böggur í samkvæmisleik). Chrome krefst hans ekki lengur til að leyfa uppsetningu — staðfest með `Page.getInstallabilityErrors` (engar villur).
- Vafri og „app" virka hlið við hlið — sama síða, sama herbergi; QR-kóðinn opnar áfram vafrann.
- Þekkt/óprófað á alvöru tækjum: á iPhone hefur heimaskjás-appið SÉRSTAKA geymslu frá Safari (innskráning/`mmr_session` fylgir ekki á milli), og `signInWithPopup` (Google) getur verið ótraust í iOS standalone-ham — tölvupóstur+lykilorð ætti að virka.
