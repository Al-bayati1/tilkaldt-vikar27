# 06 · Datamodel

> **Status:** Konceptuel og logisk model til beslutning – **ikke** et færdigt databaseskema. Der oprettes ingen produktionsdatabase i denne fase.
> Navne følger [ordlisten](ordliste.md). Alle eksempler er fiktive.

## 1. Modelleringsprincipper

| # | Princip | Begrundelse |
|---|---|---|
| 1 | **Ét domæne ejer hver oplysning.** Andre domæner refererer med id – de kopierer ikke. | Forhindrer dobbeltregistrering og modstridende data. |
| 2 | **Person ≠ rolle.** Ét menneske er én `person`, som kan være kandidat, medarbejder, kontaktperson og bruger på samme tid. | En kandidat bliver medarbejder uden ny registrering; en tidligere vikar kan blive kundekontakt. |
| 3 | **Alt, der har en sats eller et vilkår, har en gyldighedsperiode** (`valid_from`, `valid_to`). | Løn og priser skal kunne genberegnes korrekt for enhver historisk dato. |
| 4 | **Beregnede økonomilinjer er uforanderlige.** Rettelser sker med modposteringer. | Revisionssikkerhed og sporbarhed over for Intect og Dinero. |
| 5 | **En vagt er én person i ét tidsrum.** Flere medarbejdere samtidig = flere vagter med fælles bestillingslinje. | Gør bemanding, tid og afregning entydig. |
| 6 | **Tid modelleres som segmenter.** En døgnvagt er en række segmenter (aktiv, sovende, pause). | Forudsætning for korrekt beregning af sovende nattevagter og døgnvagter. |
| 7 | **Følsomme oplysninger er fysisk adskilt** fra almindelige stamdata og har egen adgangskontrol og læselog. | Dataminimering og »need to know«. |
| 8 | **Lejer-id (`tenant_id`) på alle rækker.** | Forbereder flerkundedrift og giver et ekstra sikkerhedsnet allerede nu. |
| 9 | **Statushistorik gemmes som hændelser**, ikke kun som nuværende værdi. | Giver tidslinje, målepunkter og revisionsspor. |
| 10 | **Eksterne id'er holdes i én koblingstabel.** | Entydig sammenhæng til CRM, Intect, Dinero, WorkWiser og CAS (under migrering). |

**Tekniske konventioner:** UUID v7 som nøgler · tidspunkter som `timestamptz` (UTC) med eksplicit tidszone `Europe/Copenhagen` i forretningslogikken · beløb som heltal i øre plus valuta · varighed i hele minutter · engelske tabel- og kolonnenavne i `snake_case`.

## 2. Domæneoverblik

```mermaid
flowchart LR
  subgraph core["core – fælles kerne (ejes af CRM-domænet)"]
    person; user_account; customer; department; contact; agreement; price_list
  end
  subgraph workforce["workforce"]
    worker; pay_agreement; worker_competence; document; availability; absence
  end
  subgraph recruiting["recruiting"]
    candidate; application; onboarding_task
  end
  subgraph ops["ops – bemanding"]
    workplace_profile; engagement; order; shift; offer; assignment
  end
  subgraph time["time"]
    time_entry; approval; deviation
  end
  subgraph finance["finance"]
    rule_set; period; pay_line; invoice_line; export_batch
  end
  subgraph quality["quality"]
    course_completion; feedback; followup_case
  end
  subgraph platform["platform / ai / comms"]
    audit_log; domain_event; ai_suggestion; notification
  end

  core --> ops
  core --> workforce
  recruiting --> workforce
  workforce --> ops
  ops --> time --> finance
  workforce --> quality
  ops --> quality
```

## 3. Fælles kerne (`core`)

Ejes af CRM-domænet. **Vikar27 læser disse tabeller, men skriver ikke i dem.** Den endelige form afhænger af gennemgangen af CRM-repositoriet (se [04](04-sammenhaeng-med-crm.md)).

```mermaid
erDiagram
  TENANT ||--o{ PERSON : "har"
  PERSON ||--o| USER_ACCOUNT : "logger ind som"
  USER_ACCOUNT ||--o{ ROLE_GRANT : "tildeles"
  TENANT ||--o{ CUSTOMER : "har"
  CUSTOMER ||--o{ DEPARTMENT : "har"
  CUSTOMER ||--o{ AGREEMENT : "indgår"
  DEPARTMENT ||--o{ CONTACT : "har"
  PERSON ||--o{ CONTACT : "er"
  AGREEMENT ||--o{ PRICE_LIST : "indeholder"
  PRICE_LIST ||--o{ PRICE_RULE : "består af"
  DEPARTMENT }o--o| AGREEMENT : "følger (evt. egen)"

  PERSON {
    uuid id PK
    text first_name
    text last_name
    text email
    text phone
  }
  CUSTOMER {
    uuid id PK
    text name
    text cvr
    text type "kommune | privat | region"
  }
  DEPARTMENT {
    uuid id PK
    uuid customer_id FK
    text name
    text address
    text ean_gln "til e-faktura"
    text invoice_reference
  }
  AGREEMENT {
    uuid id PK
    date valid_from
    date valid_to
    jsonb cancellation_terms
    jsonb approval_terms
    jsonb invoicing_terms
  }
  PRICE_RULE {
    uuid id PK
    uuid profession_id FK
    text time_band
    text day_type
    int price_ore_per_hour
  }
  ROLE_GRANT {
    uuid id PK
    text role
    uuid scope_customer_id "valgfri afgrænsning"
    uuid scope_department_id "valgfri afgrænsning"
  }
```

- `ROLE_GRANT` bærer både rolle og **afgrænsning**: en kundekontakt er fx `kunde_godkender` for netop én afdeling.
- `ean_gln`, rekvisitions- og referencefelter er førsteklasses felter, fordi offentlige kunder kræver e-faktura.

## 4. Medarbejdere (`workforce`)

```mermaid
erDiagram
  PERSON ||--o| WORKER : "er ansat som"
  WORKER ||--o{ EMPLOYMENT_CONTRACT : "har"
  WORKER ||--o{ PAY_AGREEMENT : "har"
  WORKER }o--|| PROFESSION : "primær faggruppe"
  WORKER ||--o{ WORKER_COMPETENCE : "besidder"
  COMPETENCE ||--o{ WORKER_COMPETENCE : ""
  WORKER ||--o{ DOCUMENT : "har"
  DOCUMENT_TYPE ||--o{ DOCUMENT : ""
  WORKER ||--o{ AVAILABILITY_PATTERN : "oplyser"
  WORKER ||--o{ AVAILABILITY_EXCEPTION : "oplyser"
  WORKER ||--o{ SHIFT_PREFERENCE : "ønsker"
  WORKER ||--o{ ABSENCE : "har"
  WORKER ||--o{ WORKPLACE_RELATION : "har"
  PERSON ||--o| PERSON_SENSITIVE : "adskilt"

  WORKER {
    uuid id PK
    uuid person_id FK
    text employee_no
    text status "onboarding | aktiv | pause | fratrådt"
    date hired_on
    date terminated_on
  }
  PERSON_SENSITIVE {
    uuid person_id PK
    bytea cpr_encrypted
    bytea bank_account_encrypted
    text next_of_kin
  }
  PAY_AGREEMENT {
    uuid id PK
    uuid rule_set_id FK
    text pay_grade
    int base_rate_ore
    numeric pension_pct
    date valid_from
    date valid_to
  }
  WORKER_COMPETENCE {
    uuid id PK
    text level
    date valid_to
    uuid verified_by
    text source "dokument | workwiser | intern"
  }
  DOCUMENT {
    uuid id PK
    text storage_ref "krypteret fil"
    date issued_on
    date expires_on
    text verification "afventer | verificeret | afvist"
    text classification "normal | fortrolig | følsom"
  }
  WORKPLACE_RELATION {
    uuid id PK
    uuid department_id FK
    text relation "favorit | fravalgt_af_kunde | fravalgt_af_vikar"
    text reason
    date intro_completed_on
  }
```

**Særligt om attester:** For straffe- og børneattester gemmes som udgangspunkt en **kontrolregistrering** (type, hvem der har set den, dato, resultat »ingen bemærkninger«) frem for selve dokumentet. Det endelige valg træffes ud fra lovgennemgangen i [10](10-sikkerhed-gdpr-lovgivning.md).

**Særligt om ansættelseskontrakten:** `EMPLOYMENT_CONTRACT` bærer de lovpligtige vilkår for uforudsigelige arbejdsmønstre som strukturerede felter – **referencetimer og -dage**, mindste varsel, aflysningsfrist og garanterede timer – så tilbudslogikken kan tage højde for dem. Hver udsendelse får desuden en **udsendelsesbekræftelse** med brugervirksomhedens identitet.

**Kendskab** er en afledt oplysning, der beregnes ud fra afviklede vagter og introduktioner:

| Felt | Indhold |
|---|---|
| `worker_id`, `department_id`, `engagement_id` | Hvem kender hvad |
| `shift_count`, `hours_total` | Omfang |
| `last_shift_on` | Aktualitet |
| `intro_completed` | Formel introduktion |

## 5. Rekruttering (`recruiting`)

```mermaid
erDiagram
  PERSON ||--o{ CANDIDATE : "søger som"
  CANDIDATE ||--o{ APPLICATION : "indsender"
  APPLICATION ||--o{ STAGE_EVENT : "gennemløber"
  APPLICATION ||--o{ INTERVIEW : "har"
  APPLICATION ||--o{ REFERENCE_CHECK : "har"
  CANDIDATE ||--o{ ONBOARDING_TASK : "skal gennemføre"
  CANDIDATE ||--o| WORKER : "bliver til"

  APPLICATION {
    uuid id PK
    text source
    text stage "ny | screening | samtale | reference | tilbud | ansat | afslag"
    text decision_reason
    uuid decided_by "altid et menneske"
    date retention_until
  }
  ONBOARDING_TASK {
    uuid id PK
    text type "mitid | kontrakt | attest | kursus | stamdata"
    text status
    bool mandatory
  }
```

`retention_until` sættes automatisk ved afslag, så sletning sker uden manuel handling.

## 6. Bemanding (`ops`)

```mermaid
erDiagram
  DEPARTMENT ||--o| WORKPLACE_PROFILE : "udvides med"
  WORKPLACE_PROFILE ||--o{ WORKPLACE_REQUIREMENT : "stiller"
  COMPETENCE ||--o{ WORKPLACE_REQUIREMENT : ""
  DEPARTMENT ||--o{ ENGAGEMENT : "har"
  ENGAGEMENT ||--o{ ENGAGEMENT_POSITION : "har pladser"
  ENGAGEMENT ||--o{ ENGAGEMENT_MEMBER : "har team"
  WORKER ||--o{ ENGAGEMENT_MEMBER : ""
  DEPARTMENT ||--o{ ORDER : "bestiller"
  ORDER ||--o{ ORDER_LINE : "indeholder"
  ORDER_LINE ||--o{ SHIFT : "bliver til"
  ENGAGEMENT ||--o{ SHIFT : "genererer"
  SHIFT ||--|{ SHIFT_SEGMENT : "består af"
  SHIFT ||--o{ OFFER_ROUND : "udbydes i"
  OFFER_ROUND ||--o{ OFFER : "sender"
  WORKER ||--o{ OFFER : "modtager"
  SHIFT ||--o{ ASSIGNMENT : "har"
  WORKER ||--o{ ASSIGNMENT : ""
  SHIFT ||--o{ SHIFT_EVENT : "historik"

  WORKPLACE_PROFILE {
    uuid department_id PK
    text practical_info
    text default_offer_strategy
    bool intro_required
    bool check_in_enabled
  }
  ENGAGEMENT {
    uuid id PK
    text type "vikariat | 1:1 | 2:1 | team | solo"
    date starts_on
    date ends_on
    jsonb coverage_pattern
    text need_summary "følsom – minimeres"
    text customer_reference "aldrig borgerens navn eller CPR"
    int budget_ore
  }
  ENGAGEMENT_MEMBER {
    uuid id PK
    text role "kerne | afløser"
  }
  ORDER {
    uuid id PK
    text channel "app | portal | telefon | mail | sms | intern"
    uuid requested_by_contact_id FK
    timestamptz received_at
    text status
    uuid ai_suggestion_id "hvis struktureret af AI"
  }
  SHIFT {
    uuid id PK
    timestamptz starts_at
    timestamptz ends_at
    uuid profession_id FK
    uuid shift_type_id FK
    text staffing_status
    text execution_status
    text settlement_status
    bool urgent
  }
  SHIFT_SEGMENT {
    uuid id PK
    timestamptz starts_at
    timestamptz ends_at
    text kind "aktiv | sovende | rådighed | pause"
  }
  OFFER {
    uuid id PK
    text status "sendt | set | accepteret | afslået | udløbet | trukket"
    timestamptz expires_at
    timestamptz responded_at
    text decline_reason
  }
  ASSIGNMENT {
    uuid id PK
    text status "foreslået | accepteret | bekræftet | afmeldt | sygemeldt | gennemført | udeblevet"
    text assigned_via "tilbud | straksbook | manuelt"
    uuid override_id "hvis en regel er tilsidesat"
  }
```

**Vigtige valg:**

- **Borgeroplysninger minimeres.** En indsats refererer til kundens egen reference – aldrig borgerens navn eller CPR. Behovsbeskrivelsen (`need_summary`) klassificeres som følsom, vises kun for tildelte medarbejdere og relevante disponenter og sendes ikke til AI i identificerbar form.
- **`ASSIGNMENT` har sin egen status**, uafhængig af vagtens. En vagt kan over tid have flere tildelinger (fx ved sygemelding) – historikken bevares.
- **Tilsidesættelser** (`override`) er egne rækker med regel, begrundelse, bruger og tidspunkt.

## 7. Tid og godkendelse (`time`)

```mermaid
erDiagram
  SHIFT ||--o| TIME_ENTRY : "afregnes via"
  ASSIGNMENT ||--o| TIME_ENTRY : ""
  TIME_ENTRY ||--|{ TIME_SEGMENT : "består af"
  TIME_ENTRY ||--o{ CHECK_EVENT : "understøttes af"
  TIME_ENTRY ||--o{ APPROVAL : "kræver"
  TIME_ENTRY ||--o{ DEVIATION : "kan have"

  TIME_ENTRY {
    uuid id PK
    text source "plan | vikar | check-in | admin"
    text status "kladde | indsendt | godkendt | afvist | låst"
    int version
  }
  CHECK_EVENT {
    uuid id PK
    text kind "ind | ud"
    text method "manuel | qr | position"
    timestamptz occurred_at
  }
  APPROVAL {
    uuid id PK
    text party "kunde | intern"
    text outcome "godkendt | afvist | auto"
    uuid approved_by
    timestamptz decided_at
  }
  DEVIATION {
    uuid id PK
    text type "tid | regel | beløb | manglende godkendelse"
    text severity
    text resolution
  }
```

Ved positionsbaseret check-in gemmes kun **resultatet** (»inden for arbejdsstedets område: ja/nej«) – ikke løbende positionsdata.

## 8. Økonomi (`finance`)

```mermaid
erDiagram
  RULE_SET ||--|{ RULE : "indeholder"
  RULE_SET ||--o{ PAY_AGREEMENT : "bruges af"
  RULE_SET ||--o{ PRICE_LIST : "bruges af"
  PERIOD ||--o{ CALCULATION_RUN : "har"
  CALCULATION_RUN ||--o{ PAY_LINE : "danner"
  CALCULATION_RUN ||--o{ INVOICE_LINE : "danner"
  TIME_ENTRY ||--o{ PAY_LINE : "grundlag for"
  TIME_ENTRY ||--o{ INVOICE_LINE : "grundlag for"
  RULE ||--o{ PAY_LINE : "forklarer"
  RULE ||--o{ INVOICE_LINE : "forklarer"
  PERIOD ||--o{ EXPORT_BATCH : "overføres i"
  EXPORT_BATCH ||--o{ PAY_LINE : "indeholder"
  EXPORT_BATCH ||--o{ INVOICE_LINE : "indeholder"

  RULE_SET {
    uuid id PK
    text kind "løn | pris | omkostning | sammenligning"
    text name "fx overenskomstprofil"
    int version
    date valid_from
    date valid_to
    uuid approved_by
  }
  RULE {
    uuid id PK
    text code "fx AFTEN_TILLAEG"
    jsonb applies_when "dagtype, tidsrum, segmenttype, faggruppe"
    jsonb amount "sats pr. time | procent | fast"
    int priority
    text stacking "lægges til | erstatter"
  }
  PERIOD {
    uuid id PK
    text kind "løn | faktura"
    date starts_on
    date ends_on
    text status "åben | under kontrol | låst | overført"
  }
  PAY_LINE {
    uuid id PK
    text pay_type_code "lønart i Intect"
    numeric quantity
    int rate_ore
    int amount_ore
    jsonb trace "beregningsspor"
    uuid reverses_line_id "ved korrektion"
  }
  INVOICE_LINE {
    uuid id PK
    uuid department_id FK
    numeric quantity
    int unit_price_ore
    int amount_ore
    jsonb trace
    uuid reverses_line_id
  }
  EXPORT_BATCH {
    uuid id PK
    text target "intect | dinero"
    text idempotency_key
    text status "klar | sendt | bekræftet | fejlet"
    text external_ref
  }
```

Hertil kommer en **kalendertabel** pr. regelsæt (helligdage, overenskomstmæssige særlige dage) – fordi »helligdag« ikke er det samme i alle overenskomster.

**Sammenligningsvilkår (vikarloven):** En `comparator_profile` pr. afdeling og funktion, med gyldighedsperiode, beskriver de vilkår, der ville gælde ved direkte ansættelse hos kunden: overenskomst og lokalaftaler, løntrin, tillæg, pauser, pension m.m. Profilen udtrykkes som et regelsæt af typen `sammenligning`. Motoren beregner hver vagt efter både eget regelsæt og sammenligningsregelsættet, danner en **udligningslinje** ved difference og gemmer sammenligningen som dokumentation (se [10, afsnit 3](10-sikkerhed-gdpr-lovgivning.md)).

**Dækningsbidrag** er ikke en tabel, men en visning: fakturalinjer minus lønlinjer minus beregnede arbejdsgiveromkostninger (regelsæt af typen `omkostning`), opgjort pr. vagt og summeret pr. kunde, afdeling, indsats og medarbejder. Arbejdsgiveromkostningerne er et **estimat** – de faktiske tal kommer fra Intect.

## 9. Kvalitet (`quality`)

| Tabel | Indhold |
|---|---|
| `course` | Kursuskatalog med kobling til WorkWiser-kursus og den kompetence, kurset giver |
| `course_completion` | Medarbejder, kursus, dato, udløb, kilde |
| `feedback` | Retning (kunde→medarbejder, medarbejder→arbejdssted), vagt, vurdering, kommentar |
| `followup_case` | Opfølgningssag med type, ansvarlig, frist, status og afslutning |
| `intro_session` | Introduktion til arbejdssted: dato, omfang, kvittering |

## 10. Kommunikation, AI og platform

| Skema | Tabel | Indhold |
|---|---|---|
| `comms` | `conversation`, `message` | Tråde mellem Tilkaldt, medarbejdere og kunder, knyttet til vagt, indsats eller person |
| `comms` | `notification`, `delivery` | Hvad der er sendt, på hvilken kanal (push, sms, mail), og om det er leveret og set |
| `comms` | `call_log` | Opkald fra Telavox: tidspunkt, retning, varighed, koblet person/kunde |
| `comms` | `template` | Versionerede skabeloner |
| `ai` | `prompt_version` | Versionerede instruktioner pr. AI-funktion |
| `ai` | `ai_interaction` | Formål, model, promptversion, **referencer** til de anvendte data (ikke kopier), tokenforbrug, bruger |
| `ai` | `ai_suggestion` | Forslagstype, mål, begrundelse – og menneskets beslutning (accepteret, ændret, afvist) |
| `ai` | `match_run`, `match_candidate` | Hver rangering: kandidater, delscorer, udelukkelsesårsager, forklaring. Grundlag for gennemsigtighed og skævhedskontrol |
| `ai` | `forecast` | Prognoser med model, periode og efterfølgende faktisk udfald |
| `platform` | `audit_log` | Uforanderlig log over ændringer – og **læsninger** af følsomme data |
| `platform` | `domain_event` | Udbakke for hændelser til integrationer og arbejdsgange |
| `platform` | `integration_link` | Entitet ↔ eksternt system ↔ eksternt id |
| `platform` | `retention_rule`, `deletion_job` | Sletteregler pr. datatype og dokumentation for udført sletning |
| `platform` | `device` | Parrede skærmenheder til live-driftscenter |

## 11. Dataklassifikation

| Klasse | Eksempler | Håndtering |
|---|---|---|
| **A · Almindelig** | Vagttider, arbejdssted, faggruppe | Rolle- og afgrænsningsstyret adgang |
| **B · Fortrolig** | Kontaktoplysninger, løn, kundepriser, feedback | Som A + begrænset til relevante roller |
| **C · Særligt beskyttet** | CPR, bankkonto, attestkontrol, helbredsrelaterede fraværsoplysninger, behovsbeskrivelser i indsatser | Adskilt lagring, feltkryptering, læselog, sendes ikke til AI i identificerbar form |
| **D · Må ikke lagres** | Borgerens navn og CPR, journaloplysninger, indhold af straffeattest ud over kontrolregistrering | Teknisk og proceduremæssigt forhindret |

## 12. Åbne modelspørgsmål

1. **CRM's faktiske model** for kunde, afdeling, kontaktperson, aftale og prisliste – afgør, om `core` kan genbruges direkte eller skal tilpasses.
2. **Prisstruktur:** Er priser i dag pr. faggruppe × tidsrum × dagtype, eller findes der kundespecifikke undtagelser, trappepriser, akuttillæg, gebyrer og kørsel?
3. **Lønstruktur:** Hvilke overenskomster og lokalaftaler anvendes, og hvilke lønarter er oprettet i Intect?
4. **Sovende nattevagter og døgnvagter:** Hvordan honoreres og faktureres de i dag?
5. **Afdelingsniveauer:** Har nogle kunder flere niveauer end kunde → afdeling (fx område → tilbud → hus → team)?
6. **Indsatsers behovsbeskrivelse:** Hvor meget er nødvendigt at kende for at bemande rigtigt – og hvad bør blive i kundens system?
