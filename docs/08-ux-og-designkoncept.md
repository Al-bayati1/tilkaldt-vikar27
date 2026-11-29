# 08 · UX og designkoncept

> **Status:** Koncept til afprøvning. Billederne er taget fra den **klikbare prototype** i dette repository. Den kører i browseren med opdigtede data – uden database, server og integrationer – og er ikke færdigt design. Se [README](../README.md) for, hvordan den startes.

## 1. Designprincipper

| # | Princip | I praksis |
|---|---|---|
| 1 | **Næste bedste handling** | Hver skærm svarer på: *Hvad bør jeg gøre nu?* Den primære handling er altid synlig og altid den samme farve. |
| 2 | **Undtagelser først** | Lister sorteres efter risiko og frist – ikke alfabet eller oprettelsestid. Det, der kører, fylder ikke. |
| 3 | **Bliv i konteksten** | Detaljer åbner i et sidepanel – ikke på en ny side. Man mister aldrig sin liste. |
| 4 | **Samme anatomi overalt** | Vagt, medarbejder, kunde og indsats har samme opbygning: hoved, status, næste handling, tidslinje, relationer. Lær én – kend alle. |
| 5 | **Skriv aldrig det samme to gange** | Felter forudfyldes fra aftale, skabelon og historik. Standardvalget er det mest sandsynlige. |
| 6 | **»Hvorfor?« er altid ét klik væk** | Forslag, advarsler og beløb kan foldes ud til deres begrundelse. |
| 7 | **Fortryd frem for bekræft** | Omgørlige handlinger udføres straks med mulighed for at fortryde. Bekræftelsesdialoger er forbeholdt det uigenkaldelige. |
| 8 | **Tastatur for de hurtige, tydelighed for de nye** | Alt kan nås med mus; alt hyppigt har en genvej. |
| 9 | **Ro på skærmen** | Rødt betyder »kræver handling nu« – og intet andet. Farver bærer betydning, ikke pynt. |
| 10 | **Tilgængeligt for alle** | Kontrast, skriftstørrelse, skærmlæser og betjening uden mus (WCAG 2.2 AA). Dansk først; engelsk forberedt. |

## 2. Navigation

Syv arbejdsområder – navngivet efter det, man laver, ikke efter systemets tabeller. De vises i **CRM'ets egen pilleformede topmenu**, så CRM og Vikar27 opleves som ét system. Menuen er **rollebaseret**: En disponent ser Bemanding og Vikarer, en sælger ser Salg – ingen ser flere punkter, end de bruger.

| Område | Indhold | Primær bruger |
|---|---|---|
| **I dag** | Personligt driftsoverblik: det, der kræver *min* handling, sorteret efter frist | Alle interne |
| **Bemanding** | Behov, vagter, tilbud, indsatser, vagtplan | Disponenter |
| **Mennesker** | Medarbejdere, kandidater, tilgængelighed | Disponenter, HR |
| **Kunder** | Arbejdssteder, aftaler (fra CRM), kontaktpersoner, forbrug | Disponenter, kundeansvarlige |
| **Økonomi** | Timer til godkendelse, perioder, løn- og fakturagrundlag, dækningsbidrag | Løn og økonomi |
| **Kvalitet** | Dokumenter og udløb, kompetencer, feedback, opfølgningssager | HR, kvalitet |
| **Indsigt** | Nøgletal, prognoser, rapporter, driftscenter | Ledelse |

**Altid til stede:**

- **Kommandopalette (⌘K / Ctrl+K):** søg, navigér, udfør – og spørg assistenten – fra samme felt.
- **»+ Nyt behov«:** hurtigste vej til en bestilling, fra enhver skærm.
- **Indbakke:** beskeder, godkendelser og forslag fra assistenten, der venter.
- **Roberta:** CRM'ets assistent følger med over i Vikar27 – samme navn, samme spørgefelt nederst på siden.

## 3. Bemanding – disponentens arbejdsflade

Tre kolonner: **kø → kontekst → forløb**. Disponenten arbejder sig ned gennem køen; alt, hvad der skal bruges for at træffe beslutningen, står i midten.

![Disponentens arbejdsflade: kø, kontekst og forløb](skaermbilleder/01-bemanding.png)

- **Risikomåleren** viser dækningsrisikoen: sandsynligheden for, at vagten ikke besættes i tide. Køen er sorteret efter den.
- **Døgnbåndet** viser, hvor på døgnet vagten ligger, og hvor langt der er til start. Stregen er »nu«.
- **Økonomien** – pris, løn og dækningsbidrag – står der *før* beslutningen.
- **Hver kandidat har en begrundelse**, og den øverste er foldet ud i de faktorer, der indgår i rangeringen.
- **»Kan ikke tage vagten«** viser, *hvorfor* en bestemt medarbejder ikke foreslås (fx manglende hviletid eller et udløbet kursus).
- **Forløbet og beskederne nederst** viser, hvad der er sket – også hvad systemet selv har gjort – og et svarudkast fra Roberta, som disponenten kan sende eller rette.
- **Flere pladser** på samme behov vises samlet (»2 pladser, 1 besat«).
- **Genveje som i CRM:** `J` og `K` flytter · `Enter` åbner · `E` udfører den foreslåede handling · `S` udsætter. Dertil `T` for at tilbyde direkte.

### Vagtplan – fire visninger af samme data

| Visning | Svarer på | Bruges af |
|---|---|---|
| **Kø** (standard) | Hvad skal jeg løse nu? | Disponent |
| **Arbejdssted × tid** | Hvordan er stedet dækket? Hvor er hullerne? | Disponent, kunde |
| **Medarbejder × tid** | Hvem er ledig? Hvem er tæt på grænserne? | Disponent |
| **Indsats** | Hvordan ser bemandingsplanen ud – og hvor mange forskellige ansigter? | Koordinator |

I plan-visningerne kan vagter trækkes mellem medarbejdere. Systemet viser regelkonflikter **mens man trækker** – ikke bagefter.

## 4. Medarbejderprofilen – »Kan jeg bruge Anna i aften?«

Profilens top besvarer det spørgsmål, disponenten faktisk stiller:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Anna Kjær · Social- og sundhedsassistent         ● Klar til vagter           │
│ Ønsker 25 t/uge · har 18 t denne uge · helst nat                             │
│ Næste vagt: torsdag 15–23, Egelunden     Kan tage vagt i nat (hviletid OK)   │
│ ⚠ Børneattest udløber om 21 dage                       [Tilbyd vagt] [Besked]│
├──────────────────────────────────────────────────────────────────────────────┤
│ Overblik │ Kalender │ Kompetencer og dokumenter │ Steder │ Løn │ Kvalitet │ Log│
└──────────────────────────────────────────────────────────────────────────────┘
```

| Fane | Indhold |
|---|---|
| **Overblik** | Status, ønsker, de kommende vagter, åbne opgaver, seneste kontakt |
| **Kalender** | Vagter, tilgængelighed, fravær – med timer mod ønsket omfang |
| **Kompetencer og dokumenter** | Kompetencer med kilde og gyldighed; dokumenter med udløb; kurser fra WorkWiser |
| **Steder** | Hvor Anna er introduceret, hvor ofte, favorit/fravalg – og hvilke steder hun kunne åbnes for |
| **Løn** | Lønaftale, regelsæt, seneste lønlinjer med beregningsspor (kun for berettigede roller) |
| **Kvalitet** | Feedback, opfølgning, udvikling |
| **Log** | Hvem har set og ændret hvad |

Følsomme oplysninger (CPR, bankkonto, attestkontrol) vises ikke som standard; visning kræver særskilt rettighed og logges.

## 5. Øvrige arbejdsflader

- **I dag:** Tre afsnit – *Kræver handling nu* · *Venter på andre* · *Dagen i tal*. For en leder desuden dagens AI-observationer.
- **Indsats:** Bemandingsplan som tidslinje, team med kerne/afløsere, kontinuitetsmål, forbrug mod budget, statusrapport-udkast.
- **Arbejdssted:** Krav, praktiske oplysninger, kendte medarbejdere, kommende vagter, feedback – og aftale og pris hentet fra CRM.
- **Økonomi – periodeafslutning som tjekliste:** Perioden kan først låses, når alle punkter er grønne (manglende godkendelser, afvigelser, vagter uden pris, usædvanlige beløb). Hvert punkt åbner den liste, der skal behandles.
- **Kvalitet:** Udløbskalender, kompetencematrix pr. arbejdssted (»hvem kan dække Egelunden?«), feedbackoverblik.

## 6. Assistenten i brugerfladen

Assistenten er ikke en chatboble i hjørnet, men er til stede dér, hvor den hjælper:

| Hvor | Hvordan |
|---|---|
| Kommandopaletten | »Find en SSA til Egelunden i nat« → åbner behovet med forslag |
| Tekstfelter | »Skriv udkast« – med fakta hentet fra systemet |
| Forslagskort | Forklaring og begrundelse, én linje ad gangen |
| Indbakken | AI-forslag afventer godkendelse side om side med andre opgaver |
| Lister | »Opsummér« – fx ugens feedback for en kunde |

AI-indhold er altid **tydeligt markeret**, kan altid redigeres, og kan altid bedømmes (nyttigt / ikke nyttigt).

## 7. Vikar, kunde og akutvagt – mobiloplevelsen

Uddybes i [09 · Mobilapps](09-mobilapps.md). Bærende idéer:

**Vikaren:** Appen har de samme funktioner som den nuværende vikarapp – oversigt, mine vagter, min interesse, ledige vagter, akutliste, tilgængelighed, mine timer, beskeder, notifikationer, kontakt og indstillinger – i CRM'ets stil. Et tilbud viser sted, tid, forventet løn, transporttid og kendskab og kan besvares med ét tryk. Efter vagten bekræftes timerne med ét tryk, og lønnen er forklaret linje for linje. Funktionerne og deres sammenhænge er gennemgået i [09](09-mobilapps.md).

![Vikarens app: oversigt, akutliste og tilgængelighed, menu, ledige vagter, en vagt med vist interesse og mine timer](skaermbilleder/03-vikarapp.png)

Det, vikaren gør i appen, ses straks hos disponenten. Her har vikaren vist interesse for en vagt på et sted, hun ikke er introduceret til:

![Disponenten ser vikarens interesse og kan tildele vagten](skaermbilleder/05-interesse-hos-disponent.png)

**Partneren (kunden):** Bestilling på under 20 sekunder med »som sidst«. Prisen vises før bestilling. Status følges uden at ringe, og ugens timer godkendes samlet – kun afvigelser kræver et blik.

![Partnerens app: bestilling, status og godkendelse af timer](skaermbilleder/04-partnerapp.png)

**Akutvagten:** Køen fra afsnit 3 i lommeformat – hele akutforløbet kan klares med én hånd. *(Ikke skitseret endnu.)*

De fire sider viser **det samme forløb**: Partneren bestiller kl. 18:42, tre medarbejdere får tilbuddet, og to minutter efter at Anna har set det, har hun sagt ja. I prototypen deler siderne tilstand, så hendes tryk straks ses hos disponenten, partneren og på driftscenteret.

## 8. Live-driftscenter

En fuldskærmsvisning til kontorets TV-skærme, som opdateres i realtid og skifter automatisk mellem scener.

![Live-driftscenter: scenen »Nu«](skaermbilleder/02-live-driftscenter.png)

Skitsen viser scenen »Nu« på det mest restriktive privatlivsniveau: kun tal, faggruppe, vagttype og område. Søjlerne er bemandingen time for time det næste døgn; det røde er pladser, der mangler en medarbejder.

### Scener (skifter automatisk, fx hvert 30. sekund)

1. **Nu** – dagens vagter, bemandingsgrad, ubesatte, på arbejde.
2. **Kræver handling** – ubesatte og akutte vagter med nedtælling.
3. **Kommende** – de næste 24–72 timer som dækningskurve.
4. **Advarsler** – driftsadvarsler og AI-observationer.
5. **Udvikling** – ugens og månedens nøgletal mod mål.

En akut bestilling **afbryder rotationen** og vises øverst, indtil nogen har taget den.

### Privatliv på fælles skærme

| Vises | Vises ikke |
|---|---|
| Tal, tidspunkter, faggruppe, vagttype | Borgeroplysninger af enhver art |
| Kundeområde eller arbejdssted (kan slås fra) | Medarbejderes fulde navne, kontaktoplysninger, fravær, sygdom |
| Aggregerede nøgletal | Løn, priser og dækningsbidrag pr. person |
| Generelle observationer | Feedback og opfølgningssager om enkeltpersoner |

- Tre **privatlivsniveauer** pr. skærm: *kun tal* · *tal + arbejdssted* · *tal + arbejdssted + fornavne på medarbejdere på arbejde*. Standard er det mest restriktive; valget afhænger af, hvem der kan se skærmen (besøgende, vinduer mod gaden).
- Skærmen har **egen, skrivebeskyttet adgang** til forud definerede visninger og kan teknisk ikke hente andet.
- AI-observationer til skærmen dannes kun ud fra aggregerede data.

### Teknik

En `/tv`-rute i webapplikationen, vist i en browser i kiosktilstand på en lille dedikeret computer. Skærmen parres med en kode, som en administrator godkender; adgangen er bundet til enheden, afgrænset til ét kontor og kan tilbagekaldes.

## 9. Visuelt udtryk

- **CRM'ets stil er udgangspunktet.** Skitserne følger siden »I dag« i CRM'et: baggrund, der toner fra fersken til lys blågrå; hvide kort med store runde hjørner og blød skygge; pilleformet menu med farvede ikoner; blå hovedknap og hvide pilleknapper; rød tekst til det, der haster.
- **Døgnbåndet er Vikar27's eget bidrag:** en smal bjælke, der viser, hvor på døgnet en vagt ligger. Den bruger de samme pasteller som menuens ikoner – gul for dag, fersken for aften, lilla for nat – og sovende nattevagter er skraverede.
- **Typografi:** Bricolage Grotesque til overskrifter og tal, Figtree til tekst – aflæst fra CRM-skærmbilledet ved at sammenligne med 26 skrifter.
- **Tone:** Rolig, præcis, menneskelig. Systemet taler som en kompetent kollega: »Vagten er besat – Anna møder kl. 23« frem for »Status ændret til BESAT«.
- **Farver med fast betydning:** blå = handling og valg; rød = haster eller mangler; grøn = i orden; grå = afsluttet eller afventer.
- **Tæthed efter rolle:** kontorets arbejdsflader er informationstætte; apps og kundeportal er luftige.
- **Lyst tema overalt** – også på driftscenteret, så det ligner resten. Et mørkt tema til skærme i mørke lokaler kan tilføjes senere.
- **Forbehold:** Stilen er aflæst fra ét skærmbillede, ikke fra CRM'ets kode. Logoet er en efterligning, og farverne på de nye menupunkter (Bemanding, Vikarer) er mit forslag. Når CRM-repositoriet er gennemgået, erstattes de aflæste værdier af CRM'ets egne designvariabler (se [04](04-sammenhaeng-med-crm.md)).

## 10. Bevidste fravalg

- **Ingen kalender som forside.** Kalenderen er en visning, ikke arbejdsmetoden.
- **Ingen chatbot som erstatning for god brugerflade.** Hyppige opgaver skal kunne løses hurtigere med klik end med tekst.
- **Ingen spilelementer og ranglister for medarbejdere.** Anerkendelse ja – konkurrence om at undgå sygdom nej.
- **Ingen indstillingsjungle.** Opsætning sker, hvor den bruges, med fornuftige standarder.
- **Ingen følsomme oplysninger i notifikationer.** En push-besked siger »Nyt vagttilbud«, ikke hvor og om hvem.

## 11. Prototypen – og næste skridt

De tre vigtigste forløb findes nu som en klikbar prototype med opdigtede data:

1. **Disponent:** akut bestilling → forslag med begrundelse → udvid runde eller tilbyd direkte → besat.
2. **Vikar:** tilbud → tag vagten eller sig nej tak → briefing → bekræft timer med forklaret løn. Dertil ledige vagter, interesse, akutliste, tilgængelighed, sygemelding, beskeder og notifikationer.
3. **Partner:** bestil med pris på forhånd → følg status → godkend ugens timer.

Hertil kommer driftscenteret, som følger med i realtid.

**Det, prototypen ikke er:** Den har ingen database, ingen server, intet login og ingen integrationer. Rangeringen er ikke bygget – kandidaterne og deres begrundelser er opdigtede. Den rigtige logik er lønberegningen og de regler, der binder vikarens app sammen med disponenten og partneren (hviletid, overlap, akutliste, tilgængelighed, interesse, sygemelding). De er skrevet som rene funktioner med automatiske test efter principperne i [03](03-teknisk-arkitektur.md).

**Næste skridt** er at afprøve den med rigtige brugere: fem disponenter, fem vikarer og tre partnere er nok til at finde de største fejl – og billigere end at opdage dem efter udviklingen.
