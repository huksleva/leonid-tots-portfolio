# Резюме

Исходники PDF-резюме, которые лежат в `public/cv/` и открываются кнопкой «Резюме / CV» на сайте.

| Файл | Результат |
| --- | --- |
| `resume-ru.html` | `public/cv/leonid-tots-ru.pdf` |
| `resume-en.html` | `public/cv/leonid-tots-en.pdf` |
| `resume.css` | Общие стили (A4, одна страница) |

## Как обновить

1. Отредактировать нужный `.html` (обе версии держать синхронными по содержанию).
2. Собрать PDF через Microsoft Edge (есть в Windows) или Chrome:

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
& $edge --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\cv\leonid-tots-ru.pdf" "$PWD\docs\cv\resume-ru.html"
& $edge --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\cv\leonid-tots-en.pdf" "$PWD\docs\cv\resume-en.html"
```

Команды запускаются из корня репозитория. После сборки проверить, что резюме помещается на одну страницу.
