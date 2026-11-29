# 08 · UX og designkoncept

> **Status:** Koncept til afprøvning. Skitserne er principtegninger med **fiktive data** – ikke færdigt design. Næste skridt er en klikbar prototype (afsnit 11).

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

Syv arbejdsområder – navngivet efter det, man laver, ikke efter systemets tabeller.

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
- **Indbakke:** beskeder, godkendelser og AI-forslag, der venter.
- **Programskifter:** ét klik til CRM med bevaret kontekst.

## 3. Bemanding – disponentens arbejdsflade

Tre kolonner: **kø → kontekst → forløb**. Disponenten arbejder sig ned gennem køen; alt, hvad der skal bruges for at træffe beslutningen, står i midten.

```
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Tilkaldt  I dag  BEMANDING  Mennesker  Kunder  Økonomi  Kvalitet  Indsigt   ⌘K  ✉ 3  │
├────────────────────────┬────────────────────────────────────────┬─────────────────────┤
│ BEHOV (12)   ⇅ Risiko  │ Egelunden · afd. Nord                  │ FORLØB              │
│                        │ I aften 23:00–07:00 · vågen nat · SSA  │ 18:42 Bestilt (app) │
│ ▲ 23:00 Egelunden      │ Krav: medicinhåndtering · intro        │ 18:42 3 tilbud sendt│
│   SSA · nat    ▓▓▓░ 72%│ Pris 4.280 · Løn 2.950 · DB 31 %       │ 18:47 Maja S. afslog│
│ ▲ 07:00 Birkehuset     │                                        │ 18:52 Frist udløber │
│   Pædagog · dag ▓░░ 25%│ FORSLAG                      Hvorfor? ▾│                     │
│ ○ 15:00 Solgården      │ 1 Anna K.   kender stedet · 14 vagter  │ BESKEDER            │
│   2 pladser · 1 besat  │ 2 Jonas P.  kerneteam · ledig i aften  │ Kunde: »Gerne en,   │
│ ○ I morgen (6)         │ 3 Sara L.   12 min. væk · intro OK     │  der kender huset«  │
│ ○ Denne uge (31)       │ ▸ Ikke egnede (4) – se årsager         │                     │
│                        │                                        │ [ Skriv svar … ]    │
│ [+ Nyt behov]          │ [ Start kaskade ]  [ Tilbyd direkte ]  │                     │
└────────────────────────┴────────────────────────────────────────┴─────────────────────┘
```

- **Risikobjælken** viser dækningsrisikoen: sandsynligheden for, at vagten ikke besættes i tide.
- **Økonomilinjen** viser pris, løn og dækningsbidrag *før* beslutningen.
- **»Ikke egnede«** kan foldes ud, så disponenten ser, *hvorfor* en bestemt medarbejder ikke foreslås (fx »hviletid: mangler 2 timer«).
- **Flere pladser** på samme behov vises samlet (»2 pladser · 1 besat«).
- Genveje: `J/K` næste/forrige behov · `Enter` start foreslået strategi · `T` tilbyd direkte · `M` skriv besked.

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
│ Anna Kjær · Pædagog                              ● Klar til vagter           │
│ Ønsker 25 t/uge · har 18 t denne uge · helst aften                           │
│ Næste vagt: i morgen 15–23, Egelunden    Hviletid OK til kl. 07 i morgen     │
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

- **Vikar:** Forsiden er *næste vagt* og *tilbud til dig*. Et tilbud viser sted, tid, forventet løn, transporttid og kendskab – og kan besvares med ét tryk. Timer bekræftes med ét tryk, når vagten slutter.
- **Kunde:** Bestilling på under 20 sekunder med skabeloner (»som sidst«). Live-status. Godkend ugens timer samlet.
- **Akutvagt:** Køen fra afsnit 3 i lommeformat – hele akutforløbet kan klares med én hånd.

## 8. Live-driftscenter

En fuldskærmsvisning til kontorets TV-skærme, som opdateres i realtid og skifter automatisk mellem scener.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ TILKALDT · DRIFT                    tirsdag 1. december · 14:32      ● Live  │
├───────────────┬───────────────┬───────────────┬──────────────────────────────┤
│ VAGTER I DAG  │ BEMANDET      │ UBESATTE      │ PÅ ARBEJDE NU                │
│     148       │    96 %       │      6        │      41                      │
├───────────────┴───────────────┴───────────────┴──────────────────────────────┤
│ KRÆVER HANDLING                          │ DE NÆSTE 24 TIMER                 │
│ ▲ 23:00 Vågen nat · SSA · Nord   8 t 28 m │ besat  ▂▃▅▇▇▆▅▃▂▂▃▅▇▇▆▅           │
│ ▲ 07:00 Dag · pædagog · Syd     16 t 28 m │ ubesat ▁▁▁▂▁▁▁▁▁▂▃▁▁▁▁▁           │
│ ▲ 07:00 Dag · SSA · Vest        16 t 28 m │                                  │
├──────────────────────────────────────────┼───────────────────────────────────┤
│ OBSERVATIONER                            │ UGEN                              │
│ • Weekenden uge 50: 9 åbne nattevagter   │ Bemandingsgrad    97 %  ▲ 1       │
│ • 3 attester udløber inden for 14 dage   │ Tid til besat     12 min ▼ 4      │
│ • Akutbestillinger 30 % over normalen    │ Kendt medarbejder 71 %  ▲ 3       │
└──────────────────────────────────────────┴───────────────────────────────────┘
```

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

- **Tone:** Rolig, præcis, menneskelig. Systemet taler som en kompetent kollega: »Vagten er besat – Anna møder kl. 23« frem for »Status ændret til BESAT«.
- **Farver med fast betydning:** én primærfarve til handling; grøn = i orden; gul = opmærksomhed; rød = kræver handling nu; grå = afsluttet/inaktiv.
- **Tæthed efter rolle:** kontorets arbejdsflader er informationstætte; apps og kundeportal er luftige.
- **Lyst og mørkt tema** – driftscenteret er mørkt som standard.
- **Fælles designsystem med CRM** – udgangspunktet afklares ved gennemgangen af CRM (se [04](04-sammenhaeng-med-crm.md)).

## 10. Bevidste fravalg

- **Ingen kalender som forside.** Kalenderen er en visning, ikke arbejdsmetoden.
- **Ingen chatbot som erstatning for god brugerflade.** Hyppige opgaver skal kunne løses hurtigere med klik end med tekst.
- **Ingen spilelementer og ranglister for medarbejdere.** Anerkendelse ja – konkurrence om at undgå sygdom nej.
- **Ingen indstillingsjungle.** Opsætning sker, hvor den bruges, med fornuftige standarder.
- **Ingen følsomme oplysninger i notifikationer.** En push-besked siger »Nyt vagttilbud«, ikke hvor og om hvem.

## 11. Næste skridt: klikbar prototype

Før der bygges, bør de tre vigtigste forløb afprøves med rigtige brugere på en klikbar prototype med fiktive data:

1. **Disponent:** akut bestilling → forslag → kaskade → besat.
2. **Vikar:** tilbud → accept → briefing → bekræft timer.
3. **Kunde:** bestil → følg status → godkend timer.

Fem disponenter, fem vikarer og tre kunder er nok til at finde de største fejl – og billigere end at opdage dem efter udviklingen.
