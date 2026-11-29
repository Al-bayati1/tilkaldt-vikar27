# 02 · Markedsresearch

> **Status:** Researchnotat, november 2026.
> **Metodeforbehold:** Researchen bygger på websøgninger og uddrag af leverandørsider, ikke på demoer eller testadgang. Flere leverandørsider kunne ikke åbnes direkte fra udviklingsmiljøet. Oplysninger mærket *(ubekræftet)* bør efterprøves, før de bruges som beslutningsgrundlag. Priser og funktioner ændrer sig hurtigt.

## 1. Hovedkonklusioner

1. **Ingen af de danske vikarsystemer markedsfører AI-funktioner.** CAS, Temponizer, VKSplan og VikarProgram besætter vagter på samme måde: udsend til mange, se hvem der er interesseret, vælg manuelt.
2. **Ingen systemer – heller ikke internationale – modellerer socialpædagogisk arbejde.** 1:1- og 2:1-indsatser, faste teams og kontinuitet omkring den enkelte borger findes ikke som begreber. Det nærmeste er britiske Sona (plejesektoren), som planlægger efter plejeplan, kompetencer og kontinuitet.
3. **De bedste idéer kommer fra tre steder:** amerikanske sundhedsmarkedspladser (hastighed og selvbetjening), britiske plejeplatforme (kontinuitet og fyldningsrækkefølge) og de nye »agent«-baserede platforme (hændelsesstyrede AI-agenter med godkendelse).
4. **De amerikanske markedspladsers pålidelighedsscorer er en advarsel, ikke et forbillede.** Automatiske straffe og udelukkelser er dokumenteret kritiseret – og ville i EU være både juridisk og kulturelt problematiske.
5. **Kommunernes egne vikarkorps-værktøjer er en strategisk trussel.** Flere produkter sælges direkte på at reducere forbruget af vikarbureauer. Et kundevendt produkt, der også hjælper kunden med egne afløsere, vender truslen til en fordel.

## 2. CAS – det nuværende system

Med høj sandsynlighed er der tale om **CAS Bookingsystem / CAS Vikar Booking** fra CAS Vikarbooking ApS (cas.dk; webadgang på `vikarbooking.cas.dk`). **Dette bør bekræftes af Tilkaldt.**

| Emne | Det, vi har fundet |
|---|---|
| Leverandør | Lille dansk virksomhed (ca. 3 medarbejdere ifølge offentlige registre). Systemet har rødder tilbage til 2005 og blev relanceret som appbaseret omkring 2016–2017. |
| Målgrupper | Vikarbureauer samt kommunal hjemmepleje, plejecentre og botilbud. |
| Vikarapp | Egne vagter, ledige vagter, »interesseret«-markering, tilgængelighed, biometrisk login. Akutliste, som vikaren selv skal melde sig på løbende. |
| Planlæggerapp | Dagens ubesatte vagter, opret og ret enkeltvagter, notifikationer, antal interesserede. |
| Web | Kundelogin (kunder kan oprette og udsende vagter), push til én eller alle, sms mod gebyr, beskeder, mailskabeloner, vikarkendetegn til matching, hviletidsregler, rådighedsvagter i lønberegning, km-beregning, ønsker, statistik, log, kalendersynkronisering. |
| Integrationer | Direkte til Dinero (læser kunder og varer, skriver fakturakladder) og e-conomic. Løn omtales kun som »forskellige lønsystemer« – Intect er ikke nævnt *(ubekræftet)*. |
| API og eksport | Ingen offentlig API-dokumentation fundet. Kunder kan lave egne dataudtræk, og leverandøren kan danne lønperiodeudtræk. |

**Vurdering (min egen, ikke kildebelagt):** Risikoen ved CAS er primært strategisk: en meget lille leverandør, ingen synlig AI-udvikling, vagtbesættelse baseret på udsendelse og manuelt valg, og en planlæggerapp, der kun håndterer enkeltvagter. For migreringen er det vigtigste ubekendte, hvor fuldstændigt og hvor automatisk data kan trækkes ud (se [12 · Informationsbehov fra CAS](12-cas-informationsbehov.md)).

Kilder: [cas.dk – til vikarbureauer](https://cas.dk/til-vikarbureauer/) · [cas.dk – Dinero-integration](https://cas.dk/dinero-integration/) · [Dinero – CAS Bookingsystem](https://dinero.dk/integrationer/cas-bookingsystem/)

## 3. Danske og nordiske systemer

| Produkt | Position og styrker | AI | Bemærkning |
|---|---|---|---|
| **Temponizer** (Visma) | Den nærmeste fuldsuite-konkurrent: booking, indbygget løn, EAN/PDF-fakturering, flere overenskomster, kompetencestyring, check ind/ud, live-dækningsbidrag, kunde- og vikarlogin. Bruges bl.a. af regionale vikarordninger. Brandede apps. | Ingen fundet | Det system, Vikar27 reelt skal være bedre end. |
| **VKSplan** | Dansk hostet. Vagtbørs, check-in-kvitteringer, kompetencematch, automatisk besked til kunden, når vagten er besat. | Ingen fundet | Lønfiler til Danløn og Salary; Dinero. |
| **VikarProgram** | Kundebestilling, vagtbørs, satsmotor, automatisk løn og fakturering. | Ingen | Udbredelse *(ubekræftet)*. |
| **EG Altiplan Vikar** | **Kundesidens** værktøj: kommuner udbyder vagter til egne afløsere og vikarkorps og vælger selv, hvor bredt de annoncerer. | – | Sælges som middel til at reducere bureauforbrug. |
| **Planday** | Generel vagtplan: bytte, åbne vagter, autoplanlægning. | Assistentintegrationer | Ikke et bureausystem (ingen kundefakturering). |
| **tamigo, Timegrip, SameSystem, Smartplan** | Vagtplan til detail og service. | Prognoser og optimering | Ikke relevante som erstatning, men gode til inspiration om prognoser. |
| **RecMan** (NO), **Intelliplan** (SE) | Rekruttering + bemanding; Intelliplan afstemmer mod overenskomster. | RecMan: AI-matching | Nordiske bureausuiter. |
| **Bemlo** (SE) | Gik fra sygeplejerske-markedsplads til »AI-native« vagtplan for sundhedsvæsenet: egen pulje og bureaupersonale i samme plan. | AI lægger vagtplan, dækker sygdom, fylder åbne vagter inden for regler | Ingen dansk tilstedeværelse fundet. Udbredelse *(ubekræftet)*. |
| **Quinyx** | Enterprise-WFM med AI-assistent. | Ja | Agentbaseret vagtfyldning er tidligt stadie. |

Kilder: [temponizer.dk – funktioner](https://temponizer.dk/funktioner/) · [vksplan.dk – features](https://vksplan.dk/features/) · [vikarprogram.dk](https://www.vikarprogram.dk/) · [EG Altiplan Vikar](https://egsoftware.com/assets/1747042681-eg-altiplan-vikar-2023.pdf) · [bemlo.com](https://www.bemlo.com/en) · [Quinyx Navigate 2026](https://www.quinyx.com/blog/key-takeaways-from-navigate-2026)

## 4. Internationale forbilleder

### 4.1 Bureauplatforme
- **Teambridge** – navngivne, snævre AI-agenter, der udløses af hændelser: Én reagerer på en aflyst vagt, kontakter alle kvalificerede på én gang og bekræfter den første gyldige accept. En anden reagerer, når en vagt stadig er åben fire timer før start, og kan tilføje en bonus inden for en fastlagt politik. ([kilde](https://www.teambridge.com/product/agents))
- **Bullhorn Amplify** – asynkron screening via tale/chat med scorede svar og et rangeret resumé til rekrutteringskonsulenten; beslutningen forbliver menneskelig. ([kilde](https://www.bullhorn.com/news-and-press/press-releases/bullhorn-launches-amplify/))
- **Avionté** – har indlejret Claude i sin platform og lancerer en matchingagent. ([kilde](https://www.avionte.com/news/avionte-launches-enterprise-grade-ai-solutions-to-transform-staffing-industry-workflows))
- **UKG Shiftboard** – automatisk fyldning ved fravær, automatiske telefonopkald med accept via kode.

### 4.2 Sundhedsmarkedspladser
- **Clipboard Health** – *straksbook*; fremmødescore; tidlig adgang til vagter som belønning; kundens favoritter; automatisk genopslag af aflyste vagter.
- **IntelyCare** – ansatte (ikke freelancere); dynamisk vikarløn efter hvor svær vagten er at besætte, mens kunden betaler fast pris; matching vægter kendskab til stedet.
- **ShiftMed** – AI-forløb ved sygemelding med oplyst 71 % erstatningsrate; egne medarbejdere først, ekstern pulje sidst.
- **Florence (UK)** – fyldningsrækkefølge aftales med kunden ved opstart; »haster«-markering ændrer udsendelsen og tilføjer en menneskelig opfølger; kunder kan invitere de samme medarbejdere igen. ([kilde](https://intercom.help/florence-ca/en/articles/15963119-auto-fill-and-urgent-shifts))
- **Instawork** – kundens faste hold med fortrinsret; niveauer med tidlig adgang.

### 4.3 Workforce management
- **Sona (UK, pleje)** – planlægning efter plejeplan, kompetencer og **kontinuitet**; særlige lønregler for sovende vagter og rådighed; sporing af attester og kurser; AI, der foreslår og afventer lederens godkendelse. ([kilde](https://www.sona.ai/industries/care))
- **Deputy, Legion, Connecteam, UKG** – AI-assistenter, der anbefaler og forbereder, men kun handler efter bekræftelse. UKG's skemaagent er udelukkende læsende.

## 5. De stærkeste idéer – og hvad Vikar27 gør med dem

| # | Idé | Bedst hos | Vikar27 |
|---|---|---|---|
| 1 | Hændelsesstyrede, snævre AI-agenter | Teambridge | **Overtages.** Agenter med ét formål og klart mandat (sygemelding, »4 timer til start«, udløbet attest). |
| 2 | Foreslå → godkend, med revisionsspor | Sona, Deputy | **Overtages** som grundprincip (se [07](07-ai-strategi.md)). |
| 3 | Fyldningsrækkefølge pr. kunde | Florence | **Overgås:** rækkefølgen bliver en konfigurerbar *tilbudsstrategi* pr. arbejdssted og indsats. |
| 4 | Egne folk først, bureau sidst – i én plan | ShiftMed, Bemlo | **Overtages på sigt:** kunden kan styre egne afløsere i samme portal. |
| 5 | Straksbook for forhåndsgodkendte | Clipboard Health | **Overtages** for kendte medarbejdere på kendte steder. |
| 6 | Tidlig adgang som anerkendelse | Clipboard, Instawork | **Tilpasses:** fortrinsret for kernemedarbejdere på en indsats – ikke en generel score. |
| 7 | Kundens faste hold | Instawork | **Overtages:** favoritter, faste teams og fravalg i begge retninger. |
| 8 | Automatisk genopslag ved aflysning/udeblivelse | Clipboard | **Overtages.** |
| 9 | Incitament tæt på vagtstart, inden for politik | Teambridge, ShiftMed | **Overvejes** – kræver stillingtagen til ligebehandling og overenskomst. |
| 10 | Match på kendskab og kontinuitet | IntelyCare, Sona | **Overgås:** kendskab bliver førsteklasses data helt ned på indsatsniveau. |
| 11 | Branchespecifikke lønregler og attestsporing | Sona, Temponizer | **Overgås** med forklaret beregningsspor. |
| 12 | Automatisk kundebesked ved besat vagt | VKSplan | **Overtages** og udvides til live-status. |
| 13 | Asynkron AI-screening i rekruttering | Bullhorn | **Kun som støtte** – højrisikoområde (se [10](10-sikkerhed-gdpr-lovgivning.md)). |
| 14 | Produktet er tilgængeligt i generelle AI-assistenter | Planday | **Senere:** en MCP-server gør Vikar27 tilgængeligt fra Claude for interne brugere. |

## 6. Hvad brugerne klager over

Dokumentationen er tynd uden for USA, men mønstrene er tydelige:

- **Medarbejdere:** stive, automatiske pålidelighedsstraffe uden hensyn til sygdom; lange udelukkelser; GPS-tvang ved check-in; ingen introduktion til ukendte steder; app-fejl. ([The Markup](https://themarkup.org/working-for-an-algorithm/2023/10/05/what-happens-when-nurses-are-hired-like-ubers))
- **Kunder:** vikarer, der møder uforberedte; ønske om at få de samme mennesker igen; pres for at reducere bureauforbrug.
- **Disponenter:** ingen direkte anmeldelser fundet. De danske systemers funktionssæt tyder på manuel opfølgning, manuelt valg blandt interesserede og betalte sms'er *(egen slutning)*.

**Konsekvens for Vikar27:** Pålidelighed behandles som et **støttende og gennemsigtigt** forhold – medarbejderen kan se sine egne data, sygdom tæller ikke som upålidelighed, og ingen udelukkes automatisk. Introduktion til arbejdsstedet er en del af bookingen, ikke en eftertanke.

## 7. Akut vagtbesættelse – sådan gør de bedste

| Metode | Fordel | Ulempe |
|---|---|---|
| Samtidig udsendelse – første gyldige accept vinder | Hurtigst | Ignorerer kontinuitet; »kapløb« giver støj |
| Trinvis kaskade med tidsfrister | Beskytter kontinuitet og omkostning | Langsom, hvis de første ikke svarer |
| **Rangeret kortliste + parallelle tilbud til de øverste få + tidsstyret udvidelse** | Bedste balance | Kræver god rangering |

Vikar27 bør bruge den sidste som standard for akutte vagter: tilbud til de tre–fem bedst egnede samtidig, automatisk udvidelse efter en frist, og en menneskelig opfølger (disponenten), når risikoen passerer en tærskel. Se processen i [05 · Moduler og processer](05-moduler-og-processer.md).

## 8. Markedsåbningen

Der findes en reel åbning for et system, der kombinerer:

1. **Fagligheden** – indsatser, teams, kendskab og kontinuitet som kernebegreber;
2. **Dansk regelgrundlag** – overenskomster, hviletid og vikarlov som forklarede, testbare regler;
3. **AI med mandat** – hændelsesstyrede agenter, der foreslår og forbereder, men ikke beslutter over medarbejdere;
4. **Åbenhed** – dokumenterede integrationer til de systemer, danske bureauer faktisk bruger.

> **Kritisk bemærkning:** Åbningen er smal og tidsbegrænset. Temponizer har Visma i ryggen og kan tilføje AI-funktioner hurtigt. Vikar27's varige fordel er derfor ikke »AI«, men den faglige datamodel og de arbejdsgange, der følger af den.
