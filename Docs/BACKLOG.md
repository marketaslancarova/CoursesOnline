# BACKLOG – [Courses Online]

## Záchranný bod

- Commit: 
- Ověřeno: aplikace se spustí, zobrazí se prázdná stránka

## Nejbližší ověřitelný krok

V tomto kroku změním a vytvořím výpis kurzů, ověřím, že se zobrazí 3 kurzy s cenou a termíny a nebudu měnit nic jiného.

## Aktuální milník

| # | Položka | Stav |
|---|---|---|
| 1 | Výpis kurzů | X |
| 2 | Výběr kurzu -> registrační formulář | ⬜ |
| 3 | Validace: chybné údaje, chybějící udaje, loading stavy | ⬜ |
| 4 | uložení: 1 řádek submitted (odeslal)  | ⬜ |
| 5 | Potvrzení po uložení, při chybě data nechat ve formuláři (upozornit na chybu)  | ⬜ |
| 6 | Publikace a ověření v HTTPS  | ⬜ |

## Plán kroků

### Krok 1 – Výpis kurzů
- Změna: stránka zobrazí nabídku kurzů
- Závislost: funkční aplikaci
- Soubory: // - doplníme klidně až potom co CODEX vygeneruje
- Ověření: zobrazí se 3 kurzy (název, popis, cena, počet termínů, tlačítko na zaregistrovat)
- Riziko: žádné
- Návrat: git restore .
- Výsledek: zobrazí se stránka nabízející 3 kurzy, s možností filtrů a search baru

### Krok 2 – Výběr kurzu
- Změna: Objednat kurz - formulář s vybraným kurzem
- Soubory: //
- Ověření: po kliknutí je kurz ve formuláři vybrán
- Riziko: žádné
- Návrat: vrátit se na commit kroku 1 (Výpis kurzů)
- Výsledek: //

### Krok 3 – Validace
- Změna: kontrola termínu a email před odesláním
- Soubory: //
- Ověření: prázdné odeslání -> chyba u pole, network žádný požadavek
- Riziko: žádné
- Návrat: vrátit se na commit kroku 2 (Výběr kurzu)
- Výsledek: //

### Krok 4 – Uložení
- Změna: platná registrace se uloží na backend (Validace)
- Soubory: //
- Ověření: V appwrite přibude + řádek
- Riziko: Appwrite nepovolí zápis (oprávnění, chyba v .env, chybný formát, chybná struktura)
- Návrat: vrátit se na commit kroku 3 (Výběr kroku 2)
- Výsledek: //

### Krok 5 – Potvrzení
- Změna: Zpráva o úspěchu po uložení, při chybě data zůstávají
- Soubory: //
- Riziko: Pozitivní zpráva dříve než se provede zápis a false positive
- Návrat: vrátit se na commit kroku 4 (Uložení)
- Výsledek: //

## Mimo rozsah (pro budoucí milníky)
- platba kurzu
- uživatelský profil
- notifikace telefon
- administrace kurzů
- hlídání volných míst


## Worklog

| Datum | Změna | Ověření | Codex |
|---|---|---|---|
|  |  |  |  |

## Publikace

- Status:
- HTTPS adresa: 

## Blocker for consultation

- Problem:
- Expected behavior:
- Steps:
- Actual result:
- Checks completed:
- Relevant material:
- Next step:
