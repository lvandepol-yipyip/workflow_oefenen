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
