# 03 · Teknisk arkitektur

> **Status:** Anbefaling til beslutning. Valg mærket **⚠ afventer CRM** kan først låses, når CRM-repositoriet er gennemgået (se [04](04-sammenhaeng-med-crm.md)).
> **Researchforbehold:** Versions- og leverandøroplysninger er indhentet i november 2026, overvejende fra søgeresultater frem for primærkilder. De skal efterprøves i fase 0, før der indgås aftaler.

## 1. Anbefalingen kort

| Område | Anbefaling |
|---|---|
| Arkitekturstil | **Modulær monolit**: ét system, én database, skarpt adskilte domænemoduler |
| Sprog | **TypeScript** hele vejen – web, mobil, server, regler |
| Database | **PostgreSQL** i EU-region, med Row Level Security som ekstra sikkerhedslag |
| Platform | **Supabase** (Postgres, login, filer, realtid) + en **selvstændig API-tjeneste** til forretningslogik ⚠ afventer CRM |
| Forretningsregler | Egen **regel- og beregningskerne** som ren, testbar TypeScript-pakke uden afhængigheder |
| Arbejdsgange | **Varige arbejdsgange med tilstand i egen Postgres** (tidsfrister, gentagelser, genoptagelse) |
| Web | React + TypeScript med fælles designsystem ⚠ afventer CRM |
| Mobil | **React Native + Expo** – én kodebase (se [09](09-mobilapps.md)) |
| AI | Intern **AI-gateway** foran Claude; ingen direkte modelkald fra klienter (se [07](07-ai-strategi.md)) |
| Integrationer | Udbakke-mønster, idempotente overførsler, ét adapterlag pr. eksternt system |
| Hosting | EU-region; containerbaseret API i samme region som databasen |

## 2. Arkitekturprincipper

1. **Kedelig teknologi til kernen, moderne teknologi til oplevelsen.** Løn, priser og regler bygges på det mest gennemprøvede (Postgres, ren TypeScript, eksplicitte tests). Det nye og hurtige bruges, hvor fejl er billige.
2. **Al skrivning går gennem ét sted.** Klienter må læse direkte (beskyttet af rettigheder), men enhver ændring sker som en navngiven kommando i API-tjenesten, hvor regler, rettigheder og revisionsspor håndhæves.
3. **Regler er data med versioner – ikke kode spredt i systemet.**
4. **Alt, der kan fejle halvvejs, er en varig arbejdsgang.** Tilbudskaskader, periodeafslutning og overførsler kan altid genoptages.
5. **Leverandøruafhængig kerne.** Intet forretningskritisk må afhænge af funktioner, der kun findes hos én leverandør. Vi skal kunne flytte til ren Postgres og egen hosting.
6. **Sikkerhed i flere lag.** Rettigheder kontrolleres i API'et **og** i databasen.
7. **Byg til én virksomhed, forbered til flere.**

## 3. Systemoverblik

```mermaid
flowchart TB
  subgraph Klienter
    W[Web – administration]
    M[Mobilapp<br/>vikar · kunde · drift]
    P[Kundeportal – web]
    T[Live-driftscenter /tv]
  end

  subgraph Vikar27["Vikar27 – modulær monolit"]
    API[API-tjeneste<br/>kommandoer · rettigheder · validering]
    DOM[Domænemoduler<br/>medarbejdere · bemanding · tid · økonomi · kvalitet]
    RULES[Regel- og beregningskerne<br/>ren TypeScript]
    WF[Arbejdsgange<br/>tilbudskaskader · perioder · påmindelser]
    AIG[AI-gateway<br/>pseudonymisering · værktøjer · log · evalueringer]
    INTG[Integrationsadaptere]
  end

  subgraph Data["Dataplatform (EU)"]
    PG[(PostgreSQL<br/>RLS · revisionsspor · udbakke)]
    AUTH[Login og identitet]
    FILES[Krypteret fillager]
    RT[Realtid]
  end

  subgraph Eksternt
    CL[Claude]
    INT[Intect]
    DIN[Dinero]
    MS[Microsoft 365 / Entra]
    TEL[Telavox]
    WW[WorkWiser]
    MIT[MitID-broker · e-signatur]
    SMS[SMS · push]
  end

  W & M & P & T -->|læs: rettighedsstyret| PG
  W & M & P -->|skriv: kommandoer| API
  T -.->|kun læs, enhedstoken| RT
  API --> DOM --> RULES
  DOM --> PG
  DOM --> WF
  API --> AIG --> CL
  WF --> INTG
  INTG --> INT & DIN & MS & TEL & WW & MIT & SMS
  AUTH --- PG
  FILES --- PG
  RT --- PG
```

## 4. Hvorfor en modulær monolit

| Alternativ | Vurdering |
|---|---|
| **Mikrotjenester** | Fravælges. Giver distribuerede transaktioner, flere driftsflader og synkroniseringsproblemer – uden gevinst for et system af denne størrelse og et lille team. |
| **Klienter direkte mod databasen** (uden API-tjeneste) | Fravælges for skrivninger. Hurtigt at bygge, men forretningsregler ender spredt i klienter, databasefunktioner og politikker og bliver umulige at teste samlet. |
| **Modulær monolit** | **Vælges.** Én udrulning, én database, transaktioner på tværs af moduler – men med håndhævede modulgrænser, så dele kan skilles ud senere, hvis behovet opstår. |

Modulgrænserne håndhæves teknisk: hvert modul har sit eget databaseskema og en offentlig grænseflade; kode i ét modul må ikke læse et andet moduls tabeller direkte. Det kontrolleres automatisk i byggeprocessen.

## 5. Teknologivalg

| Område | Anbefaling | Alternativ | Begrundelse |
|---|---|---|---|
| Database | PostgreSQL 17+ | – | Modent, relationelt, stærke tidsintervaller og rettigheder; kan hostes overalt |
| Dataplatform | Supabase, EU-region (fx Frankfurt eller Stockholm) | Azure Database for PostgreSQL (Denmark East åbnede i 2026 – tjenestetilgængelighed skal bekræftes) | Leverer login, filer, realtid og backup, som et lille team ellers selv skal bygge. SOC 2 og ISO 27001 oplyst. Kan forlades, fordi kernen er standard-Postgres. Valget styrkes, hvis CRM allerede ligger dér |
| API-tjeneste | Node.js + TypeScript (let ramme som Hono) i container | NestJS | Tung logik hører ikke hjemme i platformens kantfunktioner, som har snævre ressourcegrænser |
| Kontrakter | Fælles skemaer (Zod) → typer til web, mobil og API | OpenAPI-genereret | Én definition af hver kommando og hvert svar |
| Arbejdsgange | Varig eksekvering i egen Postgres (DBOS Transact eller pg-boss) – afgøres ved forsøg i fase 0 | Inngest, Temporal | Ingen ny databehandler; tilstand ligger sammen med forretningsdata. Temporal er for tungt nu |
| Planlagte job | `pg_cron` | – | Enkle tidsplaner (påmindelser, natlige kontroller) |
| Web | React + TypeScript + Vite, TanStack Router/Query | Next.js | Loginbeskyttet arbejdsapplikation; ingen søgemaskinehensyn ⚠ afventer CRM |
| Designsystem | Fælles pakke med designvariabler og komponenter (Tailwind + Radix-baserede komponenter) | – | Skal deles med CRM ⚠ afventer CRM |
| Mobil | React Native + Expo (SDK 58), Expo Router, EAS | Flutter | Deler sprog, typer, regler og designvariabler med web |
| Realtid | Platformens realtidskanaler oven på Postgres | Egen WebSocket-tjeneste | Driftsoverblik, tilbudsstatus, driftscenter |
| Filer | Krypteret objektlager med signerede, kortlivede adresser | – | Dokumenter udleveres aldrig via permanente links |
| AI | Claude via intern gateway | – | Se [07](07-ai-strategi.md) |
| Observerbarhed | OpenTelemetry + fejlrapportering og logs hos EU-hostet tjeneste | – | Sporbarhed fra klik til databasekald; ingen persondata i logs |
| Kode og udrulning | GitHub, automatiske tests, forhåndsvisningsmiljø pr. ændring, databaseforgreninger | – | Hver ændring testes mod en kopi med fiktive data |

## 6. Skrivevejen: kommandoer og invarianter

Enhver ændring er en **kommando** med et forretningsnavn – `PlaceOrder`, `OfferShift`, `AcceptOffer`, `ReportSick`, `ApproveTime`, `LockPeriod`. Hver kommando:

1. godkender afsenderens **rettigheder** (rolle + afgrænsning),
2. validerer input mod det fælles skema,
3. kører relevante **regler** (egnethed, hviletid, overlap, periodelås),
4. udfører ændringen i **én transaktion** sammen med revisionsspor og en hændelse i udbakken,
5. er **idempotent** (samme anmodning to gange giver samme resultat – afgørende for mobilnet).

Samtidighed løses i databasen: en vagt kan kun have én aktiv tildeling (unik betingelse), og »første gyldige accept vinder« afgøres af transaktionen – ikke af, hvilken telefon der var hurtigst til at tegne skærmen.

## 7. Regel- og beregningskernen

Kravet om, at *alle økonomiske beregninger skal baseres på entydige, testbare forretningsregler*, er arkitekturens vigtigste enkeltkrav. Kernen er derfor en selvstændig pakke uden database, netværk eller ur – **samme input giver altid samme output**.

### 7.1 Sådan regner motoren

```mermaid
flowchart LR
  A[Godkendt tid<br/>i segmenter] --> B[1 · Opskæring<br/>ved alle grænser]
  B --> C[2 · Klassificering<br/>dagtype · tidsrum · segmenttype]
  C --> D[3 · Regelanvendelse<br/>gyldigt regelsæt på datoen]
  D --> E[4 · Stabling og prioritet]
  E --> F[5 · Afrunding<br/>eksplicit politik]
  F --> G[Linjer med<br/>beregningsspor]
```

1. **Opskæring:** Tiden deles ved hver grænse, hvor en regel kan skifte – midnat, tillægsgrænser, weekend- og helligdagsstart, skift mellem aktiv og sovende tid, periodeskift.
2. **Klassificering:** Hvert interval får egenskaber fra regelsættets kalender.
3. **Regelanvendelse:** Regler er data: *hvornår* (betingelser) og *hvad* (sats pr. time, procent af et defineret grundlag, fast beløb).
4. **Stabling:** Om et tillæg lægges oven i eller erstatter et andet, er en eksplicit egenskab ved reglen – aldrig en bivirkning af rækkefølge.
5. **Afrunding:** Én navngiven politik pr. regelsæt (pr. linje, pr. vagt eller pr. periode).

Den samme motor kører tre regelsæt på de samme intervaller: **løn**, **kundepris** og **arbejdsgiveromkostning**. Derfor er dækningsbidraget altid konsistent med både lønseddel og faktura.

### 7.2 Beregningsspor (fiktivt eksempel)

> **Vagt:** lørdag 18:00–søndag 07:00, vågen nattevagt, pædagog, »Bostedet Egelunden«, afd. Nord.
>
> | Interval | Timer | Regel (version) | Sats | Beløb |
> |---|---|---|---|---|
> | lør 18:00–søn 07:00 | 13,00 | GRUNDLØN (v12) | 200,00 kr. | 2.600,00 kr. |
> | lør 18:00–23:00 | 5,00 | AFTENTILLÆG (v12) | 30,00 kr. | 150,00 kr. |
> | lør 23:00–søn 06:00 | 7,00 | NATTILLÆG (v12) | 45,00 kr. | 315,00 kr. |
> | lør 18:00–søn 07:00 | 13,00 | WEEKENDTILLÆG (v12) | 50,00 kr. | 650,00 kr. |
>
> *Alle satser og regler er opdigtede.* Hver linje kan foldes ud i brugerfladen – for lønmedarbejderen, vikaren og (på prissiden) kunden.

### 7.3 Kendte faldgruber, der testes eksplicit

- **Sommer- og vintertid:** En nattevagt 23–07 er 7 timer i marts og 9 timer i oktober.
- **Midnat, måneds- og periodeskift** midt i en vagt.
- **Helligdage, der afhænger af overenskomst** – og halve helligdage.
- **Sovende tid og rådighed** med reduceret sats, og opkald under sovende vagt.
- **Tilbagevirkende satsændringer** (ny overenskomst med virkning bagud) → genberegning med differencelinjer.
- **Grundlag for procenttillæg** – hvilke linjer indgår?
- **Ligebehandling efter vikarloven:** sammenligning med brugervirksomhedens vilkår og automatisk udligning (se [10](10-sikkerhed-gdpr-lovgivning.md)).

### 7.4 Teststrategi for regler

| Testtype | Formål |
|---|---|
| **Forretningsscenarier** | Læsbare cases (»Givet en sovende nattevagt søndag … forvent …«), som lønansvarlig kan gennemgå og godkende. De er den egentlige kravspecifikation. |
| **Egenskabstest** | Tusindvis af tilfældigt genererede vagter kontrollerer invarianter: Summen af intervaller er lig vagtens længde; ingen tid tælles dobbelt; samme input giver samme output. |
| **Guldstandardtest** | Historiske vagter fra CAS beregnes i Vikar27 og sammenlignes med, hvad der faktisk blev udbetalt og faktureret. Enhver afvigelse forklares, før motoren tages i brug. |
| **Simulering før ikrafttræden** | Et nyt regelsæt køres mod sidste periodes faktiske vagter; forskellen vises, og to personer godkender, før reglerne aktiveres. |

## 8. Varige arbejdsgange

Eksempel – **tilbudskaskade**:

```mermaid
sequenceDiagram
  participant D as Disponent / automatik
  participant WF as Arbejdsgang
  participant R as Regelkerne
  participant V as Vikarer
  participant K as Kunde
  D->>WF: Start kaskade for vagt
  WF->>R: Egnethed + rangering
  R-->>WF: Kortliste med forklaring
  WF->>V: Tilbud til de 3 bedste (frist 10 min.)
  alt Accept inden frist
    V-->>WF: Accept
    WF->>R: Egnethed på ny (kan være ændret)
    WF->>V: Træk øvrige tilbud tilbage
    WF->>K: Vagten er besat
  else Ingen accept
    WF->>V: Udvid til næste 5 (frist 10 min.)
    WF->>D: Eskalér, hvis dækningsrisiko > tærskel
  end
```

Arbejdsgangen overlever genstart, udrulning og netværksfejl: tidsfrister, forsøg og svar ligger i databasen. Det samme mønster bruges til periodeafslutning, overførsel til Intect og Dinero, dokumentpåmindelser og onboarding.

## 9. Integrationsarkitektur

**Mønster:** Forretningsændring og hændelse gemmes i samme transaktion (udbakke). En adapter pr. eksternt system afleverer med idempotensnøgle, gentager ved fejl og registrerer kvittering. Eksterne id'er ligger i én koblingstabel.

| System | Retning | Mønster | Status efter research |
|---|---|---|---|
| **CRM / fælles kerne** | Læs (kunder, afdelinger, aftaler, priser); skriv signaler | Fælles database eller API + hændelser | ⚠ afventer CRM |
| **Intect** | Skriv: medarbejdere, løngrundlag pr. periode · Læs: status | REST-API fra dedikeret systembruger; testmiljø findes. Excel-import som nødløsning | Åbent API bekræftet. Præcise endepunkter for lønlinjer og servicebrugerens loginkrav **skal bekræftes** |
| **Dinero** | Skriv: kontakter, fakturakladder/bogførte fakturaer · Læs: betalingsstatus | REST-API (»personlig integration«); forespørgsel efter status, da webhooks ikke findes for denne type | Kræver Pro- eller Total-abonnement. Afsendelse af **e-faktura (EAN) via API er ubekræftet** – reserveløsning er direkte adgang til et NemHandel-adgangspunkt |
| **Microsoft 365** | Læs/skriv mail og kalender; login for ansatte | Microsoft Graph med adgang afgrænset til udvalgte postkasser; ændringsnotifikationer fornyes løbende | Velkendt mønster |
| **Telavox** | Læs: opkaldshændelser og historik · Skriv: ring op, sms | Hændelser ved ringning/svar/afslutning til Vikar27; nyt kunde-API | Det gamle API lukker 31.12.2026 – der bygges kun på det nye. Grænser for adgang på tværs af brugere **skal bekræftes** |
| **WorkWiser** | Læs: gennemførte kurser | API, hvis det findes; ellers periodisk rapportimport | **Ingen offentlig API-dokumentation fundet** – leverandøren skal spørges |
| **MitID** | Identitetsbekræftelse og trinvis godkendelse | Standard OpenID Connect via certificeret broker | Velkendt mønster; stykpris pr. transaktion |
| **Digital underskrift** | Kontrakter og tillæg | API hos signaturleverandør; underskrevet dokument og bevis gemmes | Flere leverandører; vælg samme som MitID-broker, hvis muligt |
| **Sms og push** | Notifikationer; tovejs-sms som reserve | EU-hostet sms-gateway; push via Expo/Apple/Google | Sms er nødvendig reserve for tidskritiske tilbud |
| **Offentlige registre** | CVR, adresser, NemHandelsregister, Autorisationsregister | Opslag med mellemlager | DAWA lukkede 1.10.2026 – erstatning skal bruges. Autorisationsregisterets nye API skal undersøges |
| **CAS** | Læs under migrering og paralleldrift | Udtræk/eksport | Ingen offentlig API fundet (se [12](12-cas-informationsbehov.md)) |

**Grænsedragning mod Intect:** Vikar27 leverer bruttogrundlaget (timer, satser, tillæg pr. lønart). Intect beregner skat, ATP, feriepenge og pension og indberetter. Vikar27's omkostningstal er estimater til styring – ikke lønregnskab.

**Grænsedragning mod Dinero:** Dinero er bogføringssystem og tildeler fakturanumre. Vikar27 danner indholdet og kan altid forklare det.

## 10. Identitet og adgang

Uddybes i [04](04-sammenhaeng-med-crm.md). Hovedtræk:

- **Én identitetsudbyder** for CRM og Vikar27.
- **Ansatte:** Microsoft Entra-login med tofaktor.
- **Vikarer:** MitID ved oprettelse og ved følsomme handlinger; daglig adgang med adgangsnøgle/biometri.
- **Kunder:** engangskode på mail eller sms, eller kundens eget organisationslogin.
- **Skærme:** parrede enheder med skrivebeskyttet, afgrænset adgang.
- **AI-agenter:** handler altid med den kaldende brugers rettigheder.

## 11. Drift, miljøer og udgangsstrategi

| Emne | Anbefaling |
|---|---|
| Miljøer | Udvikling (kun fiktive data) · forhåndsvisning pr. ændring · test (anonymiserede data) · produktion |
| Fiktive data | Generator, der skaber realistiske kunder, vikarer, vagter og perioder – bruges i udvikling, demo og test |
| Backup | Løbende med mulighed for gendannelse til vilkårligt tidspunkt; gendannelse øves kvartalsvis |
| Tilgængelighed | Vagtbestilling og vagtaccept er kritiske døgnet rundt; overvågning med alarm til teknisk vagt |
| Nøddrift | Daglig, krypteret eksport af de næste 72 timers vagter og kontaktlister, så akutvagten kan arbejde ved nedbrud |
| Hemmeligheder | Central nøgleboks; ingen nøgler i kode eller klienter |
| Udgangsstrategi | Kernen er standard-Postgres + containere og kan flyttes. Platformsspecifikke dele (login, filer, realtid) er pakket ind bag egne grænseflader |

## 12. Parat til flere kunder

- `tenant_id` på alle rækker og i alle rettighedsregler fra første dag.
- Ingen Tilkaldt-specifik logik i kode: overenskomster, satser, tilbudsstrategier, skabeloner og roller er konfiguration.
- Fælles kerne (`core`) er neutral: I Tilkaldts installation fødes den af CRM; i et selvstændigt produkt kan den fødes af et enkelt kundemodul i Vikar27.
- **Det bygges ikke nu:** selvbetjent oprettelse af lejere, fakturering af lejere, lejerspecifik branding i apps. Det kommer, hvis produktsporet besluttes.

## 13. Foreslået repositorystruktur

```
tilkaldt-vikar27/
├─ docs/                  # denne dokumentation
├─ apps/
│  ├─ web/                # administration + kundeportal + /tv
│  ├─ mobile/             # Expo-app (vikar · kunde · drift)
│  └─ api/                # API-tjeneste og arbejdsgange
├─ packages/
│  ├─ domain/             # domænemoduler og kommandoer
│  ├─ rules/              # regel- og beregningskerne (ingen afhængigheder)
│  ├─ contracts/          # fælles skemaer og typer
│  ├─ authz/              # rettighedskatalog
│  ├─ ai/                 # AI-gateway-klient, værktøjsdefinitioner, evalueringer
│  ├─ integrations/       # adaptere: intect, dinero, graph, telavox …
│  ├─ ui/                 # designsystem (kandidat til deling med CRM)
│  └─ fixtures/           # generator til fiktive data
└─ db/                    # migreringer, politikker, visninger
```

Pakkerne `ui`, `authz`, `contracts` og `ai` er kandidater til at blive delt med CRM – enten som private pakker eller ved på sigt at samle begge systemer i ét fælles repository.

## 14. Kvalitet i en AI-assisteret udviklingsproces

Når en stor del af koden skrives med AI-assistance, flyttes risikoen fra »kan vi skrive det?« til »ved vi, at det er rigtigt?«. Derfor:

- **Regelkernen og rettighederne kræver menneskelig gennemgang** af hver ændring og har de strengeste testkrav.
- **Forretningsscenarier skrives før koden** og godkendes af den fagansvarlige.
- **Rettighedstest for hver rolle** køres automatisk: kan en kundebruger fra afdeling A se noget fra afdeling B?
- **Alle databaseændringer er migreringer** i versionsstyring – ingen manuelle ændringer i produktion.
- **Arkitekturbeslutninger dokumenteres** kort, når de træffes (se [14](14-beslutninger-og-aabne-spoergsmaal.md)).

## 15. Kritiske forbehold

1. **Supabase er et amerikansk selskab** med drift på AWS i EU. Det er en gængs og lovlig konstruktion, men den skal behandles i risikovurderingen, og nogle kommunale kunder kan have skærpede krav. Udgangsstrategien i afsnit 11 er svaret.
2. **Varige arbejdsgange i egen Postgres er et yngre teknologiområde.** Valget mellem bibliotekerne bør afgøres med et konkret forsøg (tilbudskaskaden) i fase 0.
3. **Intect- og Dinero-integrationerne har ubekendte**, som kan flytte arbejde. De bør afklares med leverandørerne tidligt – ikke når modulerne skal bygges.
4. **Arkitekturen forudsætter én teknisk ejer**, der kender helheden. Uden det bliver selv en god arkitektur hurtigt uoverskuelig.

## 16. Kilder

Indhentet november 2026; de fleste kunne kun læses som søgeuddrag og skal genbekræftes.

- Intect: [åbent API](https://intect.io/da/åbent-api/) · [eksempelklient](https://github.com/Intect-ApS/IntectApiClientDemo) · [integrationer](https://intect.io/integrationer)
- Dinero: [udviklerportal](https://developer.dinero.dk/) · [e-faktura i Dinero](https://dinero.dk/support/saadan-sender-du-en-e-faktura-i-dinero/)
- NemHandel: [OIOUBL 3.0 aflyses](https://nemhandel.dk/oioubl-30-aflyses-tillmeld-dig-til-naeste-nemhandelsforum-24-februar-i-koebenhavn-0) · [Sproom API](https://sproom.net/docs/api-guide-sending)
- Microsoft Graph: [afgrænsning af postkasseadgang](https://learn.microsoft.com/graph/auth-limit-mailbox-access) · [ændringsnotifikationer](https://learn.microsoft.com/graph/change-notifications-lifecycle-events)
- Telavox: [kunde-API](https://developer.telavox.com/capi) · [udfasning af det gamle API](https://developer.telavox.com/v1/migration)
- WorkWiser: [platformoverblik](https://workwiser.dk/platform-overblik)
- Supabase: [regioner](https://supabase.com/regions) · [ISO 27001](https://supabase.com/blog/supabase-is-now-iso-27001-certified) · [grænser for kantfunktioner](https://supabase.com/docs/guides/functions/limits) · [login som identitetsudbyder](https://supabase.com/docs/guides/auth/oauth-server)
- Varige arbejdsgange: [DBOS på Postgres](https://supabase.com/blog/durable-workflows-in-postgres-dbos) · [pg-boss](https://github.com/timgit/pg-boss/releases) · [Temporal – regioner](https://docs.temporal.io/cloud/regions.md)
- Enhedsparring: [RFC 8628](https://datatracker.ietf.org/doc/html/rfc8628)
