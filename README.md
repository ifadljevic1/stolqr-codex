# Stol QR MVP demo

Ovo je prvi klikabilni demo za QR narudzbe u kaficima. Radi bez instalacije paketa i bez Supabasea, tako da odmah mozes proci osnovni tok.

## Kako pokrenuti

Otvori `index.html` u browseru.

Za Railway ili lokalni server:

```bash
npm start
```

Railway ce automatski koristiti `PORT` varijablu i pokrenuti `server.js`.

Najkorisniji demo tok:

1. Otvori gostinjski meni.
2. Dodaj nekoliko artikala.
3. Odaberi gotovinu ili karticu kod konobara.
4. Posalji narudzbu.
5. Otvori konobarski ekran.
6. Oznaci narudzbu kao odradenu.
7. Vrati se na status narudzbe i vidjet ces linkove za recenziju.

## Sto je trenutno napravljeno

- gostinjski meni za QR stol
- automatski/rucni izbor jezika: HR, EN, DE, IT
- kosarica
- odabir nacina placanja
- slanje narudzbe u lokalnu memoriju browsera
- konobarski ekran
- promjena statusa narudzbe
- osnovni dnevni mini pregled
- admin prototip za stolove i QR link
- linkovi za Google/Tripadvisor recenzije su opcionalni po kaficu
- Supabase SQL nacrt u `supabase_schema.sql`

## Sto je sljedeci korak

Kad Supabase projekt bude spreman, treba spojiti:

- Supabase URL
- Supabase anon key
- SQL shemu iz `supabase_schema.sql`

Nakon toga ovaj demo tok prebacujemo s lokalne memorije na pravu bazu.
