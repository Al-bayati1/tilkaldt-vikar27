# 12 · Informationsbehov fra CAS og de øvrige systemer

> **Formål:** En konkret bestillingsliste. Jo mere af dette jeg får, desto mere præcis bliver datamodel, beregningsmotor og migreringsplan.

## 0. Læs dette først: ingen rigtige persondata

**Rigtige eksporter fra CAS må ikke lægges i dette GitHub-repository og ikke indsættes i en samtale med mig.** De indeholder personoplysninger om medarbejdere og kunder – og muligvis CPR-numre.

| Det, jeg har brug for | Sådan leveres det sikkert |
|---|---|
| **Struktur** – hvilke felter findes? | Kolonneoverskrifter fra eksporten (første række), uden data |
| **Eksempler** – hvordan ser indholdet ud? | 5–10 **opdigtede** rækker, eller rigtige rækker hvor navne, CPR, adresser, telefonnumre og kundenavne er erstattet |
| **Skærmbilleder** | Fra en test-/demobruger, eller med persondata sløret. Opdigtede navne som »Anna Testesen« er ideelle |
| **Regler og satser** | Kan deles, som de er – det er ikke persondata (men er forretningsfølsomt; repositoriet er privat) |
| **Mængder og nøgletal** | Aggregerede tal kan deles frit |

Selve dataflytningen sker senere, direkte fra CAS til et sikret miljø under Tilkaldts kontrol – ikke gennem mig eller repositoriet (se [13](13-migrering-fra-cas.md)).

## 0a. Modtaget indtil nu

| Dato | Materiale | Brugt til |
|---|---|---|
| 29. november 2026 | Tre skærmbilleder af den nuværende vikarapp: oversigten (Nyt i appen, Kontaktinformationer, Mine vagter, Min interesse, Ledige vagter, Akutliste, Tilgængelighed), menuen (Oversigt, Vagter, Mine timer, Beskeder, Notifikationer, Kontakt, Indstillinger, Log ud) og fanerne i bunden | Funktionslisten for vikarappen i [09](09-mobilapps.md) og vikarens app i prototypen |
| 29. november 2026 | Ét skærmbillede af CRM'ets side »I dag« | Det visuelle udtryk i prototypen, se [08](08-ux-og-designkoncept.md) |

Skærmbillederne er **ikke** lagt i repositoriet, fordi de indeholder et rigtigt navn og telefonnummer.

**Mangler stadig fra vikarappen:** undersiderne Vagter (ledige, mine, interesse), en vagts detaljer, Mine timer, Beskeder, Notifikationer, Indstillinger og Nyt i appen – samt hvad der sker, når man trykker »interesseret« og melder sig på akutlisten.

## 1. Bekræft først, hvilket system der er tale om

Min research peger på **CAS Bookingsystem / CAS Vikar Booking** fra CAS Vikarbooking ApS (`vikarbooking.cas.dk`).

- [ ] Er det korrekt?
- [ ] Hvilke moduler og apps bruger I (web, vikarapp, planlæggerapp, kundelogin)?
- [ ] Hvilke integrationer er slået til (Dinero, lønfil til Intect, andet)?

## 2. Prioritet A – det, der låser op for næste skridt

Disse ti leverancer er nok til at færdiggøre datamodellen og påbegynde beregningsmotoren.

| # | Leverance | Format |
|---|---|---|
| A1 | **Feltliste for vikarprofilen** – alle faner og felter | Skærmbilleder af hver fane + kolonneoverskrifter fra eksport |
| A2 | **Feltliste for kunde og afdeling** | Samme |
| A3 | **Feltliste for en vagt/bestilling** inkl. alle statusværdier og hvad de betyder | Skærmbilleder + liste over statusser |
| A4 | **Vagttyper og faggrupper**, som I har oprettet | Liste |
| A5 | **Kompetencer/kendetegn**, I bruger til matching | Liste |
| A6 | **Løn: lønarter, satser og tillægsregler** – inkl. hvordan aften, nat, weekend, helligdag, sovende nat og døgnvagt beregnes | Opsætningsskærme + de overenskomster/lokalaftaler, reglerne bygger på |
| A7 | **Priser: prisstruktur og et par typiske prislister** (med opdigtede kundenavne) | Opsætningsskærme / regneark |
| A8 | **Lønudtrækket til Intect** – den fil eller de data, der overføres pr. lønperiode | Kolonneoverskrifter + 10 opdigtede rækker |
| A9 | **Fakturagrundlaget til Dinero** – hvad overføres, og hvordan grupperes det? | Eksempel på fakturakladde (anonymiseret) |
| A10 | **Mængder:** antal aktive vikarer, kunder, afdelinger, vagter pr. måned, andel akutte, antal interne brugere | Tal |

## 3. Skærmbilleder og skærmoptagelser

Korte skærmoptagelser (2–5 minutter, med en testbruger) er mere værd end skærmbilleder, fordi de viser **antal klik og rækkefølge**.

**Administration (web)**
- [ ] Forside/overblik
- [ ] Opret bestilling/vagt – enkelt, gentaget, flere vikarer på samme opgave
- [ ] Find vikar til en vagt: søgning, filtre, »interesserede«, udsendelse af tilbud
- [ ] Vagtplan – alle visninger, I faktisk bruger (dag, uge, pr. kunde, pr. vikar)
- [ ] Ændring og aflysning af en vagt
- [ ] Sygemelding og erstatning
- [ ] Vikarprofil – alle faner
- [ ] Kunde- og afdelingsprofil – alle faner
- [ ] Timesedler: registrering, godkendelse, rettelse
- [ ] Lønkørsel / lønudtræk
- [ ] Fakturering / overførsel til Dinero
- [ ] Rapporter og statistik, I bruger regelmæssigt
- [ ] Beskeder, sms og mailskabeloner
- [ ] Indstillinger: brugere og roller, regler for hviletid, notifikationer

**Vikarapp**
- [ ] Forside, ledige vagter, »interesseret«, mine vagter, tilgængelighed, akutliste, beskeder, timer

**Planlæggerapp**
- [ ] Alle skærme

**Kundelogin**
- [ ] Bestilling, oversigt, godkendelse af timer

## 4. Eksportfiler – struktur

Kolonneoverskrifter og opdigtede eksempelrækker for hvert udtræk, CAS kan levere:

- [ ] Vikarer (stamdata, ansættelse, lønoplysninger)
- [ ] Vikarers kompetencer, kurser og dokumenter med udløbsdatoer
- [ ] Vikarers tilgængelighed og ønsker
- [ ] Kunder, afdelinger, kontaktpersoner
- [ ] Favoritter og fravalg (kunde ↔ vikar)
- [ ] Vagter – historiske (helst 24 måneder) og fremtidige
- [ ] Timeregistreringer og godkendelser
- [ ] Lønlinjer pr. periode
- [ ] Fakturalinjer pr. periode
- [ ] Statuslog/hændelseslog (hvem gjorde hvad hvornår), hvis den kan trækkes ud
- [ ] Beskedhistorik, hvis den kan trækkes ud

For hvert udtræk: **Kan I selv danne det**, eller skal leverandøren gøre det? Kan det **gentages automatisk** (dagligt)?

## 5. Arbejdsprocesser

En gennemgang af, hvordan I *faktisk* gør – inklusive omvejene. 30–45 minutter pr. proces med den, der udfører den til daglig; gerne som skærmoptagelse med lyd.

| # | Proces | Særligt interessant |
|---|---|---|
| P1 | Akut bestilling uden for kontortid | Hvordan modtages den? Hvor mange opkald og sms'er? Hvad står i hovedet og ikke i systemet? |
| P2 | Almindelig bestilling fra en fast kunde | Kanaler, skabeloner, bekræftelse |
| P3 | Opstart af en 1:1- eller 2:1-indsats | Fra aftale til første vagt; hvordan sammensættes teamet? |
| P4 | Fast team / længerevarende vikariat | Hvordan planlægges og vedligeholdes rullet? |
| P5 | Sygemelding og erstatning | Hvem gør hvad, og hvor hurtigt? |
| P6 | Aflysning fra kunden | Regler, gebyrer, kompensation til vikaren |
| P7 | Månedens afslutning: timer → løn → faktura | Kontroller, rettelser, tidsforbrug, typiske fejl |
| P8 | Ny vikar: fra ansøgning til første vagt | Trin, dokumenter, flaskehalse |
| P9 | Opfølgning på attester og kurser | Hvor holdes overblikket i dag? |
| P10 | Klage eller dårlig feedback | Forløb og dokumentation |
| P11 | Døgnvagter og sovende nattevagter | Hvordan registreres, lønnes og faktureres de? |

## 6. Regler og opsætning

- [ ] Gældende overenskomster og lokalaftaler pr. medarbejdergruppe
- [ ] Regler for afrunding af tid og beløb; pauser (betalt/ubetalt)
- [ ] Minimumstimer pr. vagt; tilkalde- og akuttillæg; kørsel
- [ ] Aflysningsregler over for kunder og vikarer
- [ ] Helligdage og særlige dage (juleaften, nytårsaften, 1. maj, grundlovsdag)
- [ ] Regler for hviletid, som CAS håndhæver – og hvor I manuelt afviger
- [ ] Regler for godkendelse af timer (hvem, frister, hvad sker der uden godkendelse?)
- [ ] Faktureringsregler: frekvens, gruppering, betalingsfrister, EAN, rekvisitionsnumre
- [ ] Brugerroller og rettigheder i CAS
- [ ] Skabeloner til sms, mail og notifikationer

## 7. Tal til baseline

Tallene bruges til at fastlægge mål (se [01, afsnit 6](01-produktvision.md)) og til at dimensionere systemet.

- [ ] Tid fra bestilling til besat vagt – akut og planlagt
- [ ] Bemandingsgrad pr. måned; antal ubesatte vagter
- [ ] Andel vagter aflyst af kunde hhv. vikar; udeblivelser
- [ ] Andel vagter besat med en vikar, der har været på stedet før
- [ ] Antal rettelser i løn og fakturaer pr. måned
- [ ] Dage fra periodens udløb til faktura er sendt
- [ ] Skønnet administrativt tidsforbrug på booking, timer, løn og fakturering
- [ ] Fordeling af vagter på døgn, ugedag og måned
- [ ] Antal sms'er og opkald pr. besat vagt (skøn)

## 8. Spørgsmål til CAS-leverandøren

- [ ] Findes der et **API** eller anden maskinel adgang til data?
- [ ] Kan der leveres et **komplet dataudtræk** – i hvilket format, hvor hurtigt og til hvilken pris?
- [ ] Kan udtræk **planlægges** (dagligt/hver time) i en overgangsperiode?
- [ ] Hvad siger **kontrakten** om opsigelsesvarsel, udlevering og sletning af data ved ophør?
- [ ] Hvor længe opbevarer CAS data efter ophør, og kan sletning dokumenteres?
- [ ] Kan vedhæftede **dokumenter** (attester, beviser, kontrakter) trækkes ud samlet?
- [ ] Hvordan er koblingen til Dinero og løn teknisk sat op hos jer?

## 9. Det, I savner – og det, I ikke vil undvære

- [ ] De ti største irritationsmomenter i hverdagen
- [ ] Regneark, lister og sedler, der lever ved siden af CAS – og hvorfor
- [ ] Funktioner i CAS, der fungerer godt og skal bevares
- [ ] Det, vikarer og kunder oftest spørger eller klager om

## 10. Fra de øvrige systemer

| System | Det, jeg har brug for |
|---|---|
| **Intect** | Liste over lønarter; lønperioder; hvordan medarbejdere oprettes; om der bruges import eller API i dag; adgang til testmiljø |
| **Dinero** | Abonnementstype; vareliste; hvordan kunder og EAN-oplysninger er registreret; eksempel på faktura til kommunal kunde |
| **Microsoft 365** | Hvilke fælles postkasser modtager bestillinger; hvem administrerer Entra |
| **Telavox** | Hvilke numre og køer bruges til booking og akutvagt; om optagelse eller transskription er slået til |
| **WorkWiser** | Kursuskatalog; hvordan gennemførelser kan trækkes ud; kontaktperson hos leverandøren |
| **CRM** | Læseadgang til repositoriet (se [04](04-sammenhaeng-med-crm.md)) |

## 11. Foreslået rækkefølge

1. **Uge 1:** Afsnit 1, A1–A10 og adgang til CRM-repositoriet.
2. **Uge 2:** Skærmoptagelser af P1, P5 og P7 – de tre processer med størst betydning for arkitekturen.
3. **Uge 2–3:** Spørgsmål til CAS-leverandøren (afsnit 8) – svarene afgør migreringsstrategien.
4. **Løbende:** Resten, efterhånden som modulerne skal specificeres.
