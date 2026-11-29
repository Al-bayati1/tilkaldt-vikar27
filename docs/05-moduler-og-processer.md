# 05 · Moduler og forretningsprocesser

> **Status:** Udkast til beslutning · **Data:** Alle eksempler er fiktive.
> Begreber i *kursiv* er defineret i [ordlisten](ordliste.md).

## 1. Modulkort

Vikar27 består af ni forretningsmoduler oven på en fælles platform. Modulerne er **afgrænsede domæner i ét system** – ikke separate systemer (se [03 · Teknisk arkitektur](03-teknisk-arkitektur.md)).

```mermaid
flowchart TB
  subgraph Kanaler
    WEB[Web – administration]
    VAPP[Vikarapp]
    KAPP[Kundeportal og -app]
    AAPP[Driftsapp]
    TV[Live-driftscenter]
  end

  subgraph Forretningsmoduler
    M1[1 Medarbejdere]
    M2[2 Rekruttering]
    M3[3 Arbejdssteder og indsatser]
    M4[4 Bestilling og bemanding]
    M5[5 Tid og godkendelse]
    M6[6 Økonomi – beregningsmotor]
    M7[7 Kvalitet og compliance]
    M8[8 Kommunikation]
    M9[9 Indsigt og driftscenter]
  end

  subgraph Platform
    P1[Identitet og adgang]
    P2[AI-gateway]
    P3[Regel- og beregningskerne]
    P4[Arbejdsgange og notifikationer]
    P5[Revisionsspor og sletning]
    P6[Integrationer]
  end

  subgraph Eksterne
    CRM[Tilkaldt CRM / fælles kerne]
    INT[Intect]
    DIN[Dinero]
    M365[Microsoft 365]
    TEL[Telavox]
    WW[WorkWiser]
    ANT[Claude]
  end

  Kanaler --> Forretningsmoduler --> Platform --> Eksterne
```

| # | Modul | Ansvar | Ejer af data om |
|---|---|---|---|
| 1 | **Medarbejdere** | Profiler, stamdata, ansættelse, lønaftaler, tilgængelighed, ønsker, fravær, historik | *Medarbejder*, *tilgængelighed*, *fravær* |
| 2 | **Rekruttering** | Ansøgninger, kandidatforløb, samtaler, referencer, godkendelse, onboarding, overdragelse | *Kandidat*, onboardingopgaver |
| 3 | **Arbejdssteder og indsatser** | Arbejdsstedsprofil, kompetencekrav, praktiske oplysninger, *indsatser*, teams, bemandingsplaner | *Arbejdsstedsprofil*, *indsats*, *kendskab* |
| 4 | **Bestilling og bemanding** | Bestillinger fra alle kanaler, vagter, matching, tilbud, tildeling, ændringer, aflysninger, ventelister | *Bestilling*, *vagt*, *tilbud*, *tildeling* |
| 5 | **Tid og godkendelse** | Faktisk tid, check ind/ud, kunde- og interngodkendelse, afvigelser | *Timeregistrering*, *godkendelse* |
| 6 | **Økonomi** | Regelsæt, løn- og fakturagrundlag, perioder, overførsel til Intect og Dinero, dækningsbidrag | *Regelsæt*, *løngrundlag*, *fakturagrundlag* |
| 7 | **Kvalitet og compliance** | Dokumenter og attester, kurser, feedback, opfølgning, introduktion, regelkontrol | *Dokument*, *kompetence*, feedback |
| 8 | **Kommunikation** | Samtaler, notifikationer, skabeloner, opkaldslog, mailkobling | Beskeder, notifikationer |
| 9 | **Indsigt og driftscenter** | Nøgletal, prognoser, driftsadvarsler, ledelsesrapporter, TV-visning | Afledte data (ingen stamdata) |

**Kunder, afdelinger, kontaktpersoner, aftaler og prislister ejes af CRM/den fælles kerne** – Vikar27 læser dem og udvider dem med driftsoplysninger (se [04 · Sammenhæng med CRM](04-sammenhaeng-med-crm.md)).

## 2. Tre uafhængige statusdimensioner for en vagt

Traditionelle systemer presser alt ind i én status (»bestilt«, »besat«, »godkendt«, »faktureret«). Det bryder sammen, så snart virkeligheden ikke er lineær – fx en vagt, der er udført, men hvor timerne er anfægtet. Vikar27 holder tre dimensioner adskilt:

| Dimension | Værdier | Besvarer |
|---|---|---|
| **Bemanding** | `ubesat` → `tilbudt` → `besat` → `bekræftet` | Har vi en medarbejder? |
| **Udførelse** | `planlagt` → `i gang` → `afsluttet` · `aflyst` · `udeblevet` | Er arbejdet udført? |
| **Afregning** | `afventer tid` → `til godkendelse` → `godkendt` → `beregnet` → `låst` | Er der afregnet? |

```mermaid
stateDiagram-v2
  direction LR
  [*] --> ubesat
  ubesat --> tilbudt: tilbud sendt
  tilbudt --> besat: accept
  tilbudt --> ubesat: alle afslår / frist udløber
  besat --> bekræftet: kunde underrettet
  bekræftet --> ubesat: afmelding / sygdom
  besat --> ubesat: afmelding / sygdom
  bekræftet --> [*]: vagt afviklet
```

Enhver statusændring gemmes med tidspunkt, aktør (menneske, system eller AI-agent) og årsag.

## 3. Tilbudsstrategier

En *tilbudsstrategi* bestemmer, hvordan en vagt udbydes. Den vælges automatisk ud fra arbejdssted, indsats og tid til vagtstart – og kan altid ændres af disponenten.

| Strategi | Hvordan | Bruges typisk til |
|---|---|---|
| **Direkte** | Ét tilbud til én navngiven medarbejder med svarfrist | Faste teams, kundens ønske om en bestemt person |
| **Kerneteam først** | Indsatsens kerneteam → afløsere → øvrige kendte | 1:1- og 2:1-indsatser |
| **Rangeret kaskade** | De 3–5 bedst egnede samtidig; automatisk udvidelse efter frist | Akutte og almindelige vagter |
| **Åben pulje** | Synlig for alle kvalificerede; medarbejdere anmoder, disponent vælger | Vagter langt ude i fremtiden |
| **Straksbook** | Forhåndsgodkendte (kendte) medarbejdere kan tage vagten med ét tryk | Kendte medarbejdere på kendte steder |
| **Beredskab** | Medarbejdere på aftalt rådighed kontaktes først | Tidsrum med forudsigeligt akutbehov |

Fælles for alle strategier: **Kun medarbejdere, der består den deterministiske egnethedskontrol, kan modtage et tilbud.** AI kan påvirke rækkefølgen og forklaringen – aldrig om en regel gælder.

## 4. Egnethedskontrol – de hårde regler

Kontrollen køres hver gang en medarbejder foreslås, tilbydes eller tildeles en vagt, og igen ved enhver ændring af vagten.

| Kontrol | Type | Kan tilsidesættes? |
|---|---|---|
| Aktivt ansættelsesforhold og gyldig kontrakt | Hård | Nej |
| Krævet faggruppe og autorisation | Hård | Nej |
| Arbejdsstedets obligatoriske kompetencer og kurser | Hård | Nej |
| Gyldig børneattest, hvor loven kræver det | Hård | Nej |
| Øvrige obligatoriske dokumenter er gyldige på vagtdatoen | Hård | Nej |
| Ikke fravalgt af kunden / har ikke selv fravalgt stedet | Hård | Kun af leder, med begrundelse |
| Ingen overlap med anden vagt eller registreret fravær | Hård | Nej |
| Daglig hvileperiode og ugentligt fridøgn | Hård | Kun hvor lov/overenskomst tillader – med begrundelse og registrering |
| 48-timers-gennemsnit over referenceperioden | Advarsel → hård ved overskridelse | Nej ved overskridelse |
| Introduktion til arbejdsstedet gennemført | Konfigurerbar pr. arbejdssted | Af disponent, med begrundelse |
| Realistisk transporttid mellem vagter | Advarsel | Ja |
| Medarbejderens oplyste tilgængelighed | Advarsel | Ja (medarbejderen kan altid selv sige ja) |

Hver tilsidesættelse logges med navn, tidspunkt og begrundelse og indgår i en fast kontrolrapport. De præcise lovregler er beskrevet i [10 · Sikkerhed, GDPR og lovgivning](10-sikkerhed-gdpr-lovgivning.md).

## 5. Kerneprocesser

### 5.1 Akut vagtbestilling (»vagt i aften«)

**Udløser:** Kunde bestiller via app/portal, telefon, mail eller sms. **Mål:** Bekræftet bemanding på minutter.

| Trin | Hvem | Hvad sker der |
|---|---|---|
| 1 | Kunde / disponent / AI | Bestillingen modtages. Mail, sms og telefonnotat struktureres af AI til et bestillingsudkast (sted, tid, faggruppe, særlige krav) – disponenten bekræfter med ét klik. Bestillinger fra app og portal er allerede strukturerede. |
| 2 | System | Opretter vagt(er), henter arbejdsstedets krav, aftalens pris og beregner forventet dækningsbidrag. |
| 3 | System | Egnethedskontrol → rangeret kandidatliste med forklaring og **dækningsrisiko** (sandsynlighed for, at vagten ikke besættes i tide). |
| 4 | System (eller disponent) | Tilbudsstrategien igangsættes. For kunder med aftalt automatik starter kaskaden uden menneskelig handling; ellers ét klik. |
| 5 | Vikar | Modtager tidskritisk notifikation med sted, tid, forventet løn og transporttid. Acceptér eller afslå med ét tryk. |
| 6 | System | Første gyldige accept tildeles. Øvrige tilbud trækkes tilbage med besked. Kunden får straks besked med medarbejderens fornavn, faggruppe og kendskab til stedet. |
| 7 | System | Medarbejderen modtager briefing: adresse, kontaktperson, praktiske oplysninger og eventuelt intromateriale. |
| 8 | System / disponent | Ingen accept inden frist → kaskaden udvides. Passerer dækningsrisikoen en tærskel, lander vagten øverst i disponentens kø med forslag til næste skridt (ring til X, spørg kunden om faggruppe kan ændres, tilbyd tilstødende vagt). |

**Målepunkter:** tid til bekræftet bemanding, antal manuelle berøringer, andel kendte medarbejdere.

### 5.2 Længerevarende indsats (1:1 / 2:1 / fast team)

**Udløser:** Aftale vundet i CRM, eller kunde anmoder om et forløb. **Mål:** Stabil bemanding med få, kendte medarbejdere.

1. **Opret indsats** fra aftalen i CRM: periode, dækningsmønster (fx to medarbejdere døgnet rundt), faggrupper, særlige kompetencekrav, pris og budget. Ingen genindtastning – data følger med fra tilbuddet.
2. **Sammensæt team:** Systemet foreslår kerneteam og afløsere ud fra kompetencer, tilgængelighed, ønsker og kendskab. Ansvarlig koordinator godkender.
3. **Generér bemandingsplan:** Rullende plan (fx 4–8 uger) med hviletid, fridøgn og ligelig fordeling overholdt. Hullerne vises, før de bliver et problem.
4. **Introduktion:** Introvagter og obligatorisk materiale planlægges og kvitteres, inden første selvstændige vagt.
5. **Drift:** Ændringer, sygdom og bytte håndteres inden for teamet først (strategien »kerneteam først«).
6. **Opfølgning:** Kontinuitetsmål (antal forskellige medarbejdere), kundefeedback, forbrug mod budget og statusrapport til kunden – genereret som udkast af AI.
7. **Afslutning eller forlængelse:** Varsling før udløb; forlængelse opdaterer plan, aftale og prognose i ét trin.

### 5.3 Gentagne vagter og vikariater

Gentagelsesmønstre (»hver tirsdag og torsdag 7–15 til og med uge 26«) opretter vagter som en serie. Serien kan ændres samlet eller enkeltvis. Helligdage og kundens lukkedage håndteres efter aftalens regler.

### 5.4 Sygemelding og erstatningsbemanding

**Udløser:** Medarbejder trykker »Jeg er syg« i appen – eller ringer.

1. Medarbejderen vælger berørte vagter (systemet foreslår alle inden for den forventede periode).
2. Vagterne frigives straks, og **erstatningsagenten** starter: egnethedskontrol, rangering, tilbudsstrategi.
3. Kunden får besked: »Vi arbejder på en erstatning« – og igen, når vagten er besat.
4. Fraværet registreres til løn og opfølgning. **Sygdom påvirker ikke medarbejderens rangering.**
5. Ved raskmelding foreslås ledige vagter.

### 5.5 Ændring og aflysning fra kunden

- Ændring af tid/sted → ny egnethedskontrol for den tildelte medarbejder; medarbejderen skal acceptere væsentlige ændringer.
- Aflysning → aftalens aflysningsregler afgør automatisk kundens betaling og medarbejderens eventuelle kompensation. Reglerne er data, ikke skøn (se lovkrav i [10](10-sikkerhed-gdpr-lovgivning.md)).
- Medarbejderen tilbydes straks alternative vagter.

### 5.6 Fra vagt til løn og faktura

```mermaid
flowchart LR
  A[Vagt afviklet] --> B{Tid = plan<br/>inden for tolerance?}
  B -- Ja --> C[Automatisk til kundegodkendelse]
  B -- Nej --> D[Afvigelse: vikar begrunder]
  D --> C
  C --> E{Kunde godkender<br/>eller frist udløber<br/>jf. aftale}
  E -- Godkendt --> F[Beregningsmotor]
  E -- Afvist --> G[Disponent afklarer]
  G --> C
  F --> H[Løngrundlag]
  F --> I[Fakturagrundlag]
  H --> J[Periode låses → Intect]
  I --> K[Periode låses → Dinero]
  J & K --> L[Dækningsbidrag pr. vagt]
```

1. **Tid:** Planlagt tid er udgangspunktet. Medarbejderen bekræfter eller retter ved vagtens afslutning; check ind/ud kan understøtte (valgfrit pr. kunde).
2. **Godkendelse:** Kunden godkender med ét tryk – enkeltvis eller samlet. Aftalen bestemmer, om tavshed efter en frist tæller som accept.
3. **Beregning:** Motoren danner løn- og fakturalinjer med beregningsspor. Afvigelser mellem forventet og faktisk dækningsbidrag markeres.
4. **Kontrol:** Økonomi ser kun undtagelser: manglende godkendelser, usædvanlige beløb, negativt dækningsbidrag, vagter uden gyldig pris.
5. **Lås og overfør:** Perioden låses. Løngrundlag sendes til Intect, fakturagrundlag til Dinero. Efter låsning rettes der kun via **korrektionslinjer** i næste kørsel – aldrig ved at ændre historik.

### 5.7 Rekruttering → onboarding → første vagt

1. **Ansøgning** modtages (formular, mail, henvisning). AI udtrækker strukturerede oplysninger fra CV og udarbejder et resumé – **AI rangerer eller afviser ikke kandidater**.
2. **Screening og samtale:** Rekrutteringsansvarlig vurderer. Samtalenoter og vurderingskriterier er strukturerede og ens for alle.
3. **Referencer:** Indhentes med kandidatens samtykke; referencens svar registreres struktureret.
4. **Godkendelse:** Menneskelig beslutning med begrundelse.
5. **Digital onboarding:** Identitetsbekræftelse med MitID, kontrakt til digital underskrift, stamdata til løn, indhentning af børne- og straffeattest (status spores), upload af uddannelsesbeviser, obligatoriske kurser i WorkWiser.
6. **Overdragelse til booking:** Når alle obligatoriske punkter er grønne, skifter profilen automatisk til »klar til vagter«, og disponenterne får besked med forslag til første vagter og introforløb.

### 5.8 Dokumenter, attester og kurser

- Hvert dokument har type, udstedelsesdato, udløbsdato og verifikationsstatus.
- Påmindelser 60, 30 og 7 dage før udløb – til medarbejderen og, ved manglende handling, til HR.
- **Fremtidige vagter efter udløbsdatoen markeres straks som i risiko**, så der er tid til at handle. Ved udløb spærres medarbejderen teknisk for de berørte vagttyper.
- Kursusstatus hentes fra WorkWiser og indgår i kompetencekontrollen.

### 5.9 Feedback og opfølgning

- Efter vagten: kunden vurderer med ét tryk (og valgfri kommentar); medarbejderen vurderer arbejdsstedet og briefingen.
- AI samler mønstre (»tre kommentarer om mangelfuld overlevering på afdeling X«) til kvalitetsansvarlig.
- Negativ feedback opretter en opfølgningsopgave – **aldrig en automatisk konsekvens** for medarbejderen.
- Klager og alvorlige hændelser håndteres i et struktureret forløb med ansvarlig, frist og dokumentation.

## 6. Arbejdsgange på tværs af CRM og Vikar27

| Hændelse | Starter i | Fortsætter i | Resultat |
|---|---|---|---|
| Aftale vundet | CRM | Vikar27 | Arbejdssted »klargøres til booking«: krav, intro, kontaktpersoner inviteres til portalen |
| Tilbud på 1:1-indsats accepteret | CRM | Vikar27 | Indsats oprettes med periode, mønster og pris |
| Prisliste ændres | CRM | Vikar27 | Nye priser gælder fra ikrafttrædelsesdato; fremtidige vagter genberegnes |
| Kontaktperson oprettes | CRM | Vikar27 | Invitation til kundeportal med rolle |
| Faldende bestillinger eller klage | Vikar27 | CRM | Opgave til kundeansvarlig med baggrund |
| Udækket behov hos kunde gentagne gange | Vikar27 | CRM | Signal om salgs- eller rekrutteringsbehov |
| Mail fra kunde om bestilling | Microsoft 365 | Vikar27 (+ CRM-historik) | Bestillingsudkast; mailen knyttes til kunden begge steder |

## 7. Funktioner, der ikke var på ønskelisten – men bør med

| Forslag | Hvorfor |
|---|---|
| **Dækningsrisiko pr. vagt** | Gør det muligt at prioritere disponentens tid efter risiko frem for rækkefølge. |
| **Lønforhåndsvisning for vikaren** | Den mest efterspurgte funktion hos medarbejdere i tilsvarende apps; øger accept-raten. |
| **Prisoverslag for kunden før bestilling** | Fjerner efterfølgende diskussioner om fakturaen. |
| **Digitalt ID-kort i vikarappen** | Arbejdsstedet kan med QR-kode bekræfte, at den fremmødte er den bookede. |
| **Tryghedstjek ved alenearbejde** | Valgfri check-in under 1:1-vagter om natten; eskalerer til akutvagten ved manglende svar. |
| **Vagtbytte med regelkontrol** | Medarbejdere bytter indbyrdes; systemet godkender kun bytte, der består egnethedskontrollen. |
| **Kundens egne afløsere i samme portal** | Vender truslen fra kommunale vikarkorps til en fordel (se [02](02-markedsresearch.md)). |
| **Kvartalsrapport til kunden** | Forbrug, bemandingsgrad, kontinuitet og feedback – genereret automatisk. Styrker genforhandlinger. |
| **SLA-rapportering til rammeaftaler** | Svartider og dækningsgrad dokumenteres automatisk over for kommuner. |
| **Simulering af regelændringer** | »Hvad koster den nye overenskomst os?« beregnes på sidste periodes faktiske vagter. |
| **Beredskabsplanlægning** | Prognosen foreslår, hvornår det kan betale sig at have medarbejdere på rådighed. |
| **»Anbefal en kollega«** | Rekruttering gennem de bedste medarbejdere, direkte fra appen. |
| **Kompetencestier** | Viser medarbejderen, hvilke kurser der åbner for hvilke vagter – kobler WorkWiser til indtjening. |
| **Likviditetsoverblik** | Lønudbetaling mod forventede indbetalinger pr. uge. |
