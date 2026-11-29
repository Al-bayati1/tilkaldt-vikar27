# 13 · Sikker migrering fra CAS

> **Status:** Strategi til beslutning. Detaljerne afhænger af, hvad CAS kan levere af udtræk (se [12, afsnit 8](12-cas-informationsbehov.md)).

## 1. Strategien kort

**Gradvis afløsning – ikke ét stort skifte.** CAS fortsætter som driftssystem, mens Vikar27 først **spejler**, derefter **regner med i skygge**, så **overtager udvalgte kunder**, og til sidst **overtager alt**. På intet tidspunkt afhænger driften af noget, der ikke er afprøvet på rigtige data.

| Princip | Betydning |
|---|---|
| **Ingen lønudbetaling på uafprøvede regler** | Beregningsmotoren skal have ramt rigtigt på historiske og aktuelle perioder, før dens tal bruges |
| **Migrering er et program, ikke en begivenhed** | Dataflytningen er et script, der kan køres igen og igen – hver gang med rapport over afvigelser |
| **Ét system er master ad gangen** – pr. kunde og pr. datatype | Aldrig tvivl om, hvor sandheden står |
| **Skift på en periodegrænse** | Løn og fakturering skifter system ved starten af en ny periode |
| **Der er altid en vej tilbage** – indtil et aftalt punkt | Tilbagefaldsplanen er afprøvet, ikke kun beskrevet |
| **Flyt kun det, der skal bruges** | Migreringen er også en oprydning og en anledning til lovlig sletning |

## 2. Faser

```mermaid
flowchart LR
  M0[M0<br/>Kortlægning] --> M1[M1<br/>Prøvemigrering]
  M1 --> M2[M2<br/>Skyggedrift]
  M2 --> M3[M3<br/>Pilot]
  M3 --> M4[M4<br/>Trinvis overgang]
  M4 --> M5[M5<br/>Periodeskifte]
  M5 --> M6[M6<br/>Efterdrift og lukning]
```

| Fase | Indhold | Færdig, når |
|---|---|---|
| **M0 · Kortlægning** | Feltliste og betydning for alle CAS-data; kobling felt-for-felt til Vikar27's model; afklaring med CAS-leverandøren; datakvalitetsmåling | Koblingsdokumentet er godkendt af disponent, løn og HR |
| **M1 · Prøvemigrering** | Gentagelig indlæsning i et sikret testmiljø; afvigelsesrapport; oprydningsliste til forretningen | Tre på hinanden følgende kørsler uden uforklarede afvigelser |
| **M2 · Skyggedrift** | Vikar27 modtager løbende data fra CAS (skrivebeskyttet spejl). Driftscenter, kvalitetsoverblik og AI-observationer kører på spejlet. Beregningsmotoren regner **parallelt** med CAS | To–tre lønperioder, hvor alle forskelle mellem Vikar27's og CAS' løn- og fakturalinjer er forklaret |
| **M3 · Pilot** | Én eller få kunder og en gruppe vikarer flyttes fuldt til Vikar27 for booking og tid. Løn og faktura dannes stadig via den afprøvede vej | Pilotens mål er nået (afsnit 6), og brugerne anbefaler at fortsætte |
| **M4 · Trinvis overgang** | Kunder flyttes i bølger; vikarer inviteres til appen i samme takt | Alle kunder og aktive vikarer er flyttet |
| **M5 · Periodeskifte** | Fra en aftalt periodes start er Vikar27 kilde til Intect og Dinero | Første løn- og fakturakørsel er afstemt og godkendt |
| **M6 · Efterdrift og lukning** | Skærpet opfølgning; CAS skrivebeskyttet; arkivudtræk; opsigelse; dokumenteret sletning | CAS-aftalen er ophørt, og sletning er bekræftet |

Faserne følger udviklingsplanen i [11](11-udviklingsplan.md): M0–M1 i fase 0–1, M2 fra fase 2, M3 i fase 3, M4–M5 i fase 4, M6 derefter.

## 3. Hvad flyttes – og hvordan

| Data | Strategi | Bemærkning |
|---|---|---|
| **Aktive vikarer** – stamdata, ansættelse, lønaftale | Flyttes og **bekræftes af vikaren selv** ved første login | Vikaren retter egne oplysninger – bedre datakvalitet end nogen oprydning |
| **Kompetencer og kurser** | Flyttes efter harmonisering af kataloget | CAS' »kendetegn« oversættes til et renset kompetencekatalog |
| **Dokumenter og attester** | Kun gyldige og nødvendige; attester som kontrolregistrering | Udløbne og unødvendige dokumenter flyttes **ikke** |
| **Tilgængelighed og ønsker** | Flyttes ikke – vikaren angiver dem på ny | Forældes hurtigt; ny indtastning giver korrekt udgangspunkt |
| **Kunder, afdelinger, kontaktpersoner** | Hentes fra den fælles kerne/CRM – **ikke** fra CAS | Kræver forudgående sammenkøring af CRM, CAS og Dinero |
| **Arbejdsstedskrav, favoritter og fravalg** | Flyttes | Værdifuld viden, der ofte kun delvist står i systemet – suppleres ved interview |
| **Fremtidige vagter og serier** | Flyttes pr. kunde ved kundens overgang | Afstemmes vagt for vagt |
| **Åbne timeregistreringer** | Afsluttes i CAS | Ingen halvfærdige perioder flyttes |
| **Historiske vagter (24 måneder)** | Flyttes som **skrivebeskyttet historik** | Giver kendskabsdata, prognosegrundlag og baseline |
| **Historiske løn- og fakturalinjer** | Flyttes ikke til driftstabellerne; bruges som facit i skyggeberegningen og arkiveres | Lovpligtig opbevaring opfyldes med arkivet |
| **Fratrådte vikarer** | Kun det, der skal opbevares, og kun til arkiv | Resten slettes efter gældende frister |
| **Beskedhistorik** | Flyttes ikke | Arkiveres, hvis der er et dokumentationsbehov |

## 4. Datakvalitet før flytning

1. **Én kundeliste.** Kunder og afdelinger findes i CRM, CAS og Dinero. De sammenkøres, dubletter fjernes, og kernen bliver master. EAN, fakturareferencer og kontaktpersoner kontrolleres.
2. **Ét kompetencekatalog.** Fritekst og overlappende kendetegn samles til et styret katalog; hver vikars kompetencer kobles hertil.
3. **Aktive og inaktive.** Vikarer uden vagter i en aftalt periode kontaktes eller afsluttes – de flyttes ikke »for en sikkerheds skyld«.
4. **Udløb.** Dokumenter uden udløbsdato, hvor typen kræver en, markeres til opfølgning.
5. **Prislister og lønaftaler** gøres strukturerede og får gyldighedsperioder.

Oprydningen er forretningens arbejde – med systemets afvigelsesrapporter som værktøj. Den bør begynde tidligt; den tager erfaringsmæssigt længere tid end selve den tekniske migrering.

## 5. Det sværeste problem: to systemer på samme tid

I pilot- og overgangsfasen arbejder de samme vikarer i begge systemer. Uden modtræk opstår dobbeltbookinger og oversete hviletidsbrud.

| Løsning | Forudsætning | Vurdering |
|---|---|---|
| **A · Automatisk spejling af CAS-vagter som »optaget« i Vikar27** | CAS kan levere udtræk mindst hver time, eller har API | **Foretrukken.** Vikar27's regelkontrol ser alle vagter |
| **B · Vikar27-vagter indtastes som fravær i CAS** | Manuel disciplin eller import i CAS | Nødvendigt supplement, så CAS-disponenten heller ikke dobbeltbooker |
| **C · Kort, snæver pilot med manuel kontrol** | Få kunder, få vikarer, kort tid | Reserve, hvis CAS ikke kan levere hyppige udtræk |
| **D · Stort skifte på én dato** | – | **Fravælges** – for høj risiko |

Overgangsperioden holdes så kort, som en forsvarlig afprøvning tillader. Opdelingen sker **pr. kunde**: En kundes vagter ligger i ét system ad gangen, og vikaren får tydelig besked om, hvilken app der gælder for hvilke vagter.

## 6. Skyggeberegning – sådan vinder motoren tillid

```mermaid
flowchart LR
  A[Godkendte timer i CAS] --> B[Vikar27's beregningsmotor]
  A --> C[CAS' løn- og fakturagrundlag]
  B --> D{Sammenlign<br/>linje for linje}
  C --> D
  D -- ens --> E[OK]
  D -- forskel --> F[Klassificér årsag]
  F --> G[Fejl i Vikar27-regel → ret og test]
  F --> H[Fejl eller manuel rettelse i CAS → dokumentér]
  F --> I[Uklar regel → afklar med lønansvarlig]
```

- Hver forskel får en årsag. **Uforklarede forskelle er ikke tilladt** ved godkendelse.
- Erfaringsmæssigt afslører skyggeberegning også fejl i det *eksisterende* system – det er en gevinst i sig selv.
- Hver afklaret forskel bliver til et permanent testscenarie.

**Kriterier for at gå videre fra pilot:**

| Område | Kriterium |
|---|---|
| Beregning | To–tre perioder uden uforklarede forskelle |
| Bemanding | Tid til besat vagt og bemandingsgrad mindst på niveau med CAS for pilotkunderne |
| Stabilitet | Ingen kritiske fejl i en aftalt periode; notifikationer leveres pålideligt |
| Brugere | Pilotens disponenter, vikarer og kunder foretrækker Vikar27 |
| Compliance | Leverancerne i [10, afsnit 12](10-sikkerhed-gdpr-lovgivning.md) er på plads |

## 7. Selve skiftet (M5)

1. **Dato:** første dag i en ny løn- og faktureringsperiode – uden for ferie- og højtidsperioder.
2. **Generalprøve** i testmiljøet to–tre uger før, med fuld datamængde og tidtagning.
3. **Frysning:** fra et aftalt tidspunkt oprettes ingen nye stamdata i CAS.
4. **Sidste dataoverførsel** og automatisk afstemning: antal vikarer, kunder, fremtidige vagter og kontrolsummer.
5. **Stikprøver** udført af disponent, løn og HR efter en fast tjekliste.
6. **Beslutningsmøde:** gå / gå ikke, ud fra aftalte kriterier.
7. **Skift** – og skærpet opfølgning med daglig status i de første uger.

**Tilbagefald:** CAS holdes klar til brug, og vagter oprettet i Vikar27 kan eksporteres til genindlæsning eller indtastning, indtil **første lønkørsel fra Vikar27 er godkendt**. Det er punktet uden vej tilbage, og det skal passeres bevidst.

## 8. Mennesker

| Gruppe | Indsats |
|---|---|
| **Disponenter og administration** | Med fra prototypen; superbrugere; oplæring på egne (spejlede) data i skyggedriften, så systemet er kendt før skiftet |
| **Vikarer** | Invitation i bølger; MitID-oprettelse og egenkontrol af stamdata; kort video; sms som bro; tydelig besked om, hvornår den gamle app udgår |
| **Kunder** | Personlig introduktion til de største; portaladgang før første bestilling; mulighed for fortsat at ringe og maile – AI-indtaget strukturerer henvendelsen |
| **Ledelse** | Ugentlig status på målepunkter og risici i overgangsperioden |

## 9. Sikkerhed under migreringen

- Dataflytning sker **direkte mellem CAS og et sikret miljø** under Tilkaldts kontrol – ikke via mail, repository eller samtaler med AI.
- Udtræksfiler krypteres, opbevares kortest muligt og slettes med dokumentation.
- Adgang til migreringsmiljøet er begrænset til navngivne personer og logges.
- Testmiljøer får **anonymiserede** data, dannet af et script, der bevarer mønstre, men erstatter alle personhenførbare oplysninger.
- Databehandleraftalen med CAS-leverandøren gennemgås: Den skal dække udlevering og efterfølgende sletning.
- Migreringen indgår i konsekvensanalysen.

## 10. Lukning af CAS

1. CAS sættes i skrivebeskyttet tilstand i en aftalt periode.
2. **Arkivudtræk** i et åbent format af alt, der skal opbevares: tidsregistreringer (5 år), grundlag for løn og fakturering (5 år), og det, der kræves af kundeaftaler.
3. Arkivet placeres krypteret under Tilkaldts kontrol med adgangsstyring og sletteplan.
4. Aftalen opsiges; leverandøren **bekræfter sletning** skriftligt.
5. Integrationer mellem CAS og Dinero/løn afmeldes. Den gamle vikarapp fjernes fra kommunikationen.

## 11. Risici

| Risiko | Sandsynlighed | Konsekvens | Modtræk |
|---|---|---|---|
| CAS kan ikke levere hyppige eller fuldstændige udtræk | Middel | Høj | Afklar i fase 0; løsning C som reserve; overvej at indgå aftale med leverandøren om udtræk |
| Beregningsregler, der kun findes i hovedet på medarbejdere eller som manuelle rettelser | Høj | Høj | Skyggeberegning; interviews om processerne P7 og P11; hver forskel bliver en test |
| Dobbeltbooking i overgangsperioden | Middel | Middel | Spejling (A+B); kort overgang; opdeling pr. kunde |
| Vikarer bruger ikke den nye app | Middel | Høj | Pilotgruppe; tydelige fordele; sms-bro; personlig opfølgning på dem, der ikke kommer i gang |
| Datakvaliteten er ringere end antaget | Høj | Middel | Mål tidligt; vikarens egenkontrol; oprydning som fast punkt |
| Skiftet falder sammen med spidsbelastning | Lav | Høj | Vælg dato uden for ferie og højtider |
| Leverandøren opsiger eller ændrer vilkår undervejs | Lav | Høj | Kend kontrakten; sikr arkivudtræk tidligt |
| Nøglepersoner mangler tid til afprøvning | Høj | Middel | Afsæt tid på forhånd; superbrugere frikøbes delvist |

## 12. Det, der afgør strategien

Tre svar fra CAS-leverandøren bestemmer, hvor elegant overgangen kan blive:

1. **Kan data trækkes ud automatisk og hyppigt?** → afgør, om skyggedrift og spejling kan automatiseres.
2. **Kan dokumenter og historik trækkes ud samlet?** → afgør omfanget af manuelt arbejde.
3. **Hvad er opsigelsesvarslet?** → afgør det seneste tidspunkt for beslutningen om skiftedato.
