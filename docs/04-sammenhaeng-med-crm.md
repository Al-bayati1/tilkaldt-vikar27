# 04 · Sammenhæng med det eksisterende CRM

> **Vigtigt forbehold:** Jeg har **ikke** haft adgang til `Al-bayati1/tilkaldt-business-compass`. Forsøget på at tilknytte repositoriet med læseadgang blev afvist af sessionens tilladelsesregler. Alt i dette kapitel bygger derfor på din beskrivelse af CRM'et – ikke på koden. Kapitlet beskriver målbillede, principper og beslutningsveje; de konkrete valg kan først låses efter en gennemgang (se afsnit 11).
>
> **Sådan giver du adgang:** Start en ny session, hvor **begge** repositories er valgt, eller godkend tilknytningen, når jeg anmoder om den. Jeg skal kun bruge **læseadgang** – CRM'et ændres ikke.

## 1. Målbilledet: én platform, flere applikationer

Brugerne skal opleve **ét Tilkaldt-system** med flere arbejdsområder – ikke to systemer, der er koblet sammen.

```mermaid
flowchart TB
  subgraph Oplevelse["Én oplevelse"]
    direction LR
    A1[CRM<br/>salg · tilbud · aftaler]
    A2[Vikar27<br/>bemanding · drift · økonomi]
    A3[Apps og portal<br/>vikar · kunde · drift]
  end
  subgraph Faelles["Fælles fundament"]
    direction LR
    F1[Login og brugere]
    F2[Roller og rettigheder]
    F3[Fælles kerne:<br/>kunder · afdelinger · kontakter<br/>aftaler · prislister]
    F4[Designsystem]
    F5[AI-gateway]
    F6[Opgaver · aktivitet · søgning]
  end
  A1 & A2 & A3 --> Faelles
```

Fire kendetegn ved målbilledet:

1. **Ét login** – skift mellem CRM og Vikar27 uden ny pålogning.
2. **Én kunde** – en afdeling, en kontaktperson og en pris findes ét sted.
3. **Ét udseende** – samme komponenter, samme mønstre, samme genveje.
4. **Én tråd** – en kundes historik (salg, bestillinger, feedback, mails, opkald) kan ses samlet, uanset hvor den er opstået.

## 2. Hvem ejer hvilke data

Grundreglen er **ét skrivested pr. oplysning**. Bemærk nuancen: Det handler om ét sted i *data* – ikke nødvendigvis ét sted i *brugerfladen*. En disponent skal kunne rette en kontaktpersons telefonnummer kl. 02 uden at skifte system; rettelsen udføres blot gennem kernens egen kommando og valideres ét sted.

| Oplysning | Ejer | Vikar27's rolle | Andre aftagere |
|---|---|---|---|
| Kunde (juridisk enhed, CVR) | Fælles kerne / CRM | Læser | Dinero (kontakt) |
| Afdeling (adresse, EAN, fakturareference) | Fælles kerne / CRM | Læser; foreslår rettelser | Dinero |
| Kontaktpersoner og deres roller | Fælles kerne / CRM | Læser; kan oprette via kernens kommando | Kundeportal |
| Samarbejdsaftale (vilkår, gyldighed) | CRM | Læser de **strukturerede driftsvilkår** | – |
| Prisliste (strukturerede priser med gyldighed) | CRM | Læser; beregningsmotoren anvender | Kundeportal (prisoverslag) |
| Tilbud og salgsmuligheder | CRM | Modtager »vundet«-hændelse | – |
| Arbejdsstedsprofil (krav, praktik, intro, tilbudsstrategi) | **Vikar27** | Ejer | CRM viser |
| Indsatser, bestillinger, vagter | **Vikar27** | Ejer | CRM viser nøgletal |
| Medarbejdere, kompetencer, dokumenter | **Vikar27** | Ejer | CRM viser evt. profiler til tilbud |
| Timer, løn- og fakturagrundlag | **Vikar27** | Ejer | Intect, Dinero |
| Bogførte fakturaer og betalinger | Dinero | Læser status | CRM viser |
| Feedback og klager | **Vikar27** | Ejer | CRM (kundesundhed) |
| Mail, kalender | Microsoft 365 | Kobler til vagt/person | CRM kobler til kunde |
| Opgaver og aktivitetslog | Fælles kerne | Læser og skriver egne typer | CRM tilsvarende |

> **Opmærksomhedspunkt – Dinero som tredje kunderegister:** CAS læser i dag kunder og varer fra Dinero. Det betyder, at kundedata allerede nu kan findes tre steder (CRM, CAS, Dinero). I målbilledet er kernen master, og Dinero-kontakter oprettes og vedligeholdes derfra – aldrig omvendt.

## 3. Tre mulige integrationsmodeller

| | **A · Fælles database og identitet** | **B · Adskilte systemer med API og hændelser** | **C · Samlet kodebase (ét repository)** |
|---|---|---|---|
| Idé | CRM og Vikar27 deler én Postgres og én brugerbase. Hvert system har egne skemaer; den fælles kerne er et selvstændigt skema | Hvert system har egen database. Kerne-data synkroniseres via API og hændelser | Som A, men begge applikationer og alle fælles pakker ligger i ét repository |
| Dobbeltregistrering | Umulig – der er kun én række | Mulig; kræver synkronisering og konflikthåndtering | Umulig |
| Fælles login | Naturligt | Kræver en fælles identitetsudbyder mellem to brugerbaser | Naturligt |
| Kobling | Fælles kerne skal ændres koordineret | Løs | Tættest |
| Driftsrisiko | Ét nedbrud rammer begge | Uafhængig drift | Som A |
| Indsats nu | Moderat | Højest (synkronisering er dyrt at gøre rigtigt) | Høj (flytning af CRM) |
| Egnet når | CRM bygger på Postgres og kan dele database | CRM bygger på en anden teknologi, som ikke kan dele | Når begge systemer er modne |

### Anbefaling

**Model A som mål – med en skarp kontrakt imellem.** For en virksomhed af Tilkaldts størrelse er synkronisering mellem to databaser den dyreste og mest fejlbehæftede måde at undgå dobbeltregistrering på. Én database fjerner problemet i stedet for at håndtere det.

For at undgå, at de to systemer filtres sammen, gælder tre regler:

1. **Vikar27 læser aldrig CRM's tabeller direkte**, men gennem **versionerede visninger** (fx `core_api.customer_v1`). Visningerne er kontrakten.
2. **Kontrakttest i begge repositories:** En CRM-ændring, der bryder en visning, fejler automatisk, før den kan udrulles.
3. **Vikar27 skriver kun i egne skemaer.** Ændringer i kernen sker gennem kernens egne kommandoer.

**Model C** er et naturligt senere skridt, når Vikar27 er i drift – de fælles pakker (designsystem, rettigheder, kontrakter, AI) trækker i den retning. **Model B** vælges kun, hvis gennemgangen viser, at CRM'ets teknologi gør A upraktisk – og da som overgangsløsning.

```mermaid
flowchart TD
  Q1{Bygger CRM på PostgreSQL<br/>med en loginløsning,<br/>der kan deles?}
  Q1 -- Ja --> Q2{Er CRM's kunde-, afdelings-<br/>og prismodel struktureret<br/>og nogenlunde stabil?}
  Q1 -- Nej --> B[Model B som overgang<br/>+ plan for fælles kerne]
  Q2 -- Ja --> A[Model A:<br/>fælles database, visninger som kontrakt]
  Q2 -- Delvist --> A2[Model A + oprydning i kernen<br/>før Vikar27 kobles på]
  A --> C[Senere: overvej model C]
  A2 --> C
```

**Indtil gennemgangen er sket**, udvikles Vikar27 isoleret mod en **efterligning af kernen** med fiktive data og de felter, der er beskrevet i afsnit 6. Det er præcis den grænseflade, den rigtige kerne senere skal opfylde – så arbejdet er ikke spildt, uanset model.

## 4. Fælles login og brugeradministration

| Brugergruppe | Login | Bemærkning |
|---|---|---|
| **Ansatte i administrationen** | Microsoft Entra (den eksisterende Microsoft 365-konto) med tofaktor | Ingen ekstra adgangskoder. Fratrådte medarbejdere mister adgang, når Microsoft-kontoen lukkes |
| **Vikarer** | MitID ved oprettelse (identitetsbekræftelse) og ved følsomme handlinger (kontraktunderskrift, ændring af bankkonto). Daglig adgang med adgangsnøgle/biometri | MitID ved hvert login ville give friktion og stykomkostning uden tilsvarende gevinst |
| **Kundekontakter** | Engangskode på mail/sms; større kunder kan bruge eget organisationslogin | Ingen adgangskoder at glemme |
| **Skærme** | Parret enhed med skrivebeskyttet adgang | Se [08](08-ux-og-designkoncept.md) |

**Én identitetsudbyder** betjener CRM, Vikar27, portal og apps. Hvilken, afhænger af CRM:

- Bruger CRM allerede en loginløsning oven på Postgres, udvides den med Entra-login, MitID-broker og engangskoder.
- Ellers er Microsoft Entra (ansatte) kombineret med Entra External ID (vikarer og kunder) et nærliggende valg i en Microsoft-virksomhed.

**Brugeradministration samles ét sted:** oprettelse, roller, afgrænsning, spærring og adgangsoversigt – for begge systemer. Tildeling og fratagelse af adgang logges.

## 5. Fælles adgangsrettigheder

Rettigheder består af **rolle × afgrænsning × dataklasse**.

| Rolle | Typisk afgrænsning | Eksempler på adgang |
|---|---|---|
| Administrator | Hele virksomheden | Brugere, regler, integrationer |
| Leder | Hele virksomheden | Alt driftsmæssigt, nøgletal, godkendelse af tilsidesættelser |
| Disponent / akutvagt | Evt. kundeområde | Bestillinger, vagter, tilbud, medarbejderprofiler (uden klasse C) |
| HR / rekruttering | – | Kandidater, kontrakter, dokumenter, klasse C efter behov |
| Løn og økonomi | – | Timer, regelsæt, perioder, løn- og fakturagrundlag |
| Kvalitet | – | Kompetencer, feedback, opfølgningssager |
| Salg / kundeansvarlig | Egne kunder | CRM; læser driftsnøgletal for egne kunder |
| Vikar | Sig selv | Egne data, egne vagter, tilbud |
| Kunde – bestiller | Egne afdelinger | Bestille, se status |
| Kunde – godkender | Egne afdelinger | Godkende timer |
| Kunde – administrator | Egen organisation | Egne brugere, forbrugsoverblik |
| Skærm | Ét kontor | Kun forud definerede, minimerede visninger |

- Kataloget over rettigheder er **én fælles pakke** (`authz`), som både CRM og Vikar27 bruger – så »disponent« betyder det samme begge steder.
- Rettigheder håndhæves i API'et og igen i databasen.
- Adgang til **klasse C-data** (CPR, attestkontrol m.m.) kræver særskilt rettighed, og hver læsning logges.
- **AI har ingen egne rettigheder.** En AI-funktion handler altid inden for den kaldende brugers adgang.

## 6. Kontrakten: hvad Vikar27 har brug for fra kernen

Dette er den vigtigste grænseflade mellem systemerne. Hvis CRM i dag gemmer nogle af disse oplysninger som fritekst eller i dokumenter, skal de struktureres.

| Objekt | Nødvendige felter |
|---|---|
| **Kunde** | Id, navn, CVR, type, status, kundeansvarlig |
| **Afdeling** | Id, kunde, navn, besøgsadresse (med koordinater), EAN/GLN, fakturareference/rekvisition, fakturamodtager, status |
| **Kontaktperson** | Id, person, afdeling(er), rolle (bestiller, godkender, økonomi), kontaktkanaler, portaladgang |
| **Aftale – driftsvilkår** | Gyldighed; aflysningsregler (frister og satser); regler for timegodkendelse (hvem, frist, om tavshed er accept); faktureringsregler (frekvens, gruppering, betalingsfrist); krav til svartid; eventuel automatik |
| **Prisliste** | Gyldighed; pris pr. faggruppe × tidsrum × dagtype; regler for sovende tid og døgnvagt; akut- og helligdagstillæg; kørsel og gebyrer; momsbehandling; regulering |
| **Indsatsgrundlag** (fra vundet tilbud) | Afdeling, periode, dækningsmønster, faggrupper, særlige krav, aftalt pris, budget |

**Den sværeste del er prislisten.** Beregningsmotoren kan kun fakturere korrekt, hvis prisen er *beregnelig*. En pris, der står som »efter aftale« i et tilbudsdokument, skal oversættes til en struktureret regel, før første vagt kan afregnes automatisk.

## 7. Fælles designsystem

- **Én pakke** med designvariabler (farver, typografi, afstande, ikoner) og komponenter, som begge webapplikationer bruger.
- **Mobilappen deler variablerne**, men har egne komponenter tilpasset telefonen.
- Fælles **mønstre** dokumenteres: detaljepanel, tidslinje, statusmærker, kommandopalette, tomme tilstande, fejlmeddelelser.
- Udgangspunktet er CRM'ets nuværende udtryk. Gennemgangen skal vise, om det kan løftes direkte, eller om der skal ryddes op først.

Konceptet er beskrevet i [08 · UX og designkoncept](08-ux-og-designkoncept.md).

## 8. Fælles AI-infrastruktur

Én **AI-gateway** for hele virksomheden:

| Fælles | Systemspecifikt |
|---|---|
| Nøgler, modelvalg og omkostningsstyring | Værktøjer: CRM registrerer sine (»find salgsmulighed«), Vikar27 sine (»find egnede medarbejdere«) |
| Pseudonymisering og filtrering af følsomme data | Instruktioner og evalueringer pr. funktion |
| Log over AI-anvendelse og menneskelige beslutninger | – |
| Politikker for, hvad AI må gøre uden godkendelse | – |
| Evalueringsramme og versionsstyrede instruktioner | – |

Fordelen er, at en assistent kan besvare spørgsmål **på tværs**: »Hvordan går det med Egelunden?« samler salg, bemanding, feedback og økonomi – med brugerens egne rettigheder. Se [07 · AI-strategi](07-ai-strategi.md).

## 9. Sikker dataudveksling

| Model | Mekanisme |
|---|---|
| **A (fælles database)** | Ingen udveksling – adgang via versionerede visninger og rettighedsregler. Hændelser (»aftale vundet«, »prisliste ændret«) leveres via den fælles udbakke |
| **B (adskilte systemer)** | Krypteret API mellem systemerne med tjenestelogin og kortlivede adgangstegn; hændelser med signatur og idempotensnøgle; versionerede skemaer; overvågning af forsinkelse og afvigelser; natlig afstemning |
| **Fælles for begge** | Mindst mulig data pr. formål; al tværgående adgang logges; ingen følsomme medarbejderdata flyder til CRM |

## 10. Sammenhængende arbejdsprocesser

De tværgående forløb er beskrevet i [05, afsnit 6](05-moduler-og-processer.md). Hertil kommer fire fælles brugerfladeelementer:

1. **Programskifter** i topbjælken – ét klik mellem CRM og Vikar27, med bevaret kontekst (står du på en kunde i CRM, lander du på samme kundes drift i Vikar27).
2. **Fælles søgning** på tværs af kunder, kontaktpersoner, medarbejdere, vagter og dokumenter.
3. **Fælles opgaveliste** – en opgave kan udspringe af et salg eller en vagt, men ligger i samme indbakke.
4. **Fælles tidslinje pr. kunde** – salg, aftaler, bestillinger, feedback, mails og opkald i kronologisk rækkefølge.

## 11. Det, jeg skal undersøge i CRM-repositoriet

| # | Spørgsmål | Afgør |
|---|---|---|
| 1 | Teknologi: sprog, rammeværk, database, hosting, region | Model A, B eller C |
| 2 | Login: udbyder, brugertabeller, roller, tofaktor | Fælles identitet |
| 3 | Datamodel for kunder, afdelinger, kontaktpersoner | Om kernen kan genbruges direkte |
| 4 | Datamodel for prislister og aftaler – struktureret eller fritekst? | Omfanget af arbejdet med kontrakten i afsnit 6 |
| 5 | Rettighedsmodel og eventuelle databasepolitikker | Fælles rettighedskatalog |
| 6 | Designsystem: komponentbibliotek, variabler, mønstre | Fælles designpakke |
| 7 | AI-anvendelse: hvordan kaldes Claude, hvor ligger nøgler og log | Fælles AI-gateway |
| 8 | Microsoft 365-integration (mail, kalender) | Genbrug frem for dublering |
| 9 | Opgaver og aktivitetslog | Fælles opgave- og tidslinjemodel |
| 10 | Udrulning, miljøer, tests, migreringspraksis | Fælles udviklingsproces |
| 11 | Kodekvalitet og modenhed | Om kernen bør stabiliseres, før Vikar27 kobles på |
| 12 | Persondata i CRM og eksisterende sikkerhedsforanstaltninger | Fælles sikkerhedsniveau |

Gennemgangen er rent læsende og kan gennemføres på én arbejdssession. Resultatet bliver et opdateret kapitel 04 og en låst arkitekturbeslutning.

## 12. Faldgruber

- **At koble for tidligt.** Vikar27 bør ikke afhænge af en kerne, der stadig ændrer form hver uge. Kontrakten (afsnit 6) skal stabiliseres først.
- **At lade to systemer eje samme oplysning »midlertidigt«.** Midlertidige dobbeltregistreringer bliver permanente.
- **At dele database uden at dele disciplin.** Fælles database kræver fælles regler for migreringer, navngivning og test.
- **At glemme Dinero og CAS i ligningen.** Kundedata skal ryddes op på tværs af alle fire kilder før migrering.
