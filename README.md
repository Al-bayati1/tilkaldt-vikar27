# Tilkaldt Vikar27

Tilkaldts egen AI-baserede platform til vikaradministration, booking, vagtplanlægning og drift.

> **Status: afklaringsfase.** Repositoriet indeholder produktretning, arkitektur og en klikbar prototype med opdigtede data. Der er ikke bygget nogen database, ingen server og ingen integrationer, og det eksisterende CRM er ikke ændret.

## Start her

**[Ledelsesresumé](docs/00-ledelsesresume.md)** – anbefalingen, de vigtigste fund og hvad der skal besluttes.

## Dokumentation

| # | Dokument | Indhold |
|---|---|---|
| 00 | [Ledelsesresumé](docs/00-ledelsesresume.md) | Anbefaling, fund, forbehold, næste skridt |
| 01 | [Produktvision](docs/01-produktvision.md) | Vision, målgrupper, principper, målepunkter, afgrænsning |
| 02 | [Markedsresearch](docs/02-markedsresearch.md) | CAS, danske og internationale systemer, de stærkeste idéer |
| 03 | [Teknisk arkitektur](docs/03-teknisk-arkitektur.md) | Arkitekturstil, teknologivalg, regelmotor, integrationer, drift |
| 04 | [Sammenhæng med CRM](docs/04-sammenhaeng-med-crm.md) | Fælles login, data, rettigheder, design og AI |
| 05 | [Moduler og processer](docs/05-moduler-og-processer.md) | Modulkort, tilbudsstrategier, regler, kerneprocesser |
| 06 | [Datamodel](docs/06-datamodel.md) | Principper, domæner, entiteter, dataklassifikation |
| 07 | [AI-strategi](docs/07-ai-strategi.md) | Anvendelser, matching, agenter, gateway, databeskyttelse |
| 08 | [UX og designkoncept](docs/08-ux-og-designkoncept.md) | Navigation, arbejdsflader, live-driftscenter |
| 09 | [Mobilapps](docs/09-mobilapps.md) | Teknologi, én eller tre apps, funktioner, notifikationer |
| 10 | [Sikkerhed, GDPR og lovgivning](docs/10-sikkerhed-gdpr-lovgivning.md) | Lovkrav oversat til systemkrav; sikkerhedsarkitektur |
| 11 | [Udviklingsplan](docs/11-udviklingsplan.md) | Faser, porte, antagelser, de første 30 dage |
| 12 | [Informationsbehov fra CAS](docs/12-cas-informationsbehov.md) | Bestillingsliste: skærmbilleder, udtræk, processer |
| 13 | [Migrering fra CAS](docs/13-migrering-fra-cas.md) | Gradvis afløsning, skyggeberegning, skift og lukning |
| 14 | [Beslutninger og åbne spørgsmål](docs/14-beslutninger-og-aabne-spoergsmaal.md) | Beslutningslog og spørgsmål |
| – | [Ordliste](docs/ordliste.md) | Fælles sprog: dansk begreb ↔ kodenavn |

Diagrammerne er skrevet i Mermaid og vises direkte på GitHub.

## Klikbar prototype

Prototypen viser den samme akutte nattevagt fra fire sider: disponentens arbejdsflade, vikarens app, partnerens app og live-driftscenteret. De fire sider deler tilstand, så et tryk på »Tag vagten« i vikarens app straks kan ses hos disponenten, partneren og på driftscenteret. Alt ligger i browseren; der er ingen server, og alle navne, steder, satser og beløb er opdigtede.

Vikarens app har de samme funktioner som den nuværende vikarapp: oversigt, mine vagter, min interesse, ledige vagter, akutliste, tilgængelighed, mine timer, beskeder, notifikationer, kontakt, indstillinger og log ud. Funktionerne hænger sammen med de andre sider – interesse, akutliste, tilgængelighed, sygemelding, timer og beskeder kan ses og bruges hos disponenten og partneren.

| Disponentens arbejdsflade | Live-driftscenter |
|---|---|
| [![Bemanding](docs/skaermbilleder/01-bemanding.png)](docs/skaermbilleder/01-bemanding.png) | [![Live-driftscenter](docs/skaermbilleder/02-live-driftscenter.png)](docs/skaermbilleder/02-live-driftscenter.png) |

| Vikarens app | Partnerens app |
|---|---|
| [![Vikarens app](docs/skaermbilleder/03-vikarapp.png)](docs/skaermbilleder/03-vikarapp.png) | [![Partnerens app](docs/skaermbilleder/04-partnerapp.png)](docs/skaermbilleder/04-partnerapp.png) |

### Kør den lokalt

```bash
npm install
```

```bash
npm run dev
```

Åbn derefter `http://localhost:8080`. Den mørke bjælke nederst til højre skifter mellem de fire sider og starter forløbet forfra. Åbn gerne siderne i hver sit vindue – de følger hinanden.

| Kommando | Gør |
|---|---|
| `npm run dev` | Starter prototypen på port 8080 |
| `npm run build` | Bygger til `dist/` |
| `npm run typecheck` | Kontrollerer typerne |
| `npm test` | Kører testene af beregningskernen og af reglerne bag sammenhængene |

### Opbygning

Projektet følger opbygningen i et Lovable-projekt: Vite, React, TypeScript, Tailwind og shadcn-konventioner (`@/`-alias, `src/components/ui`, designvariabler i `src/index.css`).

| Sti | Indhold |
|---|---|
| `src/pages/` | De fire sider: `Bemanding`, `VikarApp`, `PartnerApp`, `Driftscenter` |
| `src/components/` | Fælles dele: menu, kort, knapper, telefonramme, døgnbånd |
| `src/pages/vikar/` | Skærmene i vikarens app |
| `src/prototype/` | Opdigtede data, den fælles tilstand og reglerne bag sammenhængene (`logic.ts`) med test |
| `src/lib/pay.ts` | En lille udgave af beregningskernen med test: samme input giver altid samme løn, og hver linje kan forklares |
| `tailwind.config.ts`, `src/index.css` | Farver og skrifter, aflæst fra CRM'ets side »I dag« |

### Fra GitHub til Lovable

Ifølge [Lovables dokumentation](https://docs.lovable.dev/integrations/github) kan et eksisterende GitHub-repository ikke importeres; når et Lovable-projekt kobles til GitHub, opretter Lovable sit eget repository og synkroniserer som udgangspunkt standardgrenen. [Lovables FAQ](https://lovable.dev/faq/github/import-github-repo) beskriver det lidt anderledes, så det bør afprøves. Den sikre vej er:

1. Opret et nyt Lovable-projekt for Vikar27, og kobl det til GitHub.
2. Flyt indholdet af dette repository over i det repository, Lovable opretter.
3. Lovable henter derefter ændringerne fra standardgrenen.

## Spilleregler for dette repository

1. **Kun fiktive data.** Ingen rigtige navne, CPR-numre, kunder, satser fra kontrakter eller eksporter fra CAS må lægges her.
2. **Ingen hemmeligheder.** API-nøgler og adgangskoder hører hjemme i en nøgleboks – aldrig i kode eller dokumentation.
3. **Beslutninger dokumenteres** i [beslutningsloggen](docs/14-beslutninger-og-aabne-spoergsmaal.md), når de træffes.
4. **Kode på engelsk, brugerflade på dansk** – med [ordlisten](docs/ordliste.md) som bindeled.
