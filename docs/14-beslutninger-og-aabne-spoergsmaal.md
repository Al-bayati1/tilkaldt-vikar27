# 14 · Beslutninger og åbne spørgsmål

> Levende dokument. Beslutninger får status **Foreslået → Besluttet → Erstattet**. Intet her er endeligt, før Tilkaldt har godkendt det.

## 1. Beslutninger, jeg har brug for fra dig nu

| # | Beslutning | Min anbefaling | Hvorfor det haster |
|---|---|---|---|
| 1 | **Læseadgang til CRM-repositoriet** | Giv adgang (kun læsning) | Låser integrationsmodel, login, designsystem og platformvalg |
| 2 | **Bekræft CAS-produktet** og lever A1–A10 fra [12](12-cas-informationsbehov.md) | – | Låser datamodel og beregningsmotor |
| 3 | **Udpeg produktansvarlig og fagansvarlige** (booking, løn, HR) | Navngivne personer med afsat tid | Uden dem bliver regler og arbejdsgange gættet |
| 4 | **Teknisk ejer** – et menneske med ansvar for kodegennemgang, drift og sikkerhed | Besæt rollen (deltid) før fase 1 | Systemet beregner løn og håndterer CPR |
| 5 | **Godkend retningen:** vision, de ti principper og de syv brud | Godkend eller justér | Alt andet bygger på dem |
| 6 | **Én app med tre roller** frem for tre apps | Én app først; kan deles senere | Påvirker fase 2 |
| 7 | **AI og behandlingssted:** to spor bag en fælles gateway | Godkend princippet; fordelingen afgøres i konsekvensanalysen | Påvirker leverandøraftaler |
| 8 | **Budget til jurist, revisor og ekstern sikkerhedstest** | Afsæt det | Flere lovpunkter er uafklarede (se [10, afsnit 13](10-sikkerhed-gdpr-lovgivning.md)) |
| 9 | **Sammenlign med markedet, før der bygges** | Tag en demo af Temponizer som målestok | Billig kontrol af, at eget system er den rigtige vej |

## 2. Foreslåede arkitektur- og produktbeslutninger

| Id | Beslutning | Alternativer overvejet | Begrundelse | Status |
|---|---|---|---|---|
| B-01 | **Byg eget system** – men behold Intect, Dinero, WorkWiser og Microsoft 365 | Skift til et andet standardsystem; bliv i CAS | Nichen (indsatser, kontinuitet), CRM-sammenhæng og AI-ambitionen dækkes ikke af markedet. Bekræftes ved port P0 | Foreslået |
| B-02 | **Modulær monolit** | Mikrotjenester; klienter direkte mod database | Enkel drift, transaktioner på tværs, håndhævede modulgrænser | Foreslået |
| B-03 | **TypeScript og PostgreSQL** som fælles grundlag | Flere sprog; anden database | Ét sprog fra regelmotor til mobil; gennemprøvet database | Foreslået |
| B-04 | **Supabase i EU-region** som dataplatform + egen API-tjeneste | Azure-tjenester; alt selvbygget | Login, filer, realtid og backup uden egen drift; kan forlades | Foreslået – afventer CRM |
| B-05 | **Fælles database med CRM** (model A), versionerede visninger som kontrakt | Adskilte systemer med synkronisering | Fjerner dobbeltregistrering i stedet for at håndtere den | Foreslået – afventer CRM |
| B-06 | **Én identitetsudbyder**; Entra for ansatte, MitID ved oprettelse for vikarer, engangskode for kunder | Separate login pr. system | Ét login, central lukning af adgang | Foreslået – afventer CRM |
| B-07 | **Al skrivning som kommandoer i API-tjenesten**; læsning rettighedsstyret direkte | Skrivning direkte fra klienter | Ét sted for regler, rettigheder og revisionsspor | Foreslået |
| B-08 | **Regel- og beregningskerne som ren, selvstændig pakke** med regler som versionerede data | Regler i databasefunktioner; regler spredt i kode | Testbarhed, forklarlighed, simulering | Foreslået |
| B-09 | **Tid i segmenter**; én vagt = én person | Vagter med antal pladser; tid som start/slut | Forudsætning for sovende vagter, døgnvagter og entydig afregning | Foreslået |
| B-10 | **Tre statusdimensioner** pr. vagt (bemanding, udførelse, afregning) | Én samlet status | Virkeligheden er ikke lineær | Foreslået |
| B-11 | **Uforanderlige økonomilinjer**; rettelser som korrektioner | Redigerbare linjer | Revisionsspor og konsistens med Intect/Dinero | Foreslået |
| B-12 | **AI i tre lag:** regler afgør, pointmodel rangerer, sprogmodel forklarer | Sprogmodel rangerer direkte | Forklarlighed og lavere regulatorisk risiko | Foreslået – juridisk bekræftelse udestår |
| B-13 | **AI-gateway** som eneste vej til modellen; fire selvstændighedsniveauer | Modelkald fra de enkelte funktioner | Ét sted for dataminimering, log, evaluering og omkostning | Foreslået |
| B-14 | **Værktøjsbrug i egen API-tjeneste** frem for leverandørdrevne agenter | Anthropic Managed Agents | Værktøjer udføres inden for egen sikkerhedsgrænse; EU-behandling mulig | Foreslået |
| B-15 | **Afslag og sygdom indgår aldrig i rangering** | Pålidelighedsscore | Lovkrav og tillid | Foreslået |
| B-16 | **Ingen borgeroplysninger** i systemet | Borgerprofiler i indsatser | Dataminimering; kundens ansvar | Foreslået – juridisk bekræftelse udestår |
| B-17 | **Attester som kontrolregistrering**, ikke dokument | Opbevaring af attester | Datatilsynets praksis | Foreslået |
| B-18 | **React Native + Expo; én app med tre roller** | Flutter; tre apps; webapp | Delt kode med web; én udgivelse | Foreslået |
| B-19 | **Tidsfølsom push med sms-reserve** til akutte tilbud | Kun push; kun sms | Leveringssikkerhed | Foreslået |
| B-20 | **Ingen løbende positionssporing**; kontrol i øjeblikket eller QR | GPS-sporing | Proportionalitet | Foreslået |
| B-21 | **Gradvis migrering** med spejling, skyggeberegning og pilot | Skifte på én dato | Ingen løn på uafprøvede regler | Foreslået |
| B-22 | **Rekruttering sidst** i planen | Rekruttering tidligt | Ikke nødvendig for at afløse CAS; juridisk tungest | Foreslået |
| B-23 | **Lejer-id fra første dag**; flerkundedrift bygges ikke nu | Bygge produkt med det samme; ignorere det | Billigt nu, dyrt senere | Foreslået |
| B-24 | **Kode på engelsk, brugerflade på dansk**, fælles ordliste | Dansk i kode | Læsbarhed, værktøjer, senere produkt | Foreslået |
| B-25 | **Kun fiktive data** i udvikling og demo; anonymiserede i test | Kopi af produktion | Databeskyttelse | Besluttet (dit krav) |
| B-26 | **CRM'ets visuelle stil gælder for Vikar27**: samme skrifter, farver, kort, menu og knapper | Eget udtryk for Vikar27 | Ét system, ét udtryk | Besluttet (dit krav) – de aflæste værdier erstattes af CRM'ets designvariabler |
| B-27 | **Fælles topmenu, rollebaseret**: Bemanding og Vikarer ved siden af Partnere, Indbakke og Indsigt | Programskifter mellem to systemer | CRM-menuen har ikke plads til alle punkter for alle roller | Foreslået |
| B-28 | **Roberta er assistenten i begge systemer** | Egen assistent i Vikar27 | Én assistent, ét sted at spørge | Foreslået |
| B-29 | **Klikbar prototype i Lovables format** (Vite, React, TypeScript, Tailwind, shadcn-konventioner) med opdigtede data og uden server | Statiske skitser; prototype i et designværktøj | Kan afprøves med brugere nu og bruges videre i et Lovable-projekt | Besluttet (dit valg) |
| B-30 | **Vikarappen har mindst de samme funktioner som den nuværende app** – og funktionerne hænger sammen med disponentens og partnerens sider | Ny app med færre funktioner i første version | Vikarerne må ikke miste noget ved skiftet | Besluttet (dit krav) |
| B-31 | **Sygemelding kan ske i appen**; ved under to timer til vagtstart ringer vikaren også | Kun telefonisk sygemelding som i dag | Vagten frigives straks, og erstatningen starter med det samme | Foreslået – bør bekræftes |

## 3. Åbne spørgsmål

### Forretning og drift
1. Hvor mange aktive vikarer, kunder, afdelinger og vagter pr. måned taler vi om?
2. Hvor stor en andel af vagterne er akutte, og hvordan bemandes akutvagten uden for kontortid?
3. Hvor mange 1:1-/2:1-indsatser og faste teams kører samtidigt, og hvor længe varer de typisk?
4. Hvilke kunder har rammeaftaler med krav til svartid, rapportering eller bod?
5. Bruger kunderne i dag CAS' kundelogin – eller ringer og mailer de?
6. Er der planer om flere kontorer, nye faggrupper eller nye kundetyper?
7. Hvad er det vigtigste enkeltproblem, Vikar27 skal løse i år 1?

### Løn og overenskomst
8. Hvilke overenskomster og lokalaftaler er Tilkaldt omfattet af?
9. Hvordan håndteres ligebehandling efter vikarloven i dag – kendes kundernes vilkår pr. arbejdssted?
10. Hvordan lønnes og faktureres sovende nattevagter, døgnvagter og rådighed?
11. Hvilke referencetimer, varsler og aflysningsregler står i de nuværende ansættelseskontrakter?
12. Hvem beregner i dag tillæg – CAS, Intect eller manuelt?

### Kunder og kontrakter
13. Stiller kundekontrakter krav om behandling inden for EU, sikkerhedsniveau eller underleverandører?
14. Hvor struktureret er prislister og aftaler i CRM i dag?
15. Hvad kræver kunderne dokumenteret om vikarerne (attester, kurser, autorisation)?
16. Hvor meget skal Tilkaldt vide om borgerens behov for at bemande en indsats rigtigt?

### Sprog og udtryk
25. CRM'et kalder kunderne **partnere / samarbejdspartnere**. Skal Vikar27 bruge samme ord over for disponenter – og hvad skal appen til dem hedde?
26. Findes logoet og designvariablerne som filer, jeg kan bruge i stedet for at aflæse dem fra et skærmbillede?

### Teknik og leverandører
17. CRM'ets teknologi, loginløsning og datamodel (se [04, afsnit 11](04-sammenhaeng-med-crm.md)).
18. Kan CAS levere automatiske, hyppige udtræk – og hvad er opsigelsesvarslet?
19. Intect: endepunkter for lønlinjer og krav til systembrugerens login.
20. Dinero: abonnementstype, og om e-faktura kan sendes via API.
21. WorkWiser: findes der API, enkeltlogin eller eksport?
22. Telavox: adgang til opkaldshændelser på tværs af brugere.
23. Hvem administrerer Microsoft Entra, og er betinget adgang og tofaktor slået til for alle?

### Jura
24. Punkterne i [10, afsnit 13](10-sikkerhed-gdpr-lovgivning.md).

## 4. Hvor jeg er uenig med – eller vil udfordre – oplægget

| Emne | Oplægget | Min vurdering |
|---|---|---|
| **Tre mobilapps** | Vikarapp, kundeapp, administrationsapp | Tre *oplevelser*, men én app at vedligeholde. Kunden får webportal først |
| **AI »i så stor en del af virksomheden som muligt«** | Maksimal AI-anvendelse | AI dér, hvor den kan forberede en beslutning – ikke hvor regler kan afgøre sagen. Det meste af værdien i matching kommer fra gode data og en gennemsigtig pointmodel |
| **»Vores egen Anthropic API«** | Én API til alt | Leverandørneutral gateway; behandlingssted afgøres af dataklasse og kundekrav |
| **Rekruttering som modul nr. 2** | Tidligt | Sent – medmindre det er en akut flaskehals |
| **Selvstændigt softwareprodukt** | Potentielt mål | En option, der holdes åben billigt. Beslutningen træffes først, når Tilkaldt selv har kørt uden CAS |
| **»Erstatte CAS på længere sigt«** | Åben tidshorisont | Sæt en dato. Et åbent parallelløb mellem to systemer er dyrere end begge yderpunkter |
| **Egen udvikling uden menneskelig teknisk ejer** | Implicit | Den største enkeltrisiko i projektet. Rollen bør besættes |
