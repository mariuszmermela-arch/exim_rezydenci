# Wyszukiwarka rezydentów EXIM tours

## Uruchomienie demonstracyjne
Opublikuj wszystkie pliki na GitHub Pages albo uruchom lokalny serwer HTTP. Dane demonstracyjne są pobierane z `residents.json`, a nie wpisane w kod strony.

## Zdjęcia
Utwórz folder `photos` i dodaj pliki `1.jpg`, `2.jpg` itd. zgodnie z polem `photo` w `residents.json`. Jeśli zdjęcia brakuje, strona pokazuje inicjały.

## Excel na SharePoint
1. W skoroszycie utwórz tabelę o nazwie `Rezydenci`.
2. Ustaw kolejność kolumn: KRAJ, REGION, KOD, IMIĘ I NAZWISKO, REGION/STANOWISKO, TELEFON, TEAMS, EMAIL, ZDJĘCIE, FLAGA.
3. Zarejestruj aplikację SPA w Microsoft Entra ID i dodaj adres strony jako Redirect URI.
4. Nadaj delegowane uprawnienia Microsoft Graph `Files.Read` i `Sites.Read.All` zgodnie z polityką organizacji.
5. W `config.js` uzupełnij tenantId, clientId oraz graphRowsUrl i ustaw `useSharePointExcel: true`.

Microsoft Graph wymaga tokenu dostępu dla skoroszytów SharePoint. Konfiguracja nie zawiera sekretu aplikacji w przeglądarce.

## Publikacja
Pliki `index.html`, `app.js`, `config.js`, `residents.json` oraz folder `photos` muszą znajdować się w tym samym repozytorium GitHub Pages.
