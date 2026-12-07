# DESIGN – CourseOnline

> Vzorový DESIGN.md pro lekci 22. Popisuje, co uživatel zažije: průchod, stavy,
> texty a návrhová rozhodnutí.

## 1. Hlavní flow (vertikální řez)

```
Uživatel vybere termín a vyplní e-mail
        ↓
Kontrola: je vybraný termín? je e-mail vyplněný a ve správném tvaru?
   ├── NE  → validační chyba u pole → konec (nic se neodesílá)
   └── ANO → načítání → uložení do Appwrite (items) → potvrzení
```

Pořadí je pevné: **kontrola vždy před načítáním**, **potvrzení až po uložení**.

## 2. Stránka kurzu (příklad: Online marketing)

| Prvek | Obsah |
|---|---|
| Nadpis | Online marketing |
| Krátký popis | Naučíte se základy reklamy na sociálních sítích a ve vyhledávačích. 40 hodin, online. |
| Nadpis formuláře | Přihlásit se na termín |
| Pole 1 – popisek | Termín kurzu (výběr: 12. 1. 2027 · 9. 2. 2027 · 9. 3. 2027) |
| Pole 2 – popisek | Váš e-mail |
| Nápověda pod e-mailem | Na tento e-mail vám pošleme podrobnosti o kurzu. |
| Tlačítko | Odeslat přihlášku |

## 3. Systémové stavy

| Stav | Kdy nastane | Co uživatel vidí | Co se děje v datech |
|---|---|---|---|
| Výchozí | Po otevření stránky | Formulář, žádný termín nevybraný, tlačítko aktivní | Nic |
| Validační chyba – termín | Odeslání bez termínu | U výběru: „Vyberte prosím termín.“ (text + ikona), fokus na pole | Žádný požadavek, žádný řádek |
| Validační chyba – e-mail | Prázdný nebo neplatný e-mail | U pole: „Zadejte e-mail ve tvaru jmeno@domena.cz.“ (text + ikona), fokus na pole | Žádný požadavek, žádný řádek |
| Načítání | Odeslání platného formuláře | Tlačítko „Odesílám přihlášku…“, neaktivní | Probíhá zápis do `items` |
| Úspěch | Appwrite potvrdí uložení | „Přihláška na kurz Online marketing (termín 12. 1. 2027) byla přijata. Podrobnosti vám pošleme e-mailem.“ | Právě jeden nový řádek, `status` = `submitted` |
| Chyba odeslání | Zápis selže (síť, oprávnění) | „Přihlášku se nepodařilo odeslat. Zkontrolujte připojení a zkuste to znovu.“ Vyplněné údaje zůstanou. | Žádný řádek |

## 4. Návrhová rozhodnutí

| ID | Rozhodnutí | Proč |
|---|---|---|
| D-01 | Přihláška bez registrace | Cílový uživatel nechce zakládat účet; každý krok navíc snižuje šanci, že přihlášku dokončí. |
| D-02 | Termíny jako výběr, ne volné datum | Uživatel nemůže zadat neexistující termín (prevence chyb). |
| D-03 | Chyba u konkrétního pole, textem i ikonou | Uživatel ví, co opravit; informace není jen v barvě (WCAG). |
| D-04 | Tlačítko je při načítání neaktivní | Zabrání dvojí přihlášce. |
| D-05 | Potvrzení obsahuje název kurzu a termín | Uživatel vidí, na co přesně se přihlásil. |
| D-06 | U e-mailu vysvětlení, k čemu ho použijeme | Transparentnost u osobního údaje. |

## 5. Přístupnost

- Obě pole mají viditelný `<label>`, placeholder ho nenahrazuje.
- Chyby jsou propojené s poli (`aria-describedby`) a čtečka je přečte.
- Celý formulář jde vyplnit a odeslat klávesnicí, fokus je viditelný.
- Kontrast textu min. 4,5 : 1, rámečky polí a fokus min. 3 : 1.
- E-mailové pole má `type="email"` a `autocomplete="email"`.
