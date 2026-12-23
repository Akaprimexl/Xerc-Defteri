# MiniExpense — Xərc dəftəri

React Native və Expo ilə hazırlanmış rəngli xərc izləmə tətbiqi. Dərs 10 tapşırığında tələb olunan siyahı, kateqoriya filtrləri, ümumi məbləğ və uzun basaraq silmə funksiyalarını nümunələndirir.

## Funksiyalar

- Xərc adı, məbləği və kateqoriyası ilə xərc əlavə etmək
- Məbləği rəqəm kimi saxlamaq, vergül və nöqtəli onluq yazılışını qəbul etmək
- Boş ad, sıfırdan kiçik və ya bərabər məbləğ, seçilməmiş kateqoriya üçün validasiya
- Xərcləri Hamısı, Ərzaq, Nəqliyyat və Əyləncə filtrləri ilə göstərmək
- Bütün xərclərin cəmini və kateqoriyalar üzrə cəmləri hesablamaq
- Ən çox xərc olan kateqoriyanı rəngli çərçivə ilə vurğulamaq
- Siyahıdakı xərcə uzun basdıqda silmə təsdiqi göstərmək
- Filtr nəticəsi boş olduqda məlumat mesajı göstərmək
- Klaviatura açıqkən formadan rahat istifadə etmək

## Başlatmaq

Layihə qovluğunda terminal açın:

```bash
npm install
npx expo start
```

Android emulator üçün Expo terminalında `a` düyməsini basın. Expo Go ilə telefonda açmaq üçün terminalda görünən QR kodu skan edin.

## Fayllar

- `App.tsx` — ekran, forma, xərclərin cəmlənməsi, filtr və silmə davranışı
- `types.ts` — xərc və kateqoriya tipləri, kateqoriya ikonları və rəngləri
- `app.json` — Expo sazlamaları
- `package.json` — asılılıqlar və layihə skriptləri

## Texnologiyalar

- Expo SDK 54
- React 19
- React Native 0.81
- TypeScript

Xərclər hazırda yaddaşda saxlanılır; tətbiq bağlananda siyahı sıfırlanır.


## Demo

![Xərc formasının demo animasiyası](docs/xerc-defteri-ekran.gif)




