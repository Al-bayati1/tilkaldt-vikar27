# 09 · Mobilapps

> **Status:** Anbefaling til beslutning. Versions- og butiksoplysninger er fra november 2026 og er overvejende indhentet fra søgeresultater; de bekræftes i fase 0.

## 1. Anbefalingen kort

| Spørgsmål | Anbefaling |
|---|---|
| Teknologi | **React Native med Expo** – én kodebase til iPhone og Android |
| Antal apps | **Én app med tre rollebaserede oplevelser** (vikar, kunde, drift) – forberedt til at kunne deles i flere apps senere |
| Rækkefølge | 1) Vikar · 2) Drift/akutvagt · 3) Kunde (efter kundeportalen på web) |
| Tidskritiske tilbud | Tidsfølsomme notifikationer **med sms som reserve** |
| Offline | Læsning virker uden net; vagtaccept kræver forbindelse |
| Følsomme data | Gemmes ikke på telefonen |

## 2. Valg af teknologi

| Mulighed | Vurdering |
|---|---|
| **React Native + Expo** | **Vælges.** Samme sprog (TypeScript) som web og server. Deler typer, valideringsregler, regelkerne og designvariabler. Modent økosystem for push, biometri, kamera, kalender, dybe links og løbende opdatering uden ny butiksgodkendelse. MitID via broker er standard OpenID Connect og passer godt. |
| Flutter | Teknisk solid, men kræver et andet sprog (Dart) og deler intet med web og CRM. For et lille team er det en reel ekstraomkostning. |
| Kotlin/Compose Multiplatform | Modent på iPhone siden 2025, men kræver Kotlin-kompetencer, teamet ikke har. |
| To native apps | To kodebaser til tre målgrupper er ikke realistisk. |
| Webapp på hjemmeskærm (PWA) | **Uegnet til vikarer:** Notifikationer på iPhone virker kun for installerede webapps, uden tidsfølsom prioritet og med kendte stabilitetsproblemer. Akutte tilbud, der ikke når frem, er forretningskritisk. *Velegnet* som første version af kundeportalen. |

## 3. Én app eller tre?

Du har beskrevet tre apps. Min anbefaling er **tre oplevelser i én app** – i hvert fald fra start.

| | Én app, tre roller | Tre separate apps |
|---|---|---|
| Vedligehold | Én udgivelse, én godkendelse, én notifikationsopsætning | Tre af hver |
| Brugeroplevelse | Login afgør oplevelsen; ingen ser de andres funktioner | Tydeligere butiksprofil pr. målgruppe |
| Butiksgodkendelse | Apple kræver demoadgang pr. rolle. En app med åben vikaransøgning og kundebestilling har et tydeligt offentligt formål | En ren intern administrationsapp risikerer afvisning og henvisning til privat distribution |
| Brand | Én tilstedeværelse: »Tilkaldt« | Tre navne at kommunikere |
| Fleksibilitet | Kan deles senere uden omskrivning | – |

**Sådan forberedes en senere opdeling:** Koden organiseres fra start i tre funktionsområder med en byggevariant, så en separat vikar- eller kundeapp kan udgives som en konfigurationsændring – fx hvis kunderne ønsker en renere app, eller hvis produktsporet kræver det.

**Ved et senere softwareprodukt:** Apples regler vanskeliggør mange næsten ens apps fra samme udgiver. Standardløsningen er derfor én flerkundeapp med kundens farver og logo *i* appen; egne butiksapps pr. bureau kun som tilvalg under bureauets egen udviklerkonto.

## 4. Funktioner pr. rolle

### Vikar – samme funktioner som i den nuværende app

Vikarerne skal have de samme funktioner som i dag. Tabellen bygger på skærmbilleder af den nuværende vikarapp (oversigt, akutliste og menu) og viser, hvor hver funktion findes i Vikar27, og hvad den hænger sammen med. Alle rækker er bygget i prototypen.

| I den nuværende app | I Vikar27 | Hænger sammen med |
|---|---|---|
| Oversigt | Oversigt med de samme kort i samme rækkefølge | Alt nedenfor |
| Mine vagter (op til 5 kommende, se alle) | Mine vagter – med briefing og sygemelding | Disponentens vagtstatus og partnerens bestilling |
| Min interesse | Min interesse – kan fortrydes | Disponenten ser interessen med det samme og kan tildele vagten |
| Ledige vagter | Ledige vagter – kun vagter, vikaren er uddannet til, med løn og regelkontrol | De samme vagter, som står i disponentens kø |
| Akutliste (7 dage, dag/aften/nat) | Akutliste med samme opdeling | Disponenten ser, hvem der står på listen til vagtens tidsrum |
| Tilgængelighed | Tilgængelighed – 7 dage på oversigten og 4 uger samlet | Akutlisten og disponentens kandidatliste |
| Mine timer | Mine timer – bekræft timer, se løn og godkendelsesstatus | Partnerens godkendelse |
| Beskeder | Beskeder – samtale med kontoret | Disponentens skærm, med ulæst-tælling begge veje |
| Notifikationer | Notifikationer – hver fører hen til det, den handler om | Tilbud, tildeling, godkendte timer og beskeder |
| Kontakt | Kontakt – akutvagt og kontor | Beskeder |
| Indstillinger | Indstillinger – notifikationer, kalender og dokumenter | – |
| Nyt i appen | Nyt i appen | – |
| Log ud | Log ud – i menuen og under Indstillinger | – |

**Regler, der binder funktionerne sammen.** De er skrevet som rene funktioner med automatiske test (`src/prototype/logic.ts`):

1. **Ledige vagter og disponentens kø er de samme vagter.** Vikaren ser dem, hun er uddannet til.
2. **11 timers hvile og overlap** kontrolleres mod vikarens egne vagter – i appen, og igen når disponenten tildeler.
3. **Kendte steder tages med ét tryk; ukendte kræver interesse.** Så kan disponenten aftale en introduktion.
4. **Interesse ses hos disponenten med det samme.** Tildeling giver vikaren en notifikation og flytter vagten til Mine vagter.
5. **En vagt erstatter pladsen på akutlisten** i samme tidsrum, og man kan ikke skrive sig på akutlisten, hvor man har en vagt.
6. **Akutliste og tilgængelighed følges ad:** En plads på akutlisten gør dagen ledig, og en dag, der meldes optaget, rydder akutlisten den dag.
7. **Sygemelding frigiver vagten straks,** starter erstatningen og giver partneren besked – uden at oplyse årsagen.
8. **Bekræftede timer går til partneren.** Godkendelsen ses i Mine timer og giver en notifikation.
9. **Et nej til et tilbud har ingen konsekvenser,** og en vagt, en kollega tager, giver besked til dem, der var tilbudt eller havde vist interesse.

**Bevidste forskelle fra i dag:**

| I dag | I Vikar27 | Begrundelse |
|---|---|---|
| Sygemelding sker ved at ringe | Sygemelding i appen; ved under to timer til vagtstart ringer man også | Vagten frigives med det samme, døgnet rundt |
| Alle vagter kræver interesse og valg | Kendte steder kan tages med ét tryk | Hurtigere besættelse, hvor kendskabet er på plads |
| Lønnen ses bagefter | Forventet løn vises, før man svarer | Færre spørgsmål og højere svarprocent |
| Reglerne kontrolleres af disponenten | Appen viser selv, hvorfor en vagt ikke kan tages | Ingen forgæves interesse |
| Notifikationer hober sig op | Hver notifikation fører et sted hen og kan markeres læst samlet | Det vigtige drukner ikke |

**Det, jeg ikke har set endnu:** undersiderne Vagter, Mine timer, Beskeder, Notifikationer og Indstillinger i den nuværende app. De er bygget efter bedste skøn og bør sammenholdes med skærmbilleder (se [12](12-cas-informationsbehov.md)).

Tabellen herunder viser, hvad der hører til første version, og hvad der kommer senere.

| Funktion | Første version | Senere |
|---|---|---|
| Tilbud: se, acceptér, afslå med ét tryk | ● | |
| Mine vagter og kalender; synkronisering til telefonens kalender | ● | |
| Ledige vagter, jeg er kvalificeret til; anmod eller straksbook | ● | |
| Tilgængelighed og ønsker | ● | |
| Vagtbriefing: adresse, rute, kontakt, praktisk, intromateriale | ● | |
| Bekræft timer ved vagtens afslutning; begrund afvigelser | ● | |
| »Jeg er syg« | ● | |
| Beskeder med administrationen | ● | |
| Dokumenter: se udløb, fotografér og upload | ● | |
| Lønforhåndsvisning pr. vagt | ● | |
| Lønoverblik og beregningsspor | | ● |
| Vagtbytte | | ● |
| Digitalt ID-kort med QR | | ● |
| Tryghedstjek ved alenearbejde | | ● |
| Kompetencestier og kurser (WorkWiser) | | ● |
| Assistent: »Hvorfor fik jeg dette beløb?« | | ● |

### Drift / akutvagt

| Funktion | Første version | Senere |
|---|---|---|
| Kø over behov, sorteret efter risiko | ● | |
| Opret bestilling; start tilbudsstrategi; tilbyd direkte | ● | |
| Se forslag med forklaring og udelukkelsesårsager | ● | |
| Ring og skriv til vikar/kunde direkte fra vagten | ● | |
| Håndtér sygemelding og erstatning | ● | |
| Godkend tilsidesættelser (ledere) | ● | |
| Dagens nøgletal | ● | |
| Godkendelser fra indbakken | | ● |
| Stemmestyret oprettelse af bestilling | | ● |

### Kunde

| Funktion | Portal (web) | App |
|---|---|---|
| Bestil vagt – enkelt, gentaget, »som sidst« | ● | ● |
| Følg status i realtid | ● | ● |
| Se bookede vagter og hvem der kommer | ● | ● |
| Ønsk bestemte medarbejdere; favoritter | ● | ● |
| Godkend timer – enkeltvis eller samlet | ● | ● |
| Feedback efter vagt | ● | ● |
| Beskeder med Tilkaldt | ● | ● |
| Forbrug og fakturagrundlag | ● | |
| Brugerstyring for egen organisation | ● | |

Kunden får **portalen først**: Mange bestillere sidder ved en computer, og en webportal kræver ingen installation. Appen tilføjer notifikationer og hurtig godkendelse.

## 5. Notifikationer

Et vagttilbud, der ikke bliver set, er en vagt, der ikke bliver besat. Notifikationer er derfor en kernefunktion – ikke et tillæg.

| Type | Kanal | Bemærkning |
|---|---|---|
| Akut vagttilbud | Tidsfølsom push → **sms efter kort frist uden reaktion** | Tidsfølsomme notifikationer bryder gennem »Forstyr ikke«-fokus, hvis brugeren tillader det. Apples »kritiske alarmer« kræver særlig tilladelse, som normalt kun gives til sundhed og sikkerhed – planlæg ikke efter den |
| Almindeligt tilbud | Push | |
| Ændring eller aflysning af egen vagt | Push + sms | |
| Påmindelse før vagt | Push | |
| Timer til godkendelse (kunde) | Push / mail | Samles – ikke én pr. vagt |
| Dokument udløber | Push + mail | |
| Beskeder | Push | |

- **Medarbejderen bestemmer selv** kanaler og stilletider – undtagen for ændringer i egne bekræftede vagter.
- **Intet følsomt indhold** i selve notifikationen: »Nyt vagttilbud« – detaljerne vises efter oplåsning.
- Leveringsstatus registreres, så systemet ved, om et tilbud faktisk nåede frem, og kan skifte kanal.
- Tilbud sendes som udgangspunkt kun inden for de tidsrum og med det varsel, der følger af ansættelsesvilkårene (se [10](10-sikkerhed-gdpr-lovgivning.md)).

## 6. Dårligt net og offline

| Handling | Uden forbindelse |
|---|---|
| Se egne vagter, briefing og kontaktoplysninger | **Virker** – gemt lokalt |
| Bekræfte timer, check ind/ud, skrive besked | **Sættes i kø** og sendes, når der er forbindelse. Hver handling har en unik nøgle, så den aldrig udføres to gange |
| Acceptere et tilbud | **Kræver forbindelse.** Serveren afgør, hvem der kom først – appen viser tydeligt, at svaret afventer |

Det er bevidst enkelt: en lokal kopi af det, brugeren selv har brug for, og en udbakke til handlinger. Egentlig tovejs-synkronisering af en lokal database er kun nødvendig, hvis arbejde uden net i længere tid viser sig at være et reelt behov – og kan da tilføjes.

## 7. Sikkerhed på telefonen

- **Oplåsning med biometri** eller kode ved åbning; automatisk lås efter inaktivitet.
- **Adgangstegn i telefonens sikre nøglelager** – aldrig i almindeligt applager.
- **Ingen klasse C-data på enheden:** CPR, bankoplysninger og attestoplysninger vises aldrig i appen ud over, hvad brugeren selv har indtastet, og gemmes ikke lokalt.
- **Dokumenter** åbnes via kortlivede, personlige links og mellemlagres ikke.
- **Fjernudlogning** ved mistet telefon og ved fratrædelse.
- **Arbejdsstedsoplysninger** (fx adgangsforhold) vises kun for den tildelte medarbejder og kun i et afgrænset tidsrum omkring vagten.

## 8. Check ind og ud

| Metode | Vurdering |
|---|---|
| **Manuel bekræftelse** | Standard. Planlagt tid bekræftes med ét tryk |
| **QR-kode på arbejdsstedet** | God dokumentation uden positionsdata. Kan kombineres med digitalt ID-kort |
| **Positionskontrol i øjeblikket** | Appen kontrollerer *ved* check-in, om telefonen er ved arbejdsstedet, og gemmer kun svaret ja/nej |
| **Løbende positionssporing** | **Fravælges.** Uforholdsmæssigt indgribende, kræver særlig butiksgodkendelse og skaber mistillid |

Check-in er en **kontrolforanstaltning** over for medarbejdere og kræver saglig begrundelse, forudgående information og varsling (se [10](10-sikkerhed-gdpr-lovgivning.md)). Den bør kun aktiveres for kunder, der kræver det.

## 9. Login

- **Første gang:** MitID bekræfter identiteten. Skiftet mellem Vikar27 og MitID-appen kræver, at appens webadresser registreres hos brokeren – det har en vis leveringstid og bør bestilles tidligt.
- **Dagligt:** biometri/adgangsnøgle.
- **Følsomme handlinger** (underskrift af kontrakt, ændring af bankkonto): ny MitID-bekræftelse.

## 10. Udgivelse og drift

- **Løbende opdateringer** af appens indhold og logik uden ny butiksgodkendelse; egentlige nye versioner efter fast kadence.
- **Testspor:** intern test → pilotgruppe af vikarer → alle.
- **Butiksgodkendelse:** demobrugere for hver rolle, tydelig beskrivelse af formål, og en åben vej ind (ansøgning som vikar; kontakt som kunde).
- **Versionskrav:** Serveren kan kræve en minimumsversion, så en kritisk fejl ikke lever videre på gamle installationer.
- **Måling:** leveringsrate for notifikationer, svartid på tilbud, fejlrate og andel aktive brugere pr. uge.

## 11. Risici

| Risiko | Modtræk |
|---|---|
| Vikarerne tager ikke appen til sig | Involvér en pilotgruppe fra første prototype; lønforhåndsvisning og relevante tilbud som tydelig gevinst; sms som bro i overgangen |
| Notifikationer når ikke frem | Leveringsovervågning, sms-reserve, vejledning i telefonens indstillinger ved første brug |
| Butiksafvisning | Offentligt formål i appen; privat distribution som reserveplan for driftsdelen |
| To apps i en overgangsperiode (CAS og Vikar27) | Kort pilot pr. kundegruppe; klar besked om, hvilken app der gælder for hvilke vagter (se [13](13-migrering-fra-cas.md)) |
| Ældre telefoner | Fastlagt minimumsversion af iOS og Android; kundeportalen på web som alternativ |

## 12. Kilder

Indhentet november 2026; de fleste kunne kun læses som søgeuddrag og skal genbekræftes.

- Expo: [SDK 58](https://expo.dev/changelog/sdk-58) · [afsendelse af notifikationer](https://docs.expo.dev/push-notifications/sending-notifications/)
- Apple: [retningslinjer for butiksgodkendelse](https://developer.apple.com/app-store/review/guidelines/) · [privat og ikke-listet distribution](https://support.apple.com/guide/deployment/dep36d738732/web)
- Google: [private apps i administreret Google Play](https://support.google.com/googleplay/work/answer/6145139)
- MitID i apps: [Signicat – skift mellem apps](https://developer.signicat.com/identity-methods/mitid/integration-guide/app-switching/) · [Signaturgruppen](https://signaturgruppen-a-s.github.io/signaturgruppen-broker-documentation/idps/mitid-handle-appswitch.html)
- Lokal datalagring: [PowerSync – sikkerhed](https://docs.powersync.com/resources/security)
