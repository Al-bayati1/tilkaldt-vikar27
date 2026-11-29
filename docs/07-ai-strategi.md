# 07 · AI-strategi

> **Status:** Anbefaling til beslutning. Juridiske vurderinger er arbejdshypoteser, der skal bekræftes (se [10](10-sikkerhed-gdpr-lovgivning.md)). Model- og prisoplysninger er fra november 2026 og ændrer sig.

## 1. Grundholdning

> **AI foreslår. Regler afgør. Mennesker beslutter.**

»AI-first« betyder ikke, at AI bestemmer mest muligt. Det betyder, at hver arbejdsgang er designet ud fra spørgsmålet: *Hvad ville en dygtig, altid tilgængelig kollega kunne forberede her – så mennesket kun skal tage stilling?*

Tre lag holdes skarpt adskilt:

| Lag | Hvad | Teknologi | Kan AI ændre det? |
|---|---|---|---|
| **1 · Regler** | Hvem *må* tage vagten? Hvad *skal* der betales? | Deterministisk regelkerne | **Nej – aldrig** |
| **2 · Rangering** | Hvem er *bedst egnet* blandt de tilladte? | Gennemsigtig, regelbaseret pointmodel med vægte fastsat af mennesker | Nej – AI kan foreslå justering af vægte, som mennesker godkender |
| **3 · Assistance** | Forstå fritekst, forklare, opsummere, skrive udkast, opdage mønstre | Claude | Ja – det er AI's arbejdsområde |

Opdelingen er både fagligt og juridisk begrundet: Rangering af medarbejdere til arbejde er et område, EU's AI-forordning behandler som højrisiko. Ved at holde selve rangeringen regelbaseret og forklarlig – og bruge sprogmodellen til at *forstå og formidle* – opnår vi hovedparten af værdien med en markant lavere risiko. **Den juridiske holdbarhed af denne afgrænsning skal bekræftes af en jurist.**

## 2. Fire niveauer af selvstændighed

| Niveau | AI må | Eksempel | Kontrol |
|---|---|---|---|
| **N0 · Oplyser** | Svare og opsummere ud fra data, brugeren selv har adgang til | »Hvem har været flest gange på Egelunden?« | Kildehenvisning |
| **N1 · Skriver udkast** | Forberede tekst, som et menneske sender | Svar til kunde, vagtbriefing, statusrapport | Mennesket redigerer og sender |
| **N2 · Foreslår handling** | Forberede en handling, som udføres med ét klik | »Start kaskade til disse fem« · »Opret bestilling ud fra denne mail« | Mennesket godkender; beslutningen logges |
| **N3 · Handler inden for mandat** | Udføre forud definerede, omgørlige handlinger efter en fastlagt politik | Sende statusbesked til kunde; oprette opfølgningsopgave; genudbyde en aflyst vagt efter kundens aftalte strategi | Politik godkendt på forhånd; alt logges; kan slås fra pr. funktion |

**AI må aldrig:** ansætte eller afvise kandidater · udelukke, nedprioritere eller sanktionere medarbejdere · tilsidesætte en regel · ændre satser, regelsæt eller rettigheder · godkende egne forslag · se data, den kaldende bruger ikke selv må se.

Alle funktioner starter på det laveste niveau, der giver værdi, og flyttes kun op, når evalueringer og drift har vist, at det er forsvarligt.

## 3. Anvendelser – prioriteret

| # | Anvendelse | Værdi | Niveau | Følsomhed | Fase |
|---|---|---|---|---|---|
| 1 | **Bestillingsindtag:** mail, sms og telefonnotat → struktureret bestillingsudkast | Høj | N2 | Lav | 2 |
| 2 | **Forklaring af kandidatforslag** (»kender stedet, 14 vagter, ledig, 12 min. væk«) | Høj | N0 | Middel | 2 |
| 3 | **Disponentens assistent:** spørgsmål og kommandoer i naturligt sprog | Høj | N0–N2 | Middel | 2–3 |
| 4 | **Kommunikationsudkast:** til kunder og vikarer, i Tilkaldts tone | Høj | N1 | Lav | 2 |
| 5 | **Erstatningsagent** ved sygdom og aflysning | Høj | N2 → N3 | Middel | 3 |
| 6 | **»Fire timer til start«-agent:** eskalerer ubesatte vagter med konkrete forslag | Høj | N2 | Middel | 3 |
| 7 | **Driftsobservationer** til live-driftscenter og morgenoverblik | Middel | N0 | Lav (aggregeret) | 3 |
| 8 | **Økonomikontrol:** usædvanlige timer, beløb og dækningsbidrag; forklaring af afvigelser | Høj | N0–N2 | Middel | 4 |
| 9 | **Compliance-agent:** udløb, manglende dokumenter, hviletidsmønstre | Høj | N2 → N3 (påmindelser) | Middel | 3 |
| 10 | **Dokumentforståelse:** uddrag af uddannelsesbeviser og kursusbeviser til forslag om registrering | Middel | N2 | Høj (persondata) | 4 |
| 11 | **Ledelsesrapporter:** ugentligt notat med nøgletal, udvikling og anbefalinger | Middel | N1 | Lav (aggregeret) | 4 |
| 12 | **Prognoser** for bemandingsbehov og dækningsrisiko | Høj | N0 | Lav (aggregeret) | 5 |
| 13 | **Kvalitetsanalyse:** mønstre i feedback og opfølgningssager | Middel | N0 | Middel | 5 |
| 14 | **Vikarens assistent:** »Hvorfor fik jeg dette beløb?«, »Hvilke vagter passer mig i næste uge?« | Middel | N0 | Middel | 5 |
| 15 | **Kundens assistent:** bestilling i naturligt sprog, forbrugsspørgsmål | Middel | N2 | Lav | 5 |
| 16 | **Rekrutteringsstøtte:** strukturering af CV, forslag til samtalespørgsmål, mødereferat | Middel | N1 | **Højrisikoområde** | 6 |
| 17 | **Telefoni:** opkaldsresumé og forslag til opfølgning | Middel | N1 | Høj – kræver juridisk afklaring af optagelse | 6 |
| 18 | **Adgang fra Claude:** interne brugere kan spørge Vikar27 via en MCP-server | Lav–middel | N0 | Middel | 6 |

**Prognoser (nr. 12)** bygges primært med klassiske statistiske metoder på historiske data – ikke med en sprogmodel. Claude bruges til at forklare prognosen og foreslå handlinger.

## 4. Matching – sådan foreslås en medarbejder

```mermaid
flowchart LR
  A[Vagt + arbejdsstedets krav] --> B[1 · Egnethedskontrol<br/>hårde regler]
  B -->|udelukkede, med årsag| X[Vises for disponenten]
  B -->|egnede| C[2 · Pointmodel<br/>gennemsigtige faktorer og vægte]
  C --> D[3 · Forklaring<br/>Claude formulerer »hvorfor«]
  D --> E[Disponent godkender<br/>eller ændrer]
  E --> F[Log: forslag, valg, begrundelse]
```

### Faktorer i pointmodellen

| Faktor | Retning | Bemærkning |
|---|---|---|
| Kendskab til arbejdssted og indsats | Højere er bedre | Den vigtigste faktor for kontinuitet |
| Kundens ønske (favorit, fast team) | Positivt | |
| Medarbejderens egne ønsker (tidspunkt, sted, omfang) | Positivt | Systemet arbejder også *for* medarbejderen |
| Oplyst tilgængelighed | Positivt | |
| Afstand og transporttid | Kortere er bedre | |
| Fordeling af timer i forhold til ønsket omfang | Udjævnende | Modvirker, at få medarbejdere får alt |
| Kompetenceniveau ud over minimumskrav | Positivt | |
| Risiko for regelkonflikt (tæt på hviletids- eller timegrænse) | Negativt | |
| Forventet dækningsbidrag | Svagt, og kun som sidste kriterium | Må ikke fortrænge kontinuitet og kvalitet |

### Faktorer, der aldrig må indgå

- Køn, alder, etnicitet, religion, helbred, graviditet, fagforeningsforhold – eller oplysninger, der kan fungere som stedfortrædere for dem.
- **Sygefravær.**
- **Afslag på tilbud.** Medarbejderen har ret til at sige nej uden konsekvenser.
- Fri tekst fra enkeltpersoner uden struktureret, efterprøvet grundlag.

### Gennemsigtighed

- Disponenten ser altid delscorer og udelukkelsesårsager.
- **Medarbejderen kan se, hvilke faktorer der påvirker rangeringen generelt**, og sine egne data (kendskab, ønsker, tilgængelighed).
- Medarbejdere kan altid selv se og anmode om de vagter, de er kvalificerede til. At være uden for første tilbudsrunde er derfor aldrig et endeligt fravalg.
- Rangeringens udfald overvåges for skævheder (fordeling af timer på tværs af grupper), og resultatet indgår i den faste ledelsesrapportering.

## 5. Navngivne agenter med snævert mandat

Én »superagent«, der kan alt, er svær at teste og umulig at stole på. Vikar27 bruger agenter med **én udløser, ét formål og ét mandat**.

| Agent | Udløser | Gør | Må ikke |
|---|---|---|---|
| **Indtag** | Mail/sms/telefonnotat modtaget | Opretter bestillingsudkast; markerer usikre felter | Oprette vagter uden bekræftelse |
| **Erstatning** | Sygemelding, afmelding, udeblivelse | Finder egnede, foreslår strategi, forbereder besked til kunden | Tildele en vagt uden medarbejderens accept |
| **Fire timer til start** | Vagt ubesat ved tærskel | Foreslår konkrete næste skridt | Tilbyde tillæg uden for fastlagt politik |
| **Compliance** | Dagligt + ved ændringer | Finder udløb og regelrisici; sender påmindelser | Spærre eller frigive medarbejdere (det gør regelkernen) |
| **Økonomikontrol** | Før periodelås | Markerer og forklarer afvigelser | Rette linjer |
| **Kommunikation** | Brugeren beder om udkast | Skriver i aftalt tone med korrekte fakta fra systemet | Sende uden godkendelse (undtagen N3-skabeloner) |
| **Rapport** | Ugentligt / månedligt | Skriver ledelsesnotat med kildehenvisninger | Opfinde tal – alle tal hentes via værktøjer |
| **Kvalitet** | Ny feedback / periodisk | Samler mønstre, foreslår opfølgning | Vurdere enkeltpersoner |

## 6. Teknisk arkitektur: AI-gatewayen

Alle modelkald går gennem én intern tjeneste. Ingen klient og ingen anden del af systemet taler direkte med Claude.

```mermaid
flowchart TB
  U[Bruger i web/app] --> F[AI-funktion<br/>fx »forklar forslag«]
  F --> G
  subgraph G[AI-gateway]
    G1[Rettighedskontekst<br/>brugerens roller og afgrænsning]
    G2[Dataminimering og pseudonymisering]
    G3[Instruktioner – versionerede]
    G4[Værktøjer – typede, med mandat]
    G5[Rutevalg: model og behandlingssted]
    G6[Log · forbrug · evaluering]
  end
  G --> M[Claude]
  G4 --> D[(Vikar27-data<br/>via domænemodulerne)]
```

| Komponent | Ansvar |
|---|---|
| **Rettighedskontekst** | Hvert værktøjskald udføres med brugerens rettigheder. AI kan ikke hente noget, brugeren ikke selv kunne slå op |
| **Dataminimering** | Kun de felter, opgaven kræver. CPR, bankoplysninger, attestoplysninger og helbredsoplysninger sendes **aldrig**. Navne erstattes af pladsholdere, som sættes tilbage i svaret, hvor det er muligt |
| **Fritekstfilter** | Mønstergenkendelse for CPR-numre og lignende i fritekst, før noget sendes |
| **Instruktioner** | Versionsstyrede; en ændring kræver, at evalueringerne er bestået |
| **Værktøjer** | Dedikerede, typede værktøjer (`find_eligible_workers`, `get_shift`, `draft_message`) frem for generel dataadgang. Læseværktøjer er frie; skriveværktøjer kræver godkendelse efter niveau |
| **Rutevalg** | Vælger model og behandlingssted efter funktionens dataklasse (afsnit 7) |
| **Log** | Formål, model, instruktionsversion, datareferencer, forbrug, forslag og menneskets beslutning |

### Byggemåde

- **Enkeltkald med struktureret svar** til udtræk, klassifikation og udkast – langt de fleste funktioner.
- **Værktøjsbrug i en styret løkke** til assistenten og agenterne, kørt i Vikar27's egen API-tjeneste, så værktøjerne udføres inden for systemets sikkerhedsgrænse.
- **Anthropics »Managed Agents«** – hvor Anthropic driver agentløkken og et afviklingsmiljø – fravælges til funktioner med persondata: Tjenesten er i beta, gemmer sessionshistorik, indtil den slettes, og tilbydes ikke med behandling afgrænset til EU. Den kan overvejes senere til planlagte analyser på anonymiserede data.

### Modelvalg

| Opgavetype | Model | Begrundelse |
|---|---|---|
| Standard: assistance, forklaring, udkast, agenter | `claude-opus-5-5` | Aktuel standardmodel med stærk ræsonnering og værktøjsbrug |
| Store mængder enkle udtræk og klassifikationer | `claude-haiku-5-5` | Meget lav pris og høj hastighed; kvaliteten bekræftes med evalueringer |
| Særligt krævende analyser | Vurderes ved behov | De mest avancerede modeller kræver 30 dages datalagring hos leverandøren og tilbydes ikke nødvendigvis med EU-behandling |

Modelvalg er **konfiguration pr. funktion**, ikke kode – og afgøres af evalueringer, ikke af forventninger.

<details>
<summary>Tekniske noter til udviklere</summary>

- Brug den officielle `@anthropic-ai/sdk`; modelkald kun fra serveren.
- Tænkning er altid aktiv på de aktuelle modeller; dybden styres med `output_config.effort`. Standard for `claude-opus-5-5` er `medium` – sæt niveauet eksplicit pr. funktion.
- Tvungen værktøjsbrug (`tool_choice: any/tool`) afvises af de nyeste modeller. Brug strukturerede svar (`output_config.format`) eller `strict: true` på værktøjer.
- Håndtér `stop_reason: "refusal"` eksplicit, og aktivér serverbaseret reserve­model, hvor platformen understøtter det.
- Stabilt indhold først (værktøjer, instruktioner), variabelt indhold sidst – så mellemlagring af prompter virker. Kontrollér `usage.cache_read_input_tokens`.
- Brug streaming til lange svar; ikke-tidskritiske massekørsler kan køres som batch til halv pris, hvor platformen tilbyder det.
- Kontrollér funktionsunderstøttelse pr. platform (førstepart, Bedrock, Vertex) – ikke alle funktioner findes alle steder.

</details>

## 7. Databeskyttelse og behandlingssted

Dette er strategiens vigtigste afklaringspunkt.

**Fakta (november 2026, skal genbekræftes):**

- Anthropics egen API tilbyder behandling »globalt« eller »kun USA« – **ikke** »kun EU«.
- Behandling inden for EU kan opnås via **Amazon Bedrock** (EU-profiler) eller **Google Vertex AI** (EU-endepunkt), mod et pristillæg. Udvalget af modeller og funktioner er dér typisk smallere og senere end hos Anthropic direkte.
- Anthropics databehandleraftale med standardkontraktbestemmelser er en del af de kommercielle vilkår, og erhvervsdata bruges ikke til træning uden tilladelse.
- EU–USA-rammeaftalen om databeskyttelse er gældende, men under fortsat retlig prøvelse.

**Anbefaling – to spor bag samme gateway:**

| Spor | Bruges til | Behandlingssted |
|---|---|---|
| **A · Uden personhenførbare data** | Udkast, prognoseforklaringer, aggregerede rapporter, udvikling med fiktive data, og opgaver, hvor data er effektivt pseudonymiseret | Tilkaldts egen Anthropic-API |
| **B · Med personoplysninger** | Opgaver, hvor identificerbare oplysninger ikke kan undgås (fx en mailtråd med navne) | EU-afgrænset behandling via Bedrock eller Vertex |

Hvilke funktioner der hører til hvilket spor, afgøres i **konsekvensanalysen** og af **kundernes kontraktkrav** – flere kommuner stiller krav om behandling inden for EU. Gatewayen bygges fra start, så skiftet er konfiguration.

> **Kritisk bemærkning:** Ønsket om at bruge »vores egen Anthropic API« til mest muligt støder her mod databeskyttelsen. Min anbefaling er ikke at vælge én vej nu, men at bygge gatewayen leverandørneutral og lade konsekvensanalysen afgøre fordelingen. Spor A alene dækker allerede en stor del af værdien, hvis pseudonymiseringen er god.

**Uanset spor gælder:** ingen borgeroplysninger, ingen klasse C-data, ingen modelkald fra klienter, og fuld log.

## 8. Kvalitetssikring af AI

| Mekanisme | Indhold |
|---|---|
| **Evalueringssæt pr. funktion** | Fiktive, men realistiske eksempler med forventet resultat – fx 200 bestillingsmails med kendt facit. Køres ved enhver ændring af instruktion eller model |
| **Tilbagemelding fra brugen** | Hvert forslag registreres som accepteret, ændret eller afvist. Andelen er funktionens vigtigste kvalitetsmål |
| **Kildekrav** | Tal og fakta må kun stamme fra værktøjskald; svar viser, hvor oplysningen kommer fra |
| **Skævhedskontrol** | Periodisk analyse af, hvordan tilbud og timer fordeler sig |
| **Afbryder** | Hver AI-funktion kan slås fra enkeltvis uden at påvirke kernefunktionerne. Systemet skal kunne drives fuldt ud uden AI |
| **Hændelsesproces** | Fejlagtige eller upassende AI-svar indberettes med ét klik og gennemgås |

## 9. Styring

- **AI-register:** Én oversigt over alle AI-funktioner med formål, niveau, data, model, ejer og risikovurdering.
- **Konsekvensanalyse** før første funktion med persondata tages i brug.
- **Information til medarbejdere og kunder** om, hvor AI bruges, og hvordan man får en menneskelig vurdering.
- **Oplæring** af alle, der bruger AI-funktionerne.
- **Fast ejer** af AI-området med mandat til at stoppe en funktion.

## 10. Økonomi – størrelsesorden

Et groft skøn ud fra **antagne** mængder (ca. 150 vagter og 60 indkomne henvendelser pr. dag, 300 udkast, 100 assistentsamtaler) og listepriserne for november 2026:

| Funktion | Skønnet forbrug pr. dag |
|---|---|
| Bestillingsindtag (lille model) | Under 1 kr. |
| Forklaring af forslag | 30–40 kr. |
| Kommunikationsudkast | 25–35 kr. |
| Assistentsamtaler | 60–90 kr. |
| Rapporter og kontroller | 10–30 kr. |

Det svarer til en **størrelsesorden på 3.000–10.000 kr. pr. måned**, før optimering og eventuelt EU-tillæg. Skønnet er usikkert og skal erstattes af målinger, så snart de første funktioner kører. Forbruget overvåges pr. funktion med budgetgrænser.

**Konklusion:** AI-omkostningen er lille i forhold til værdien af sparet disponenttid. Den reelle omkostning ved AI ligger i kvalitetssikring, evalueringer og styring – ikke i forbruget.

## 11. Rækkefølge

1. **Gateway, log og evalueringsramme** – før den første funktion.
2. **Lavrisiko, høj værdi:** bestillingsindtag, forklaringer, udkast.
3. **Agenter på N2:** erstatning, »fire timer til start«, compliance.
4. **Kontrol og rapportering:** økonomi, ledelsesnotat, driftsobservationer.
5. **Prognoser og assistenter** til vikarer og kunder.
6. **Højrisikoområder sidst** – rekrutteringsstøtte og telefoni – efter særskilt juridisk vurdering.

## 12. Kilder

Indhentet november 2026 og skal genbekræftes før aftaleindgåelse.

- Anthropic: [dataplacering](https://platform.claude.com/docs/en/manage-claude/data-residency) · [opbevaring af API-data](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) · [databehandleraftale](https://www.anthropic.com/legal/data-processing-addendum) · [regional compliance](https://claude.com/regional-compliance)
- Amazon Bedrock: [geografisk afgrænset behandling](https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html)
- Google Vertex AI: [Claude hos Google Cloud](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed)
- Markedseksempler på agenter med mandat: se [02 · Markedsresearch](02-markedsresearch.md)
- Lovgrundlag: se [10 · Sikkerhed, GDPR og lovgivning](10-sikkerhed-gdpr-lovgivning.md)
