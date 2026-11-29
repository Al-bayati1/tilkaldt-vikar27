# Ordliste – fælles sprog

Ét fælles sprog på tværs af forretning, design, kode og AI-prompter forebygger misforståelser. Kode, tabeller og API'er navngives på **engelsk**; brugergrænsefladen er på **dansk**. Denne ordliste er bindeleddet.

| Dansk begreb | Kodenavn | Definition |
|---|---|---|
| Lejer | `tenant` | Den virksomhed, der driver systemet (Tilkaldt ApS). Forbereder flerkundedrift. |
| Person | `person` | Ét menneske, uanset roller (vikar, kandidat, kontaktperson, intern bruger). |
| Bruger | `user_account` | En persons login og adgang. |
| Kunde / partner | `customer` | Juridisk enhed, der køber ydelser (kommune, privat tilbud). Ejes af den fælles kerne/CRM. I CRM'ets brugerflade hedder de *partnere* eller *samarbejdspartnere*; Vikar27's brugerflade bør bruge samme ord. |
| Afdeling / arbejdssted | `department` / `workplace` | Det sted, hvor arbejdet udføres og faktureres til. Afdelingen er CRM-begrebet; arbejdsstedsprofilen er Vikar27's udvidelse (krav, praktik, intro). |
| Kontaktperson | `contact` | Person hos kunden med en rolle (bestiller, godkender, økonomi). |
| Samarbejdsaftale | `agreement` | Aftalegrundlaget med kunden: vilkår, aflysningsregler, godkendelsesregler, faktureringsregler. |
| Prisliste | `price_list` | Kundepriser pr. faggruppe, tidsrum og dagtype – med gyldighedsperiode. |
| Indsats | `engagement` | Afgrænset, sammenhængende opgave: vikariat, 1:1, 2:1, fast team, soloprojekt. Har bemandingsplan og team. |
| Bestilling | `order` | Kundens anmodning om bemanding, uanset kanal. Kan indeholde flere vagter eller et gentagelsesmønster. |
| Vagt | `shift` | Ét tidsafgrænset arbejde på ét arbejdssted for **én** medarbejder. To vikarer samtidig = to vagter. |
| Vagtsegment | `shift_segment` | Del af en vagt med ensartet karakter: aktiv tid, sovende/rådighed, pause. En døgnvagt består af flere segmenter. |
| Vagttype | `shift_type` | Dag, aften, vågen nat, sovende nat, døgn m.fl. Bestemmer standardsegmenter. |
| Tildeling | `assignment` | Koblingen mellem en medarbejder og en vagt, med egen status. |
| Vagttilbud | `offer` | Et tilbud til en medarbejder om at tage en vagt, med svarfrist. |
| Tilbudsstrategi | `offer_strategy` | Måden, en vagt udbydes på: direkte, kaskade, åben pulje, straksbook, beredskab. |
| Medarbejder / vikar | `worker` | Person i ansættelsesforhold hos Tilkaldt, der kan tage vagter. |
| Kandidat | `candidate` | Person i et rekrutteringsforløb. |
| Faggruppe | `profession` | Pædagog, pædagogisk assistent, SSA, SSH, sygeplejerske, ufaglært m.fl. |
| Kompetence | `competence` | Dokumenterbar færdighed eller godkendelse (fx medicinhåndtering, konflikthåndtering). |
| Dokument / attest | `document` | Fil eller kontrolregistrering med type, gyldighed og verifikationsstatus. |
| Kendskab | `familiarity` | Dokumenteret erfaring mellem medarbejder og arbejdssted/indsats (introduceret, antal vagter, seneste vagt). |
| Akutliste | `standby_list` | Vikarens tilkendegivelse af, at hun kan kaldes ind med kort varsel i et tidsrum (dag, aften eller nat) på en bestemt dag. |
| Interesse | `interest` | Vikarens markering af, at hun gerne vil have en ledig vagt. Disponenten vælger blandt de interesserede. |
| Straksbook | `instant_book` | En vagt, vikaren kan tage med ét tryk, fordi stedet er kendt og reglerne er overholdt. |
| Tilgængelighed | `availability` | Medarbejderens oplyste rådighed: faste mønstre og enkeltdage. |
| Vagtønske | `shift_preference` | Medarbejderens ønsker til omfang, tidspunkter og steder. |
| Fravær | `absence` | Sygdom, ferie og andet fravær. |
| Timeregistrering | `time_entry` | Faktisk arbejdet tid for en vagt, opdelt i segmenter. |
| Godkendelse | `approval` | Kundens og/eller Tilkaldts accept af en timeregistrering. |
| Afvigelse | `deviation` | Forskel mellem planlagt og faktisk – eller brud på en regel – som kræver stillingtagen. |
| Regelsæt | `rule_set` | Versioneret samling af beregningsregler (overenskomstprofil eller prismodel) med gyldighedsperiode. |
| Lønaftale | `pay_agreement` | Medarbejderens individuelle lønvilkår: trin, regelsæt, pension, tillæg. |
| Sammenligningsvilkår | `comparator_profile` | De vilkår, der ville gælde ved direkte ansættelse hos kunden (vikarlovens ligebehandling). |
| Udligning | `equalisation_line` | Lønlinje, der dækker forskellen, når egne vilkår er ringere end sammenligningsvilkårene. |
| Referencetimer | `reference_hours` | De tidsrum, hvor en medarbejder med uforudsigeligt arbejdsmønster kan pålægges arbejde. |
| Dækningsrisiko | `fill_risk` | Beregnet sandsynlighed for, at en vagt ikke bliver besat i tide. |
| Egnethedskontrol | `eligibility_check` | Den deterministiske kontrol af, om en medarbejder må tage en vagt. |
| Tilsidesættelse | `override` | Bevidst, begrundet og logget fravigelse af en regel, hvor det er tilladt. |
| Løngrundlag | `pay_line` | Beregnet lønlinje (lønart, antal, sats, beløb) til Intect. |
| Fakturagrundlag | `invoice_line` | Beregnet fakturalinje til Dinero. |
| Beregningsspor | `calculation_trace` | Forklaringen bag en linje: regel, version, sats, tidsinterval. |
| Periode | `period` | Løn- eller faktureringsperiode, der kan låses. |
| Driftsadvarsel | `ops_alert` | Systemgenereret advarsel om noget, der truer driften. |
| Roberta | – | Navnet på assistenten i CRM'ets brugerflade. Samme assistent bruges i Vikar27. |
| AI-forslag | `ai_suggestion` | Et forslag fra AI med begrundelse og brugerens efterfølgende beslutning. |
| Revisionsspor | `audit_log` | Uforanderlig log over, hvem der har set eller ændret hvad. |
