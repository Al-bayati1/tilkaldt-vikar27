# 10 · Sikkerhed, GDPR og lovgivning

> **Dette er ikke juridisk rådgivning.** Kapitlet oversætter lovkrav til **krav til systemet**, så arkitekturen kan designes rigtigt fra start. Researchen er gennemført i november 2026, overvejende ud fra søgeuddrag og ikke ved gennemlæsning af lovtekster. Paragrafhenvisninger og datoer **skal** efterprøves af jurist og revisor, før de lægges til grund – se listen i afsnit 13.
>
> **Sikkerhedsmærkning:** ✔ = bekræftet i researchen ud fra den nævnte kilde · ◐ = baggrundsviden, ikke genbekræftet · ❓ = usikkert eller modstridende kilder.

## 1. De ti vigtigste konsekvenser for systemet

| # | Konsekvens | Udspringer af |
|---|---|---|
| 1 | **Én regelmotor for arbejdstid på tværs af alle kunder**, med hårde spærringer, begrundede tilsidesættelser og løbende gennemsnit | Arbejdsmiljøloven, arbejdstidsloven |
| 2 | **Tid modelleres i segmenter** (aktiv, sovende på stedet, rådighed uden for stedet) – de tæller forskelligt i hviletid, 48-timers-regel og løn | EU-praksis, overenskomster |
| 3 | **Arbejdstidsregistrering, som medarbejderen selv kan se**, opbevaret i fem år | Arbejdstidsloven § 4 b |
| 4 | **Sammenligningsvilkår pr. arbejdssted og funktion** og automatisk udligning, hvis egne vilkår er ringere | Vikarloven § 3 og ny retspraksis |
| 5 | **Referencetimer, varsel og aflysningskompensation er data** – og afslag må ikke få negative følger | Ansættelsesbevisloven |
| 6 | **Attester gemmes som kontrolregistrering**, ikke som dokument; spærring ved manglende attest | Databeskyttelsesloven, børneattestloven, socialtilsynsloven |
| 7 | **Ingen borgeroplysninger** i systemet – teknisk og proceduremæssigt forhindret | GDPR (dataminimering, rollefordeling) |
| 8 | **AI rangerer ikke medarbejdere og træffer ikke afgørelser** – og alt logges og kan forklares | AI-forordningen, GDPR art. 22 |
| 9 | **Automatisk sletning pr. datatype** og dokumentation for, at den er sket | GDPR art. 5 |
| 10 | **Vikar27 er et forsystem** – bogføring sker i et registreret bogføringssystem, og offentlige kunder får e-faktura | Bogføringsloven, NemHandel |

## 2. Arbejdstid og hviletid

| Regel | Indhold | Status |
|---|---|---|
| Daglig hvileperiode | 11 sammenhængende timer inden for hver 24 timer (arbejdsmiljøloven §§ 50–51; AT-vejledning 5.01.1) | ✔ |
| Ugentligt fridøgn | Ét fridøgn pr. uge i tilknytning til en hvileperiode | ✔ |
| Fravigelse | Hviletiden kan i bestemte tilfælde eller ved aftale nedsættes til 8 timer eller udskydes; overenskomsterne har forskellige grænser (fx højst et antal gange pr. uge) | ✔ – detaljer varierer pr. overenskomst |
| 48-timers-reglen | Højst 48 timer pr. uge i gennemsnit inkl. overarbejde, beregnet over 4 måneder (arbejdstidsloven § 4) | ✔ |
| Natarbejde | Natarbejdere højst 8 timer pr. 24 timer i gennemsnit; ret til helbredskontrol | ✔ |
| Registrering | Objektivt, pålideligt og tilgængeligt system, der måler den daglige arbejdstid. Medarbejderen skal kunne se egne oplysninger. Opbevaring 5 år efter referenceperiodens udløb (§ 4 b, i kraft 1.7.2024) | ✔ |
| Rådighed på arbejdsstedet | Tæller som arbejdstid i forhold til 48-timers-reglen – også når medarbejderen sover. Aflønningen er et særskilt overenskomstspørgsmål | ◐ |
| Rådighed uden for arbejdsstedet | Tæller som hvile, medmindre medarbejderen kaldes ud | ✔ |
| Flere kunder | Bureauet er én arbejdsgiver – vagter hos alle kunder lægges sammen | ✔ (sekundær kilde) |
| Flere arbejdsgivere | Reglerne gælder efter det oplyste pr. ansættelsesforhold | ❓ |

**Krav til systemet**

- Regelmotoren regner på tværs af alle vagter, med regelsæt pr. overenskomst og kunde – versioneret og med gyldighedsperioder.
- Rullende 4-måneders-gennemsnit pr. medarbejder; markering af natarbejdere.
- Tællere for fravigelser, hvor reglerne sætter loft over antallet.
- Hårde spærringer adskilt fra advarsler; tilsidesættelser kræver rettighed, begrundelse og logges.
- Medarbejderen kan oplyse andet arbejde, hvilket giver bløde advarsler.
- Uforanderlige tidsregistreringer med godkendelsesspor; medarbejderens egen visning og eksport.

Kilder: [arbejdstidsloven](https://www.retsinformation.dk/eli/lta/2024/982) · [Beskæftigelsesministeriet om registreringskravet](https://bm.dk/nyheder/nyheder/2024/01/nye-regler-for-registrering-af-ansattes-arbejdstid/) · [AT-vejledning om daglig hvileperiode](https://at.dk/regler/at-vejledninger/daglig-hvileperiode-5-01-1/)

## 3. Vikarloven – ligebehandling

- **Ligebehandlingsprincippet** (§ 3): Under udsendelsen skal vikarens arbejdstid, overarbejde, pauser, hvile, natarbejde, ferie, helligdage og løn mindst svare til, hvad der ville gælde ved direkte ansættelse hos brugervirksomheden. ✔
- **Overenskomstundtagelsen** (§ 3, stk. 5) er **indsnævret**: Arbejdsretten har i november 2025 og januar 2026 fortolket undtagelsen i lyset af EU-Domstolens praksis – en dækkende overenskomst er ikke i sig selv nok; ringere vilkår skal opvejes af kompenserende fordele. ✔ Efterfølgende højesteretspraksis er omtalt i én kilde. ❓

> **Dette er sandsynligvis den lovændring med størst betydning for datamodellen.** Et vikarbureau kan ikke længere uden videre nøjes med at kende sin egen overenskomst – det skal kunne dokumentere sammenligningen med kundens vilkår.

**Krav til systemet**

- En versioneret **profil for sammenligningsvilkår** pr. arbejdssted og funktion: gældende overenskomst og lokalaftaler, løntrin og anciennitetsregler, tillæg, overarbejde, pauser, feriefridage, helligdagsordning, pension.
- **Sammenligning pr. vagt** mellem egne vilkår og sammenligningsvilkår, automatisk udligningslinje ved difference – og gemt dokumentation.
- Medarbejderens egen visning af de gældende vilkår for en udsendelse.

Kilder: [vikarloven](https://www.retsinformation.dk/eli/lta/2013/595) · [Arbejdsrettens dom af 3. november 2025](https://arbejdsretten.dk/afgoerelser/afgoerelser/2025/arbejdsrettens-dom-af-3-november-2025)

## 4. Ansættelsesbeviser og uforudsigelige arbejdsmønstre

Ansættelsesbevisloven (lov nr. 501 af 16.5.2023, i kraft 1.7.2023):

- Kernevilkår skal oplyses inden for 7 kalenderdage. ✔
- For vikarer skal brugervirksomhedens identitet oplyses, så snart den er kendt. ✔
- Ved **uforudsigeligt arbejdsmønster** skal kontrakten angive, at tidsplanen er variabel, garanterede betalte timer, **referencetimer og -dage**, **mindste varsel** og eventuel **frist for aflysning**. ✔
- Arbejde kan kun kræves inden for referencetimerne og med det angivne varsel. Ellers kan medarbejderen **afslå uden negative følger**. ✔
- Kompensation ved for sen aflysning er omtalt i lovbemærkninger og juridisk litteratur; lovens præcise ordlyd er ikke efterprøvet. ❓
- Ved tilkaldeansættelser over 3 måneder gælder en formodningsregel om et mindste antal betalte timer. ✔

**Krav til systemet**

- Kontraktgenerator med alle obligatoriske felter, digital underskrift og dokumentation for udlevering.
- Automatisk **udsendelsesbekræftelse** pr. opgave med brugervirksomhedens identitet.
- Medarbejderens referencetimer gemmes struktureret; tilbud uden for referencetimer eller varsel markeres som frivillige.
- **Afslag indgår aldrig i rangeringen** (se [07](07-ai-strategi.md)).
- Aflysningsfrister som konfiguration; automatisk kompensationslinje til medarbejderen og viderefakturering efter kundens aftale.
- Overvågning af anciennitet og faktisk arbejdsomfang over tid.

Kilde: [ansættelsesbevisloven](https://www.retsinformation.dk/eli/lta/2023/501)

## 5. Løn – hvad Vikar27 skal kunne, og hvad Intect gør

*Hele dette afsnit er baggrundsviden (◐) og skal gennemgås med lønansvarlig og overenskomstparterne. Satser er ikke undersøgt.*

| Emne | Vikar27 | Intect |
|---|---|---|
| Timer, grundløn, tillæg pr. lønart | Beregner og forklarer | Modtager |
| Feriegodtgørelse for timelønnede (12,5 %) | Estimerer til dækningsbidrag | Beregner og indberetter |
| ATP, pension, øvrige bidrag | Estimerer | Beregner og afregner |
| Skat og eIndkomst | – | Beregner og indberetter |
| Sygdom | Registrerer fravær og berørte vagter | Beregner sygeløn/dagpengegrundlag |
| Søgnehelligdage | Regler pr. overenskomst som data | Opsparing/udbetaling |

**Kendte faldgruber, motoren skal teste:** opdeling ved midnat og månedsskifte · sommer-/vintertid · stabling af tillæg · hvilket grundlag procenttillæg beregnes af · tilbagevirkende satsændringer · afrunding · lokalaftaler pr. kunde · reduceret sats for sovende timer · døgnvagter opdelt i aktive og sovende timer.

## 6. Attester, autorisation og tavshedspligt

| Emne | Regel | Status |
|---|---|---|
| **Børneattest** | Skal indhentes med samtykke før ansættelse af personer, der har direkte kontakt med børn under 15 år som fast led i arbejdet | ✔ |
| **Straffeattest – generelt** | Private arbejdsgivere må behandle oplysningen efter databeskyttelseslovens § 8, stk. 3 – sent i forløbet og kun hvor stillingen kræver det | ✔ |
| **Straffeattest – sociale tilbud** | Godkendte sociale tilbud skal indhente straffeattest før ansættelse, også for vikarer; socialtilsynet fører kontrol (socialtilsynsloven § 12 a) | ✔ |
| **Opbevaring** | Attester slettes, når formålet er opfyldt. Normalt registreres kun »set, dato, resultat, af hvem« | ✔ (Datatilsynets vejledning) |
| **Autorisation** | Sygeplejersker og social- og sundhedsassistenter er autoriserede; kontrol i Autorisationsregistret ved ansættelse og løbende | ◐ |
| **Tavshedspligt** | Straffeloven § 152 ff., sundhedsloven § 40, forvaltningsloven § 27 | ◐ |
| **Arbejdstilladelse** | Udløbsdato skal følges | ◐ |

**Krav til systemet**

- Et **legitimationsobjekt** pr. medarbejder: type, udsteder, kontrolleret af, dato, udløb eller dato for genkontrol, og politik for dokumentation.
- **Spærring pr. kundekrav:** en vagt på et tilbud med børn kan ikke tildeles uden registreret børneattest.
- Indhentning af attester sker uden for systemet (der findes ingen offentlig API); Vikar27 **sporer status, frister og påmindelser**.
- Tidsbegrænset, samtykkebaseret deling af en **bekræftelse** til kunden (»Tilkaldt har kontrolleret …«) frem for selve dokumentet.
- Automatisk sletning af eventuelle kopier.

## 7. Databeskyttelse

### 7.1 Roller

| Data | Rolle | Bemærkning |
|---|---|---|
| Medarbejdere, kandidater, kundekontakter | Tilkaldt er **dataansvarlig** | |
| Borgere hos kunden | Kunden (kommunen/tilbuddet) er dataansvarlig; vikaren handler under kundens instruks | ◐ – Vikar27 bør **ikke** indeholde borgeroplysninger. Kan det ikke undgås, kræves en databehandleraftale med kunden |
| Leverandører (hosting, AI, sms, underskrift) | **Databehandlere** for Tilkaldt | Databehandleraftaler og overblik over underdatabehandlere |
| Ved et senere softwareprodukt | Tilkaldt bliver databehandler for andre bureauer | Kræver et andet niveau af dokumentation og revision |

### 7.2 Behandlingsgrundlag (◐)

- Ansættelsesforholdet: GDPR art. 6, stk. 1, litra b, c og f; følsomme oplysninger efter art. 9, stk. 2, litra b, og databeskyttelseslovens § 12.
- CPR-nummer: databeskyttelseslovens § 11 (indberetningspligt til skat giver hjemmel).
- Strafbare forhold: databeskyttelseslovens § 8, stk. 3.
- **Samtykke bør ikke være hovedgrundlaget** i ansættelsesforhold, fordi det sjældent er frivilligt.

### 7.3 Opbevaring og sletning

| Datatype | Frist | Status |
|---|---|---|
| Afviste ansøgere | Ca. 6 måneder; længere kun med samtykke eller særlig begrundelse | ✔ |
| Personalesager | Op til 5 år efter fratrædelse (praksis, ikke lovfastsat) | ✔ (sekundær kilde) |
| Arbejdstidsregistreringer | 5 år efter referenceperioden | ✔ |
| Bogføringsmateriale | 5 år fra regnskabsårets udløb | ✔ |
| Straffe- og børneattester | Slettes, når formålet er opfyldt | ✔ |
| AI-log | Fastlægges i konsekvensanalysen; mindst så længe, at forslag kan efterprøves | – |

**Krav til systemet:** sletteregler pr. datatype som konfiguration; automatiske slettejob med dokumentation; »juridisk tilbageholdelse« ved verserende sager; anonymisering frem for sletning, hvor statistik skal bevares.

### 7.4 Konsekvensanalyse

Datatilsynet anfører, at behandling med AI »næsten altid« udløser krav om konsekvensanalyse, og har offentliggjort skabeloner. ✔ For Vikar27 er analysen **obligatorisk i praksis**: systematisk behandling af medarbejderdata, CPR, strafbare forhold, AI-støttet matching og lokationskontrol. Den bør påbegyndes i fase 0 og holdes ajour.

### 7.5 Kontrolforanstaltninger over for medarbejdere

Datatilsynets vejledning kræver hjemmel, sagligt formål, proportionalitet og forudgående information om formål, omfang og anvendelse. ✔ Arbejdsmarkedets aftale om kontrolforanstaltninger indeholder et varsel på seks uger. ◐ Kontrol af medarbejdere er et tilsynstema i 2026. ✔

**Krav til systemet:** check-in kontrollerer positionen *i øjeblikket* – ingen løbende sporing; manuel reserveløsning; positionsdata indgår ikke i rangering; funktionen aktiveres pr. kunde efter varsling.

### 7.6 Tredjelandsoverførsel og AI-leverandør

- EU–USA-rammeaftalen om databeskyttelse er gældende; en anke verserer ved EU-Domstolen. ✔ Standardkontraktbestemmelser og en overførselsvurdering bør findes som reserve.
- Anthropics egen API tilbyder ikke behandling afgrænset til EU; det kan opnås via Amazon Bedrock eller Google Vertex AI. ✔
- Løsningen er de to spor beskrevet i [07, afsnit 7](07-ai-strategi.md).
- **Kundekontrakter:** Kommunale databehandleraftaler og udbudsvilkår kan indeholde forbud mod eller skærpede krav til behandling uden for EU. Tilkaldts eksisterende kundeaftaler bør gennemgås for dette. ◐

### 7.7 De registreredes rettigheder

Systemet skal understøtte indsigt (samlet eksport pr. person), berigtigelse, sletning, begrænsning og indsigelse – og en **menneskelig vurdering** af enhver afgørelse, AI har medvirket til.

## 8. AI-regulering

| Regel | Indhold | Status |
|---|---|---|
| **Højrisikoområde** | AI til rekruttering og screening, til fordeling af opgaver ud fra adfærd eller personlige træk, og til overvågning eller evaluering af medarbejdere (AI-forordningens bilag III, pkt. 4) | ◐ |
| **Undtagelse** | Snævre, forberedende eller proceduremæssige opgaver kan falde uden for – **men ikke, hvis systemet profilerer personer** (art. 6, stk. 3) | ◐ |
| **Udbyder og idriftsætter** | Den, der selv bygger et højrisikosystem oven på en generel model, bliver **udbyder** – med krav om risikostyring, dokumentation, overensstemmelsesvurdering og registrering | ◐ |
| **Idriftsætterens pligter** | Information til medarbejderrepræsentanter og berørte medarbejdere før ibrugtagning; menneskeligt tilsyn; logning | ✔ (art. 26) |
| **Gennemsigtighed** | Personer skal vide, når de interagerer med AI (art. 50) – gældende siden 2.8.2026 | ✔ |
| **AI-færdigheder** | Organisationen skal understøtte medarbejdernes AI-kompetencer (art. 4) | ◐ |
| **Tidsplan** | Højrisikokravene i bilag III er med ændringsforordning (EU) 2026/1744 udskudt til **2.12.2027** | ✔ (flere advokatfirmaer) |
| **GDPR art. 22** | Forbud mod afgørelser alene baseret på automatisk behandling med væsentlig virkning for den enkelte – kan omfatte automatisk afvisning af ansøgere og automatisk fordeling af indtægtsgivende vagter | ◐ |
| **Platformsdirektivet** | Regler for algoritmisk ledelse; dansk gennemførelse forsinket, lovforslag ventet i 2027. Om en bureauapp er omfattet, er uafklaret | ✔ / ❓ |

**Konsekvens for designet (uddybet i [07](07-ai-strategi.md)):**

1. Egnethed afgøres af regler; rangering af en gennemsigtig pointmodel; sprogmodellen forklarer og formidler.
2. Et menneske træffer afgørelsen og kan begrunde den.
3. Forslag, faktorer og beslutninger logges.
4. Ingen beskyttede kendetegn eller stedfortrædere som faktorer; skævhedskontrol.
5. Medarbejdere informeres om, hvor og hvordan AI indgår, og har en klagevej.
6. Rekrutteringsstøtte udskydes til efter en særskilt vurdering.

> **Kritisk bemærkning:** Udskydelsen til december 2027 er ikke en anledning til at vente. De arkitekturvalg, der gør kravene lette at opfylde – logning, forklarlighed, menneskelig kontrol – er billige nu og dyre senere. Og GDPR art. 22 gælder allerede.

## 9. Bogføring, fakturering og moms

- **Bogføringsloven** (lov nr. 700 af 24.5.2022): digital bogføring i et registreret system; materiale opbevares i 5 år. ✔ Vikar27 er et **forsystem**, der skal indgå i beskrivelsen af bogføringsproceduren og kunne dokumentere sporet fra vagt til fakturalinje.
- **E-faktura til offentlige kunder:** elektronisk faktura via NemHandel med EAN/GLN, ordre-/rekvisitionsnummer og kontaktperson. ◐
- **Format:** Det planlagte skifte til OIOUBL 3.0 er efter det oplyste aflyst i 2026; OIOUBL 2.1 fortsætter, indtil et kommende Peppol-baseret format indføres (planlagt 2028–2029). ❓ – kilderne er ikke helt enslydende. **Konsekvens:** Vikar27 danner ikke selv fakturaformatet, men overlader det til Dinero eller et adgangspunkt.
- **Moms:** Udgangspunktet er efter det oplyste, at levering af personale er momspligtig – også til social- og sundhedsområdet – mens sundhedsydelser leveret direkte til borgere kan være fritaget. ❓ **Skal afklares med revisor.** Systemet skal kunne håndtere momsbehandling pr. kunde, aftale og ydelsestype, med gyldighedsperiode.

## 10. Øvrige forhold

| Emne | Vurdering | Status |
|---|---|---|
| **NIS2** | Tilkaldt er næppe direkte omfattet, men kommunale og regionale kunder vil stille sikkerheds- og underretningskrav i kontrakterne | ❓ |
| **Whistleblowerordning** | Krav om intern ordning ved 50 eller flere ansatte; vikarer tæller med | ◐ |
| **Tilgængelighed** | Lovkravene retter sig mod forbrugertjenester; offentlige kunder kan dog kræve WCAG AA | ❓ |
| **Arbejdsklausuler** | Kommunale kontrakter kan kræve dokumentation for løn og arbejdstid pr. opgave → eksport pr. kunde | ◐ |
| **Borgerdokumentation** | Journalføring og hændelsesindberetning hører hjemme i kundens systemer. Vikar27 må ikke blive en skyggejournal | ◐ |
| **Forskelsbehandling** | Forskelsbehandlingsloven gælder også for AI-støttet matching | ◐ |
| **Løngennemsigtighed** | EU-direktiv med frist i 2026; dansk status ikke undersøgt | ❓ |
| **Databeskyttelsesrådgiver** | Om Tilkaldt er forpligtet til at udpege en, afhænger af behandlingens omfang – bør vurderes | ❓ |

## 11. Sikkerhedsarkitektur

| Område | Foranstaltninger |
|---|---|
| **Identitet og adgang** | Tofaktor for alle interne; MitID-bekræftet identitet for vikarer; rolle × afgrænsning × dataklasse; mindst mulige rettigheder; kvartalsvis adgangsgennemgang; automatisk lukning ved fratrædelse |
| **Databeskyttelse** | Kryptering under transport og i hvile; feltkryptering af CPR og bankoplysninger med særskilt nøgle; følsomme data i adskilt skema; dokumenter via kortlivede links; ingen følsomme data i logs, notifikationer eller sms |
| **Sporbarhed** | Uforanderligt revisionsspor for ændringer; **læselog** for klasse C-data; periodisk gennemgang af loggen; alarmer ved usædvanlige opslag |
| **Applikation** | Rettigheder håndhæves i API og database; inputvalidering mod fælles skemaer; afhængighedsscanning; hemmeligheder i nøgleboks; automatiske rettighedstest pr. rolle |
| **AI** | Gateway med dataminimering og pseudonymisering; filter mod CPR-mønstre i fritekst; værktøjer med brugerens rettigheder; beskyttelse mod, at indhold i mails eller dokumenter kan styre assistenten; fuld log |
| **Drift** | EU-hosting; løbende backup med øvet gendannelse; overvågning; adskilte miljøer; produktionsdata bruges aldrig i udvikling; nøddriftsprocedure |
| **Enheder** | Biometri og sikkert nøglelager på mobil; fjernudlogning; parrede skærme med skrivebeskyttet, afgrænset adgang |
| **Leverandører** | Databehandleraftaler; overblik over underdatabehandlere og behandlingssteder; årlig gennemgang af revisionserklæringer |
| **Organisation** | Navngiven ejer af sikkerhed; beredskabsplan med 72-timers-frist for anmeldelse af brud; oplæring; årlig ekstern sikkerhedstest før og efter idriftsættelse |

## 12. Leverancer, der skal foreligge før første produktionsbrug

- [ ] Konsekvensanalyse (inkl. AI-funktioner og tredjelandsvurdering)
- [ ] Fortegnelse over behandlingsaktiviteter
- [ ] Risikovurdering og sikkerhedspolitik
- [ ] Databehandleraftaler med alle leverandører
- [ ] Slette- og opbevaringspolitik – implementeret i systemet
- [ ] Opdaterede privatlivsoplysninger til medarbejdere, kandidater og kundekontakter
- [ ] Information og varsling om kontrolforanstaltninger og AI-anvendelse
- [ ] AI-register og procedure for menneskelig vurdering og klage
- [ ] Beskrivelse af bogføringsprocedure med Vikar27 som forsystem
- [ ] Beredskabsplan og nøddriftsprocedure – afprøvet
- [ ] Ekstern sikkerhedstest gennemført og fund lukket
- [ ] Rettigheds- og adgangsoversigt godkendt af ledelsen

## 13. Punkter, der skal bekræftes af jurist eller revisor

1. Den præcise ordlyd af ansættelsesbevislovens regler om aflysningskompensation.
2. Vikarlovens stykkehenvisninger, eventuelle lovændringer i 2026 og rækkevidden af den nye retspraksis for Tilkaldts overenskomstgrundlag.
3. Seneste lovbekendtgørelse af arbejdstidsloven og reglerne ved flere arbejdsgivere.
4. Hvilke overenskomster og lokalaftaler der gælder for Tilkaldts medarbejdergrupper – og hele afsnit 5.
5. Rollefordelingen for oplysninger om borgere, og om behovsbeskrivelser i indsatser kan undgås eller kræver databehandleraftale.
6. Momsbehandlingen af Tilkaldts ydelser.
7. Status for e-fakturaformater.
8. Om den valgte AI-arkitektur falder uden for højrisikokategorien – og Tilkaldts pligter, hvis den ikke gør.
9. Krav i eksisterende kundekontrakter til behandlingssted, underleverandører og sikkerhed.
10. Pligt til databeskyttelsesrådgiver og whistleblowerordning.
11. Regler for optagelse og transskription af telefonsamtaler.
