# 11 · Prioriteret udviklingsplan

> **Status:** Forslag til beslutning. Varigheder er **indikative** og bygger på antagelser, der står i afsnit 6. De skal genbesøges efter fase 0.

## 1. Sådan er der prioriteret

1. **Størst risiko først.** Det, der kan vælte projektet – beregningsregler, dataudtræk fra CAS, CRM-sammenhæng, vikarernes adoption – afprøves tidligst.
2. **Værdi i drift hurtigt, uden at røre driften.** De første leverancer giver nytte *ved siden af* CAS, så ingen skal vente et år på gevinsten.
3. **Byg i lodrette snit.** Hver fase leverer et sammenhængende forløb fra skærm til database – ikke et lag ad gangen.
4. **Kalendertid respekteres.** Skyggeperioder, pilot, butiksgodkendelser og leverandørsvar kan ikke fremskyndes med flere udviklingstimer. De sættes i gang tidligt.
5. **AI kommer med fra fase 2 – men på et fundament.** Gateway, log og evaluering før den første funktion.

## 2. Faserne i overblik

```mermaid
gantt
  dateFormat  YYYY-MM-DD
  axisFormat  %b
  title Indikativ tidslinje (forudsætter start januar 2027)
  section Fundament
  Fase 0 · Afklaring og prototype        :f0, 2027-01-04, 5w
  section Kerne
  Fase 1 · Kerne og regelmotor            :f1, after f0, 8w
  section Bemanding
  Fase 2 · Bemanding og vikarapp          :f2, after f1, 10w
  Fase 3 · Tid og kundeportal             :f3, after f2, 8w
  section Økonomi
  Fase 4 · Økonomi og fuld overgang       :f4, after f3, 8w
  section Udbygning
  Fase 5 · Kvalitet og indsigt            :f5, after f4, 10w
  Fase 6 · Rekruttering og udvidelser     :f6, after f5, 10w
  section Migrering
  M0–M1 Kortlægning og prøvemigrering     :m1, 2027-01-04, 13w
  M2 Skyggedrift                          :m2, after m1, 14w
  M3 Pilot                                :m3, after f2, 8w
  M4–M5 Overgang og periodeskifte         :m4, after m3, 8w
```

| Fase | Mål | Værdi for Tilkaldt | Port (beslutning) |
|---|---|---|---|
| **0** | Rigtig arkitektur og retning – bekræftet | Sikkerhed for valget, før der investeres | **P0:** Byg / justér / stop |
| **1** | Fundament, medarbejderdata og en regelmotor, der rammer historikken | Overblik over kompetencer og udløb; dokumenteret korrekt beregning | **P1:** Regelmotoren er troværdig |
| **2** | Vagter kan bestilles, matches, tilbydes og accepteres | Driftscenter og AI-observationer på spejlede data; vikarapp i pilotgruppe | **P2:** Klar til pilot |
| **3** | Hele forløbet til godkendte timer; kunder med | Første kunder kører fuldt i Vikar27 | **P3:** Pilot bestået |
| **4** | Løn- og fakturagrundlag fra Vikar27 | **CAS kan afløses** | **P4:** Periodeskifte godkendt |
| **5** | Kvalitet, prognoser, rapporter, kundeapp | De »intelligente« gevinster | – |
| **6** | Rekruttering, telefoni, udvidelser, evt. produktspor | Fuld vision | **P6:** Produkt eller ej |

## 3. Faserne i detaljer

### Fase 0 · Afklaring og prototype (ca. 4–5 uger)

| Spor | Indhold |
|---|---|
| CRM | Gennemgang af CRM-repositoriet; valg af integrationsmodel; kontrakt for den fælles kerne |
| CAS | Leverancer A1–A10; svar fra leverandøren; baseline for nøgletal |
| Regler | Workshop med lønansvarlig: de første 30–50 forretningsscenarier for løn og pris; afklaring af overenskomstgrundlag |
| UX | Klikbar prototype af de tre hovedforløb med fiktive data; afprøvning med disponenter, vikarer og kunder |
| Teknik | Repositorystruktur, automatiske tests, miljøer, generator til fiktive data. Tre tekniske forsøg: varig tilbudskaskade · Intects testmiljø · Dineros API (inkl. e-faktura) |
| Jura | Konsekvensanalyse påbegyndes; punkterne i [10, afsnit 13](10-sikkerhed-gdpr-lovgivning.md) sendes til jurist og revisor; gennemgang af kundekontrakters krav til behandlingssted |
| Leverandører | Forespørgsel til WorkWiser og Telavox; bestilling hos MitID-broker (har leveringstid) |

**Leverancer:** låste arkitekturbeslutninger · afprøvet prototype · baseline · revideret plan og budget.

### Fase 1 · Kerne, medarbejdere og regelmotor (ca. 6–8 uger)

- **Platform:** login (Entra for ansatte), roller og afgrænsning, revisionsspor, læselog, lejer-id, sletteregler.
- **Fælles kerne:** kunder, afdelinger, kontaktpersoner, aftaler og priser – via den valgte model.
- **Medarbejdere:** profil, kompetencer, dokumenter med udløb og påmindelser, lønaftaler, kendskab.
- **Arbejdssteder:** profil, kompetencekrav, praktiske oplysninger.
- **Regel- og beregningskerne v1:** segmentering, regelsæt for løn og pris, beregningsspor, scenarie- og egenskabstest.
- **Migrering M0–M1:** kobling, prøvemigrering, datakvalitetsrapport.
- **Guldstandard:** historiske perioder beregnes og sammenlignes.

**Værdi:** Et samlet, korrekt overblik over medarbejdere, kompetencer og udløb – og vished om, at motoren regner som virkeligheden.

### Fase 2 · Bemanding og vikarapp (ca. 8–10 uger)

- **Bestillinger og vagter:** enkelt, gentaget, flere pladser; vagttyper og segmenter.
- **Egnethedskontrol og pointmodel** med forklaringer og udelukkelsesårsager.
- **Tilbudsstrategier:** direkte, rangeret kaskade, åben pulje – som varige arbejdsgange.
- **Disponentens arbejdsflade:** kø, kontekst, forløb; vagtplanvisninger.
- **Vikarapp v1:** MitID-oprettelse, tilbud, vagter, tilgængelighed, briefing, sygemelding, beskeder, lønforhåndsvisning.
- **Notifikationer:** push med sms som reserve; leveringsovervågning.
- **AI v1:** gateway, log, evalueringsramme · bestillingsindtag · forklaringer · udkast.
- **Skyggedrift M2:** løbende spejling af CAS; **live-driftscenter v1** og kvalitetsoverblik på spejlede data.

**Værdi:** Kontoret får driftscenter og observationer på rigtige data, mens CAS stadig driver bookingen. En pilotgruppe af vikarer afprøver appen.

### Fase 3 · Tid, kundeportal og indsatser (ca. 6–8 uger)

- **Tid og godkendelse:** bekræftelse, afvigelser, check-in (valgfrit), kundegodkendelse, auto-godkendelse efter aftale.
- **Kundeportal v1:** bestil, følg, ønsk medarbejdere, godkend timer, feedback.
- **Indsatser og teams:** 1:1, 2:1, faste teams, bemandingsplan, strategien »kerneteam først«, kontinuitetsmål.
- **Ændringer og aflysninger** med aftalens regler; erstatningsbemanding.
- **Agenter på niveau N2:** erstatning · »fire timer til start« · compliance.
- **Driftsoplevelsen i appen** til akutvagten.
- **Pilot M3** med udvalgte kunder.

**Værdi:** De første kunder og vikarer kører hele vejen i Vikar27.

### Fase 4 · Økonomi og fuld overgang (ca. 6–8 uger)

- **Perioder:** kontrol-tjekliste, lås, korrektionslinjer.
- **Løngrundlag → Intect**; **fakturagrundlag → Dinero**; e-faktura til offentlige kunder.
- **Sammenligningsvilkår** og udligning efter vikarloven.
- **Dækningsbidrag** pr. vagt, kunde, afdeling, indsats og medarbejder.
- **Økonomikontrol-agent** og simulering af regelændringer.
- **Arbejdstidsregistrering** med medarbejderens egen visning og eksport.
- **Migrering M4–M5:** trinvis overgang og periodeskifte.

**Værdi:** CAS kan afløses. Vagt → løn → faktura uden genindtastning.

### Fase 5 · Kvalitet, indsigt og kundeapp (ca. 8–10 uger, kan deles op)

Feedback og opfølgningssager · WorkWiser-kobling og kompetencestier · prognoser og dækningsrisiko baseret på egne data · ledelsesrapporter · kvartalsrapport til kunder og SLA-rapportering · kundeoplevelsen i appen · vagtbytte · digitalt ID-kort · vikarens assistent · beredskabsplanlægning.

### Fase 6 · Rekruttering og udvidelser (ca. 8–10 uger, kan deles op)

Rekrutteringsmodul med digital onboarding og kontraktunderskrift · Telavox-kobling (opkaldsvisning, log) · tryghedstjek · kundens egne afløsere · adgang fra Claude via MCP · eventuelt produktspor (flerkundedrift, oprettelse af lejere).

## 4. Hvorfor rekruttering kommer sent

Rekruttering står nummer to på ønskelisten, men sidst i planen. Begrundelsen:

- Den er **ikke en forudsætning** for at afløse CAS.
- Den er **juridisk tungest** for AI-brug.
- Den nuværende proces kan fortsætte uændret i mellemtiden.

**Undtagelse:** Den digitale *onboarding* af allerede ansatte vikarer (MitID, egenkontrol af stamdata) ligger i fase 2, fordi vikarappen kræver den. Hvis rekruttering er en akut flaskehals for væksten, kan modulet rykkes frem til efter fase 3 – på bekostning af fase 5.

## 5. Bevidst udskudt eller fravalgt

| Emne | Beslutning | Begrundelse |
|---|---|---|
| Selvbetjent oprettelse af nye bureauer (produkt) | Udskudt til port P6 | Ingen værdi for Tilkaldt selv |
| Egne butiksapps pr. rolle | Udskudt | Én app først (se [09](09-mobilapps.md)) |
| Fuld offline-synkronisering | Udskudt | Enkel lokal kopi og udbakke dækker behovet |
| Tillæg styret af efterspørgsel | Afventer | Kræver juridisk og overenskomstmæssig afklaring |
| Optagelse og transskription af opkald | Afventer | Kræver juridisk afklaring |
| AI-rangering af kandidater | **Fravalgt** | Højrisiko; menneskelig vurdering er kernen |
| Eget lønsystem, egen bogføring | **Fravalgt** | Intect og Dinero er bedre og lovmæssigt på plads |
| Integration til kommunale vagtplansystemer | Udskudt | Vurderes ved konkret kundeønske |

## 6. Tid, bemanding og antagelser

**Indikativt:** Første nytte i drift efter **ca. 3 måneder** (fase 1: overblik over medarbejdere, kompetencer og udløb). Driftscenter og vikarapp i pilot efter **ca. 5 måneder** (fase 2). CAS afløst efter **9–12 måneder** (fase 4). Fuld vision efter **15–18 måneder**.

Det forudsætter:

| Antagelse | Hvis den ikke holder |
|---|---|
| Udvikling sker AI-assisteret med mig som primær udvikler og **en fast produktansvarlig hos Tilkaldt** med beslutningsmandat | Ventetid på beslutninger bliver den største forsinkelse |
| **Fagpersoner er tilgængelige** nogle timer om ugen: disponent, lønansvarlig, HR | Regler og arbejdsgange bliver gættet – og forkerte |
| CAS kan levere brugbare, gentagelige udtræk | Skyggedrift og migrering bliver manuelle og længere |
| CRM kan dele kerne med Vikar27 uden større ombygning | Fase 1 forlænges med en oprydning i CRM |
| Intect og Dinero kan modtage grundlaget via API | Reserve via filimport – mere manuelt arbejde |
| Ét overenskomstgrundlag i første omgang | Hver yderligere overenskomst koster regelarbejde og test |

**Roller, projektet har brug for:**

| Rolle | Omfang | Kommentar |
|---|---|---|
| Produktansvarlig (Tilkaldt) | Fast, flere timer om ugen | Prioriterer og godkender |
| Fagansvarlige: booking, løn, HR/kvalitet | Få timer om ugen hver | Ejer scenarier og accepttest |
| **Teknisk ejer / erfaren udvikler** | Deltid, fast | **Anbefales stærkt.** Et menneske med ansvar for kodegennemgang af regelmotor og rettigheder, drift, sikkerhed og beredskab |
| UX-afprøvning | Punktvis | Fem brugere pr. runde er nok |
| Jurist og revisor | Punktvis | Afsnit 13 i [10](10-sikkerhed-gdpr-lovgivning.md) |
| Ekstern sikkerhedstest | Før pilot og før periodeskifte | |

> **Kritisk bemærkning:** AI-assisteret udvikling gør det muligt for et meget lille team at bygge et system af denne størrelse. Den fjerner ikke behovet for, at et menneske med teknisk indsigt står til ansvar for det, der sættes i drift – især når systemet beregner løn og håndterer CPR-numre. Den rolle bør besættes, før fase 1 begynder.

## 7. Den kritiske sti

```mermaid
flowchart LR
  A[CRM-gennemgang] --> B[Fælles kerne-kontrakt]
  C[CAS: A1–A10 + leverandørsvar] --> D[Prøvemigrering]
  E[Regelworkshop] --> F[Regelmotor v1]
  D --> G[Guldstandard på historik]
  F --> G
  B --> H[Bemanding]
  G --> I[Skyggeberegning live]
  H --> J[Pilot]
  I --> K[Periodeskifte]
  J --> K
```

Tre ting uden for udviklingen bestemmer tempoet: **adgang til CRM**, **svar og udtræk fra CAS**, og **lønansvarligs tid til regelarbejdet**.

## 8. Arbejdsform

- **Korte forløb på to uger** med demonstration på fiktive data.
- **Hver funktion har scenarier før kode** – og er først færdig, når test, rettighedstest, revisionsspor og dokumentation er på plads.
- **Alt i versionsstyring:** kode, databaseændringer, regelsæt, AI-instruktioner.
- **Beslutningsloggen** ([14](14-beslutninger-og-aabne-spoergsmaal.md)) holdes ajour.
- **Kun fiktive data** i udvikling og demo; anonymiserede data i test.

## 9. De første 30 dage

| Uge | Tilkaldt | Udvikling |
|---|---|---|
| 1 | Giv læseadgang til CRM · bekræft CAS-produkt · udpeg produktansvarlig og fagansvarlige · lever A1–A10 | Gennemgå CRM; opdatér kapitel 04; opsæt repository, tests og generator til fiktive data |
| 2 | Skærmoptagelser af P1, P5, P7 · spørgsmål til CAS-leverandøren · regelworkshop (del 1) | Klikbar prototype af disponentforløbet; første 20 beregningsscenarier |
| 3 | Afprøv prototype med disponenter · send juridiske spørgsmål · regelworkshop (del 2) | Prototype af vikar- og kundeforløb; forsøg med tilbudskaskade og Intects testmiljø |
| 4 | Afprøv prototyper med vikarer og kunder · beslutningsmøde (port P0) | Forsøg med Dinero; revideret plan, budget og låste arkitekturbeslutninger |
