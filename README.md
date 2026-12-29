# Oefenen met GitHub Actions

Een piepklein Node-project zonder dependencies. De code is bijzaak: het gaat om de workflows eromheen.

- `npm test` draait de tests
- `npm run build` maakt een map `dist/`

De antwoorden staan in `oplossingen/`. GitHub voert alleen bestanden uit `.github/workflows/` uit, dus daar doen ze niets.

## Klaarzetten

Maak op GitHub een nieuwe, lege repo onder je eigen account. Kies **public**: dan werkt de branch-beveiliging in opdracht 3 ook met een gratis account. Daarna, in deze map:

```bash
git init -b main
git add .
git commit -m "Eerste commit"
git remote add origin git@github.com:JOUW-NAAM/workflow-oefenen.git
git push -u origin main
```

Weigert GitHub je push met een melding over `workflow` scope? Dan mist je token het recht om workflows te wijzigen. Push via SSH, of draai `gh auth refresh -s workflow`.

## Opdracht 1: kijken

`hallo.yml` is al gestart door je push.

1. Open het tabblad **Actions** en klik door naar de logs van de job `groet`.
2. Vergelijk de twee `ls`-stappen. Waarom is de eerste leeg?
3. Start de workflow handmatig met **Run workflow**. Wat verandert er in de laatste stap?

## Opdracht 2: je eerste CI

Maak zelf `.github/workflows/ci.yml`. Die moet:

- draaien bij een push naar `main` en bij elke pull request
- de code ophalen
- Node 24 installeren met `actions/setup-node@v7`
- `npm test` uitvoeren

Hint: een action geef je instellingen mee met `with:`.

## Opdracht 3: maak het stuk

1. Maak een branch, verander in `src/prijs.js` de `+` in een `-` en open een pull request.
2. Zoek in de logs welke test faalt.
3. Maak onder **Settings > Rules > Rulesets** een regel voor `main` die de check `test` verplicht. Zet de ruleset op **Active**. Kun je nog mergen?
4. Herstel de fout, push opnieuw en merge.

Zet de ruleset daarna uit. In opdracht 4 veranderen de namen van je checks, en dan blijft GitHub op de oude naam wachten.

## Opdracht 4: meerdere jobs

Breid `ci.yml` uit:

- draai de tests op Node 22 en 24 met `strategy.matrix`
- voeg een job `build` toe die pas start als de tests slagen (`needs`)
- bewaar `dist/` met `actions/upload-artifact@v7` en download hem vanaf de pagina van de run

Let op: elke job krijgt een eigen, lege machine. Wat betekent dat voor de stappen in `build`?

## Opdracht 5: een deploy met een knop

Maak `deploy.yml`, een nep-deploy:

- alleen handmatig te starten, met een keuze tussen `staging` en `productie`
- gebruikt een secret `DEPLOY_TOKEN`. Maak die aan onder **Settings > Secrets and variables > Actions** en verzin een waarde
- print het token een keer. Wat zie je in de logs?

De knop verschijnt pas als het bestand op `main` staat.

## Opdracht 6: hergebruik

Verplaats de testjob naar een eigen bestand `test.yml` met `on: workflow_call`, en roep dat aan vanuit `ci.yml`. Zo voorkomen grotere projecten dat ze dezelfde stappen steeds kopiëren.

## Opdracht 7: bestanden doorgeven

In opdracht 4 downloadde je `dist/` zelf. Nu laat je een andere job dat doen. Voeg aan `ci.yml` een job `controle` toe die:

- start na `build`
- de artifact ophaalt met `actions/download-artifact@v8`
- faalt als `dist/prijs.js` of `dist/build-info.json` ontbreekt
- de inhoud van `build-info.json` op de pagina van de run zet

Hint: `test -f bestand` faalt als een bestand niet bestaat. Tekst die je toevoegt aan het bestand `$GITHUB_STEP_SUMMARY` verschijnt als samenvatting bij de run.

Heeft deze job een checkout nodig?

## Opdracht 8: als het misgaat

1. Voeg aan `ci.yml` een job `melding` toe die alleen draait als een andere job faalt. Een `echo` is genoeg.
2. Open een pull request. De job `melding` hoort nu overgeslagen te worden.
3. Maak een test stuk en push opnieuw. Wat gebeurt er met `build`, en wat met `melding`?
4. Herstel de test en merge.

Hint: gebruik `if: failure()`. Welke jobs moeten er in `needs` staan?

## Opdracht 9: oude runs stoppen

Push je twee keer snel achter elkaar, dan is de eerste run meestal zonde van de tijd.

1. Zet tijdelijk een stap met `run: sleep 60` in `build`.
2. Push twee keer achter elkaar naar een pull request. Hoeveel runs draaien er?
3. Voeg `concurrency` toe aan `ci.yml`, zodat een nieuwe push de oude run afbreekt. Runs van andere branches moeten blijven draaien.
4. Probeer stap 2 opnieuw en haal daarna de `sleep` weg.

Extra: zorg dat runs op `main` nooit worden afgebroken.

## Opdracht 10: goedkeuring voor productie

1. Maak onder **Settings > Environments** de omgevingen `staging` en `productie`.
2. Geef elke omgeving een eigen secret `DEPLOY_TOKEN`, met waarden van verschillende lengte. Verwijder daarna het repository secret.
3. Zet bij `productie` **Required reviewers** aan en kies jezelf. Laat **Prevent self-review** uit.
4. Koppel de job in `deploy.yml` aan de gekozen omgeving en print de lengte van het token.
5. Laat `deploy.yml` eerst de tests draaien. Dat kan met `test.yml` in een paar regels.

Deploy naar allebei. Wat is het verschil?

Hint: in bash is `${#NAAM}` de lengte van een variabele.

## Opdracht 11: een reactie op je pull request

Laat `ci.yml` onder je pull request zetten of de tests en de build geslaagd zijn:

- alleen bij een pull request, niet bij een push naar `main`
- ook als de tests falen
- een nieuwe push past de bestaande reactie aan, in plaats van er een bij te zetten

Hints:

- `gh` staat al op de machine, maar heeft de variabele `GH_TOKEN` nodig. Gebruik daarvoor `${{ github.token }}`.
- Dat token mag standaard niet reageren. Kijk naar `permissions`, en geef alleen deze job extra rechten.
- `${{ needs.test.result }}` vertelt hoe de job `test` afliep.

## Opdracht 12: een release

Maak `release.yml`, die start als je een tag pusht die met `v` begint:

- draai eerst de tests
- bouw daarna `dist/` en maak er een zip van
- maak een GitHub Release met die zip erbij, met `gh release create`

Staat het bestand op `main`? Probeer het dan uit:

```bash
git switch main
git pull
git tag v1.0.0
git push origin v1.0.0
```

Kijk daarna op je repo onder **Releases**.

## Opdracht 13: op een schema

Maak `nacht.yml`, die elke werkdag vroeg in de ochtend de tests draait:

- gebruik `on: schedule` met een cron-regel. Op [crontab.guru](https://crontab.guru) kun je zien wat je regel betekent
- voeg ook `workflow_dispatch` toe, zodat je niet tot morgen hoeft te wachten om hem te testen

Een schema werkt pas als het bestand op `main` staat. De tijd is in UTC en een run kan later starten dan gepland. Hoe laat is dat bij jou, in de zomer en in de winter?

Klaar met oefenen? Zet het schema dan uit via **Actions > Nachtelijke test > ... > Disable workflow**.
