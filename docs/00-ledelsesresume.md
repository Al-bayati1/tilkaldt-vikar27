# 00 · Ledelsesresumé

> **Tilkaldt Vikar27 – produktretning og arkitektur.** Første leverance, november 2026.
> Der er ikke bygget noget system endnu: ingen database, ingen server, ingen ændringer i CRM. Der findes en klikbar prototype med opdigtede data (se [README](../README.md)). Alle eksempler er fiktive.

## Anbefalingen på ét minut

**Byg Vikar27 – som hjernen, ikke som alt.** Systemet skal eje det, der gør Tilkaldt særlig: bemanding, indsatser, kendskab, kompetencer, tid og forklaret økonomi. Løn bliver i Intect, bogføring i Dinero, e-læring i WorkWiser.

**Byg det som én sammenhængende platform med CRM'et** – fælles login, fælles kundekerne, fælles designsystem og fælles AI-gateway – så en oplysning kun findes ét sted.

**Lad AI forberede, regler afgøre og mennesker beslutte.** Det giver hovedparten af værdien og holder Tilkaldt på den rigtige side af arbejdsret, GDPR og EU's AI-regler.

**Afløs CAS gradvist** – først spejling, så skyggeberegning, så pilot, så skifte på en periodegrænse. Ingen løn udbetales på regler, der ikke er afprøvet mod virkeligheden.

## De ti hovedanbefalinger

| # | Anbefaling | Læs mere |
|---|---|---|
| 1 | **Behov og indsatser frem for kalender.** Disponenten arbejder i en risikoprioriteret kø; 1:1-, 2:1- og teamopgaver er egne objekter med bemandingsplan og kontinuitetsmål | [01](01-produktvision.md), [05](05-moduler-og-processer.md) |
| 2 | **Modulær monolit** på PostgreSQL og TypeScript – ét system, skarpe modulgrænser | [03](03-teknisk-arkitektur.md) |
| 3 | **Fælles database og identitet med CRM**, med versionerede visninger som kontrakt – *afventer gennemgang af CRM* | [04](04-sammenhaeng-med-crm.md) |
| 4 | **Egen regel- og beregningskerne**: regler som versionerede data, tid i segmenter, beregningsspor på hver linje, test mod historiske data | [03](03-teknisk-arkitektur.md), [06](06-datamodel.md) |
| 5 | **AI i tre lag** bag en fælles gateway: regler → gennemsigtig pointmodel → Claude til forståelse og formidling. Navngivne agenter med snævert mandat | [07](07-ai-strategi.md) |
| 6 | **Én mobilapp med tre oplevelser** (vikar, kunde, drift) i React Native/Expo; kundeportal på web først | [09](09-mobilapps.md) |
| 7 | **Live-driftscenter** som egen visning med skrivebeskyttet enhedsadgang og tre privatlivsniveauer | [08](08-ux-og-designkoncept.md) |
| 8 | **Privatliv i grundmodellen:** ingen borgeroplysninger, attester som kontrolregistrering, følsomme data adskilt, læselog, automatisk sletning | [10](10-sikkerhed-gdpr-lovgivning.md) |
| 9 | **Gradvis migrering** med skyggeberegning og pilot; CAS afløst efter 9–12 måneder | [13](13-migrering-fra-cas.md), [11](11-udviklingsplan.md) |
| 10 | **En menneskelig teknisk ejer** med ansvar for kodegennemgang, drift og sikkerhed | [11](11-udviklingsplan.md) |

## De vigtigste fund fra researchen

1. **Ingen danske vikarsystemer markedsfører AI**, og ingen systemer modellerer socialpædagogiske indsatser, teams og kontinuitet. Det er Tilkaldts åbning.
2. **CAS er med stor sandsynlighed »CAS Bookingsystem«** fra en meget lille leverandør uden offentlig API. Hvor godt data kan trækkes ud, er migreringens største ubekendte. *Bør bekræftes.*
3. **Vikarlovens ligebehandling er strammet** af Arbejdsretten i 2025–2026: Bureauet skal kunne sammenligne med kundens vilkår pr. arbejdssted. Det påvirker datamodellen direkte.
4. **Ansættelsesbevisloven** gør referencetimer, varsler og aflysningskompensation til krav, systemet skal håndhæve – og betyder, at afslag på vagter ikke må have konsekvenser.
5. **Anthropics egen API kan ikke afgrænses til EU-behandling.** EU-afgrænsning kræver Amazon Bedrock eller Google Vertex. Derfor en leverandørneutral gateway med to spor.
6. **AI til rangering af medarbejdere og screening af kandidater er højrisiko** efter EU's AI-forordning. Kravene er udskudt til december 2027, men GDPR's regler om automatiske afgørelser gælder nu.
7. **Intect har et åbent API med testmiljø; Dinero har API** (afsendelse af e-faktura via API er ubekræftet); **WorkWiser har ingen offentlig API-dokumentation**; Telavox' gamle API lukker ved årsskiftet.

## Hvor jeg udfordrer oplægget

- **Tre apps → tre oplevelser i én app.** Mindre vedligehold, samme brugeroplevelse.
- **Mest mulig AI → AI de rigtige steder.** Det meste af matchingværdien kommer fra gode data og forklarlige regler.
- **Rekruttering tidligt → rekruttering sent.** Den er ikke nødvendig for at afløse CAS og er juridisk tungest.
- **Produkt som mål → produkt som option.** Hold muligheden åben billigt; beslut, når Tilkaldt selv kører uden CAS.
- **»På længere sigt« → en dato.** Et åbent parallelløb mellem to systemer er den dyreste løsning.
- **Mål før der bygges.** Uden baseline fra CAS kan gevinsten ikke dokumenteres. Og tag en demo af den nærmeste konkurrent som målestok.

## Det, der ikke er afklaret

| Forbehold | Betydning |
|---|---|
| **Jeg har ikke set CRM-koden.** Adgangen blev afvist af sessionens tilladelsesregler | Kapitel 04 og platformvalget er principper og beslutningsveje – ikke konklusioner |
| **Researchen bygger overvejende på søgeuddrag**, ikke gennemlæste primærkilder | Leverandør- og versionsoplysninger bekræftes i fase 0 |
| **Lovafsnittene er ikke juridisk rådgivning** | 11 navngivne punkter skal til jurist eller revisor |
| **Jeg kender ikke Tilkaldts mængder, overenskomster eller nuværende regler** | Tidsplan og AI-omkostninger er skøn med angivne antagelser |

## Det, jeg har brug for fra dig

1. **Læseadgang til CRM-repositoriet** – start en ny session med begge repositories valgt, eller godkend tilknytningen.
2. **Bekræftelse af CAS-produktet** og leverancerne A1–A10 – *uden rigtige persondata* (se [12](12-cas-informationsbehov.md)).
3. **Navne** på produktansvarlig og fagansvarlige for booking, løn og HR.
4. **Din reaktion på retningen:** visionen, principperne og de punkter, hvor jeg udfordrer oplægget.
5. **Stillingtagen til** teknisk ejer, juridisk bistand og en konkurrentdemo.

Den fulde liste står i [14 · Beslutninger og åbne spørgsmål](14-beslutninger-og-aabne-spoergsmaal.md).

## Tidslinje i overblik

| Hvornår (indikativt) | Hvad |
|---|---|
| Måned 1 | Afklaring, CRM-gennemgang, klikbar prototype, låste beslutninger |
| Måned 3 | Medarbejder- og kompetenceoverblik i drift; regelmotor afprøvet mod historik |
| Måned 5 | Driftscenter og AI-observationer på spejlede data; vikarapp i pilotgruppe |
| Måned 7 | Første kunder kører fuldt i Vikar27 |
| Måned 9–12 | Løn- og fakturagrundlag fra Vikar27; **CAS afløst** |
| Måned 15–18 | Kvalitet, prognoser, kundeapp, rekruttering |

## Sådan svarer dokumenterne på opgavens ti punkter

| Opgave | Dokument |
|---|---|
| 1. Produktvision | [01](01-produktvision.md) · research i [02](02-markedsresearch.md) · UX i [08](08-ux-og-designkoncept.md) |
| 2. Teknisk arkitektur | [03](03-teknisk-arkitektur.md) · AI i [07](07-ai-strategi.md) |
| 3. Sammenhæng med CRM | [04](04-sammenhaeng-med-crm.md) |
| 4. Moduler og forretningsprocesser | [05](05-moduler-og-processer.md) |
| 5. Datamodel | [06](06-datamodel.md) · [ordliste](ordliste.md) |
| 6. Prioriteret udviklingsplan | [11](11-udviklingsplan.md) |
| 7. Sikkerhed, GDPR og lovgivning | [10](10-sikkerhed-gdpr-lovgivning.md) |
| 8. Mobilapps | [09](09-mobilapps.md) |
| 9. Informationsbehov fra CAS | [12](12-cas-informationsbehov.md) |
| 10. Migrering fra CAS | [13](13-migrering-fra-cas.md) |
