# Портфолио Ислама Гетогазова

Статический сайт Project Manager & Sales Manager в DevAIS. HTML, CSS и JavaScript, без серверной части: страницу можно выложить на GitHub Pages как есть. Ссылки относительные, поэтому адрес может быть и корнем домена, и подкаталогом репозитория.

## Статус

Личное портфолио подготовлено к публикации на https://xypherax.github.io/portfolio/. Индексация разрешена. Файлы ещё не отправлены в GitHub.

## Локальный просмотр

Из корня репозитория:

```
python -m http.server 4173 --bind 127.0.0.1
```

Открыть http://127.0.0.1:4173/

## Резюме

Исходники: `print/resume-ru.html` и `print/resume-en.html`. PDF: `assets/resume-ru.pdf` и `assets/resume-en.pdf`.

Сборка через Edge:

```
msedge --headless --disable-gpu --no-pdf-header-footer --print-to-pdf=assets/resume-ru.pdf print/resume-ru.html
```
