# **UX Brief: Online prodej rekvalifikačních kurzů**

**Typ projektu:** UX/UI design – návrh webové služby

**Pracovní název:** CourseOnline

## **1. Kontext projektu**

Malý vzdělávací subjekt prodává krátké rekvalifikační kurzy (např. Základy účetnictví, Online marketing, Správa sociálních sítí). Zájemci se dnes o kurzech dozvídají z PDF letáků a jednoduché webové stránky bez možnosti objednávky. Kurzy si objednávají telefonicky nebo e-mailem, organizátor jim posílá pokyny k platbě ručně a objednávky si zapisuje do tabulky.

## **2. Cílová skupina**

Dospělí lidé, kteří uvažují o změně profese nebo si chtějí doplnit kvalifikaci a jsou ochotní si kurz zaplatit. Věk přibližně 25–55 let, různá úroveň digitálních dovedností, na web přicházejí nejčastěji z mobilu. Nechtějí si zakládat účet a neznají odborné pojmy z oblasti vzdělávání (např. „akreditace MPSV“).

## **3. Problém uživatele**

Zájemce nemá na jednom místě přehled o kurzech, jejich obsahu, ceně a termínech. Kurz si nemůže koupit online, objednávku musí řešit telefonicky nebo e-mailem a nemá jistotu, že objednávka dorazila a co bude následovat.

## **4. Cíl projektu**

Navrhnout web, na kterém si zájemce najde vhodný rekvalifikační kurz, vybere termín a bez registrace si kurz objedná. Po odeslání dostane jasné potvrzení objednávky a informaci, jak bude probíhat platba.

## **5. Předpokládaný způsob použití**

Zájemce otevře web, prohlédne si nabídku kurzů a otevře detail vybraného kurzu. Přečte si popis, délku, formu a cenu kurzu, vybere termín, vyplní e-mail a kurz objedná. Po odeslání vidí shrnutí objednávky. Organizátor si objednávky prochází v administraci a posílá zájemci pokyny k platbě.

## **6. Předpokládané funkce**

Přehled nabízených kurzů s cenou.

Detail kurzu s popisem, délkou, formou, cenou a termíny.

Objednávka kurzu na vybraný termín bez registrace.

Potvrzení a shrnutí objednávky.

Ukládání objednávek pro organizátora.

Online platba kartou (v pozdější verzi).

## **7. Rozsah projektu**

První verze se zaměří na hlavní scénář: detail kurzu a odeslání objednávky na termín. Online platba kartou je plánovaná pro další milník. Vyhledávání a filtrování kurzů, uživatelské účty, automatické e-maily, slevové kódy, zobrazení počtu volných míst a administrace kurzů nejsou zatím potvrzenými požadavky.

## **8. Omezení a rizika**

Formulář pracuje s e-mailem, tedy s osobním údajem. Před spuštěním je nutné vyřešit informaci o zpracování osobních údajů, obchodní podmínky a souhlas s nimi. Online platba vyžaduje platební bránu a nesmí se řešit ukládáním platebních údajů v aplikaci. Údaje o kurzech, cenách a termínech zadává organizátor ručně. Bez zobrazení volných míst si zájemce může objednat plně obsazený termín.

## **9. Kritérium úspěchu**

Zájemce dokáže na detailu kurzu vybrat termín, odeslat objednávku bez registrace a po odeslání vidí shrnutí objednávky s názvem kurzu, termínem, cenou a informací o platbě. Objednávka je uložená a organizátor ji najde.

## **10. Stav projektu**

Předběžný brief vytvořený na základě rozhovoru se zadavatelem a jednoho pilotního rozhovoru se zájemcem o rekvalifikaci. Potřeby dalších zájemců a navržené funkce je nutné ověřit dalším výzkumem.

## 11. Aktuální milník
Uživatel vybere kurz z nabídky, zvolí termín, zadá email a odešle registraci, aby měl jistotu, že je na kurz přihlášen.

## 12. Povinné stavy
1. validačních - chybí položka, text pod pole 
2. načítácích - Odesílám, disabled button.
3. úspěchu - děkujeme, objednávku jsme přijali
4. error - opakujte později


## 13. Akceptační kritérie
1.  Klik na „Objednat kurz“ předvyplní kurz ve formuláři
2. Odešlu bez termínu, zobrazí se chyba u pole a nevytvoří se záznam
3. Během odeslání je vidět Odesílám a tlačítko nejde stiknout
4. Po odeslání vznikne 1 řádek v DB
5. Potvrzení se zobrazí až po uložení
celý formulář jde vyplnit a odeslat i pomocí jen klávesnice


## 14. Definition of Done
- Všechna akceptační kritérie
- prázdný i platný formulář je ověřen na veřejné adrese HTTPS
- Výsledek ověření je zapsán do BACKLOG.md

## 15. Mimo rozsah
- platba kurzu
- uživatelský profil
- notifikace telefon
- administrace kurzů
- hlídání volných míst

## 16. Datový kontrakt
// registrace na kurz
| Pole | Pravidlo |
|---|---|
| $id | vytváří Appwrite automaticky |
| title | název kurzu – termín (např. „Figma pro začátečníky – 20. 1. 2027“) |
| contact_email | e-mail ve správném tvaru |
| status | vždy „submitted“ |

// kurzy
| Pole | Pravidlo |
|---|---|
| $id | vytváří Appwrite automaticky |
| title | název kurzu – termín (např. „Figma pro začátečníky – 20. 1. 2027“) |
| description | informace o kurzu, kolik hodin, náplň,  |
| cena | celková za kurz  |
| počet míst | maximální kapacita |
| termín | kdy začíná kurz  |

## 17. Rizika
 Riziko | Jak ho hlídám |
|---|---|
|Appwrite nepovolí zápis (oprávnění, chyba v .env, chybný) | zkontroluju opravnění, zkontroluju tabulky|
|Pozitivní zpráva dříve než se provede zápis a false positive|počkám na odpověď z BE
