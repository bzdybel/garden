# Dane do zebrania od klienta – Studio Pergoli

Lista wszystkiego, czego strona potrzebuje przed startem na www.studiopergoli.pl.
Stan: 2026-12-22 (odpowiedzi klienta naniesione). ✅ = na stronie, ⏳ = czekamy, strona do tego czasu ukrywa informację.
Kolejność = priorytet. Gdzie dane trafiają w kodzie – kolumna „Plik”.

## 1. Dane firmy (blokuje start)

| # | Informacja | Uwagi | Plik |
|---|---|---|---|
| 1.1 | Pełna nazwa prawna i forma prawna (sp. z o.o., JDG…) | ✅ nazwa „Studio Pergoli” (2026-12-04); forma prawna – po założeniu firmy | `tresci/firma.yaml` → `legalName` |
| 1.2 | NIP (oraz REGON / KRS, jeśli są) | ⏳ firma jeszcze niezałożona – NIP ukryty do czasu podania | `firma.yaml` → `nip` |
| 1.3 | Adres siedziby (ulica, kod, miasto) | ⏳ strona pokazuje sam „Radom”, bez mapy. Identyczny jak w Profilu Firmy w Google | `firma.yaml` → `address` |
| 1.4 | Czy pod adresem przyjmowani są klienci (showroom)? | Po umówieniu można obejrzeć zadaszenie wystawowe w Radomiu; adresu nie podajemy | `firma.yaml` |
| 1.5 | Główny numer telefonu | ⏳ pusty = numer i przyciski „Zadzwoń” ukryte | `firma.yaml` → `phone` |
| 1.6 | Adres e-mail do zapytań | ✅ `kontakt@studiopergoli.pl` (skrzynka w OVH, sprawdzona 2026-12-28) | `firma.yaml` → `email` |
| 1.7 | Godziny otwarcia / kontaktu | ✅ pn–pt 8–17, sob–niedz 8–14 | `firma.yaml` → `openingHours` |
| 1.8 | Rok założenia firmy | Zespół w branży od 2016 (✅ na stronie); rok założenia firmy po rejestracji | `firma.yaml` → `foundingYear` |
| 1.9 | Domena studiopergoli.pl | ✅ zarejestrowana 2026-12-28 w OVH (ważna do 2027-12-28), DNS w Cloudflare | `wrangler.jsonc`, `astro.config.mjs`, `src/config/site.ts` |

## 2. Profile i konta (blokuje local SEO)

| # | Informacja | Uwagi |
|---|---|---|
| 2.1 | Link do Profilu Firmy w Google (albo zgoda na założenie) | Kategorie, obszar obsługi, zdjęcia – patrz checklista w audycie |
| 2.2 | Linki do Facebooka, Instagrama, YouTube, Houzz, LinkedIn (jeśli są) | Dziś ukryte – puste linki zostały usunięte |
| 2.3 | Dostęp do Google Search Console i Bing Webmaster (lub zgoda na założenie) | Zgłoszenie sitemapy po starcie |
| 2.4 | Klucz Web3Forms | ✅ ustawiony w Cloudflare (zmienna builda `PUBLIC_WEB3FORMS_KEY`), zapytania trafiają na `kontakt@studiopergoli.pl` |
| 2.5 | Czy firma jest w katalogach (Panorama Firm, pkt.pl, Oferteo, Fixly, aleo)? Jakie dane tam widnieją? | NAP musi być wszędzie identyczny |

## 3. Realizacje (najważniejsze dla zaufania i pozycji)

Na stronie jest 6 realizacji, potwierdzonych przez klienta jako własne. Na jego prośbę bez miejscowości.
⏳ Zgody właścicieli domów na publikację zdjęć – brak odpowiedzi.
Docelowo minimum 10–15. Dla każdej:

- [ ] data montażu (miesiąc i rok)
- [ ] typ: zadaszenie / pergola / zabudowa / zacienienie
- [ ] system i kolor (np. SMART, RAL 7016)
- [ ] wymiary (np. 6 × 4 m)
- [ ] wypełnienie dachu (szkło 4.4.2, poliwęglan…)
- [ ] dodatki (LED, markiza, ściany przesuwne, promiennik)
- [ ] czas montażu
- [ ] 2–3 zdania: problem klienta → rozwiązanie
- [ ] 3–6 zdjęć (oryginały, min. 1600 px szerokości, opisowe nazwy plików, najlepiej także zdjęcie „przed”)
- [ ] opcjonalnie: cytat klienta z imieniem i inicjałem + zgoda na publikację

## 4. Opinie klientów

- [ ] Prawdziwe opinie (najlepiej z Profilu Firmy w Google): treść, imię + inicjał, miasto, data, ocena
- [ ] Aktualna średnia ocen i liczba opinii w Google
- Bez prawdziwych opinii sekcja i ocena w Google pozostają wyłączone (dyrektywa Omnibus, wytyczne Google).

## 5. Ceny i oferta

| # | Informacja | Plik |
|---|---|---|
| 5.1 | ✅ Cennik zadaszenia SMART (netto; strona dolicza VAT 8%) – potwierdzić stawkę VAT z księgowością | `tresci/cennik-kalkulatora.yaml` |
| 5.2 | Ceny „od”: ✅ SMART; ⏳ T-LINE, SKYLINE, pergole, zabudowy, zacienienie („wycena indywidualna”) | `tresci/uslugi/*.md` → `priceFrom` |
| 5.3 | ✅ transport w cenie, inny kolor ok. +30%; ⏳ ceny LED, rolet, ścian szklanych, promienników | `tresci/strony/cennik.md` |
| 5.4 | ✅ Nazwy producenta nie podajemy (decyzja klienta) | treści usług |
| 5.5 | ✅ konstrukcja 5 lat (odbarwienia, odkształcenia), poliwęglan 10 lat, rękojmia na montaż 3 lata; ⏳ szkło i automatyka | `firma.yaml` → `stats` |
| 5.6 | ✅ nośność dobierana do regionu (Radom 90–110 kg/m²), deklaracja właściwości użytkowych indywidualnie na życzenie | wiarygodność + nowy poradnik |
| 5.7 | Realny czas od zamówienia do montażu, warunki płatności (zaliczka?) – ✅ wycena w 1 h, realizacja do 45 dni roboczych od zaksięgowania zaliczki (`firma.yaml` → `czasWyceny`, `czasRealizacji`); ✅ zaliczka 40%; ❗ wpisać 40% do wzoru umowy | FAQ, cennik |
| 5.8 | Czy firma robi coś z drewna lub łączy aluminium z drewnem / okładzinami drewnopodobnymi? | frazy „drewniane” (ok. 19K/mies.) |
| 5.9 | Czy montujecie pergole na balkonach? | fraza „pergola na balkon” |

## 6. Ludzie i firma (E-E-A-T)

- [x] Osób, zdjęć zespołu i autorów poradników nie pokazujemy (decyzja klienta)
- [ ] Historia firmy w 3–5 zdaniach (skąd, od kiedy, ile realizacji)
- [x] Ponad 1000 montaży zespołu – warto mieć na to potwierdzenie
- [ ] Certyfikaty, szkolenia producentów, członkostwa, nagrody

## 7. Teksty do weryfikacji przez klienta lub specjalistę

- [x] Artykuł „Czy zadaszenie tarasu wymaga pozwolenia” – progi sprawdzone w tekście ustawy (Dz.U. 2025 poz. 1847)
- [ ] Polityka prywatności – weryfikacja przez prawnika – treść przygotowana; administrator danych: PLASTIPRO sp. z o.o. (2026-12-28, dane spółki celowo tylko w polityce)
- [x] Opisy miast – bez dzielnic i bez sugerowania prac, których nie było
- [x] Lista miast – rozszerzona do 17 (co najmniej jedno w każdym województwie)

## 8. Media

- [ ] Zdjęcie główne strony (hero) – najlepiej prawdziwa realizacja wieczorem z LED, poziome, min. 2560 px
- [ ] Zdjęcia do kart usług (zadaszenia, pergole, zabudowy, zacienienie)
- [ ] Logo w wersji wektorowej (SVG)
- [ ] Opcjonalnie wideo: ruch lamel pergoli, montaż (15–60 s) – świetnie działa w Google i AI
