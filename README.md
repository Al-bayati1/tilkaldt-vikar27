# Tilkaldt Vikar27

Tilkaldts egen AI-baserede platform til vikaradministration, booking, vagtplanlægning og drift.

> **Status: afklaringsfase.** Repositoriet indeholder indtil videre kun produktretning, arkitektur og statiske konceptskitser. Der er ikke bygget nogen database eller applikation, og det eksisterende CRM er ikke ændret.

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

## Konceptskitser

Fire skitser med opdigtede data viser den samme akutte nattevagt set fra fire sider. De følger CRM'ets stil og er tegninger af designkonceptet – ikke skærmbilleder af et kørende system. Kildefilerne ligger i [`design/mockups/`](design/mockups/).

| Disponentens arbejdsflade | Live-driftscenter |
|---|---|
| [![Bemanding](docs/skaermbilleder/01-bemanding.png)](docs/skaermbilleder/01-bemanding.png) | [![Live-driftscenter](docs/skaermbilleder/02-live-driftscenter.png)](docs/skaermbilleder/02-live-driftscenter.png) |

| Vikarens app | Partnerens app |
|---|---|
| [![Vikarapp](docs/skaermbilleder/03-vikarapp.png)](docs/skaermbilleder/03-vikarapp.png) | [![Kundeapp](docs/skaermbilleder/04-kundeapp.png)](docs/skaermbilleder/04-kundeapp.png) |

## Spilleregler for dette repository

1. **Kun fiktive data.** Ingen rigtige navne, CPR-numre, kunder, satser fra kontrakter eller eksporter fra CAS må lægges her.
2. **Ingen hemmeligheder.** API-nøgler og adgangskoder hører hjemme i en nøgleboks – aldrig i kode eller dokumentation.
3. **Beslutninger dokumenteres** i [beslutningsloggen](docs/14-beslutninger-og-aabne-spoergsmaal.md), når de træffes.
4. **Kode på engelsk, brugerflade på dansk** – med [ordlisten](docs/ordliste.md) som bindeled.
