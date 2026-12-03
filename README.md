# Pier

Pier превращает сайты в настольные приложения: своё окно, иконка в Dock или на
панели задач, меню и управление с клавиатуры. macOS, Windows и Linux (предварительная версия).

Сайт продукта: <https://pier.bythe.net>. Каталог приложений: <https://apps.bythe.net>.

## Установка

**macOS.** Скачайте [Pier.dmg](https://github.com/pier-web/pier/releases/latest/download/Pier.dmg),
перетащите Pier в «Программы» и откройте его один раз. Pier подписан Developer ID и
нотаризован Apple — открывается без предупреждений. Нужна macOS 14 или новее, Apple
Silicon или Intel.

**Windows 10 и 11.** Скачайте установщик —
[x64](https://github.com/pier-web/pier/releases/latest/download/Pier-Setup-x64.exe) или
[ARM64](https://github.com/pier-web/pier/releases/latest/download/Pier-Setup-arm64.exe) —
и запустите: Pier ставится в профиль пользователя, без прав администратора. Установщик
не подписан Authenticode, поэтому при первом запуске Windows покажет «Windows
защитила ваш компьютер» — «Подробнее» → «Выполнить в любом случае».

**Linux (x86_64, предварительная версия).** Нужна системная WebKitGTK 4.1 (Ubuntu 24.04+,
Debian 13+, Fedora 40+, openSUSE Tumbleweed).
- Любой дистрибутив: [Pier-linux-x86_64.AppImage](https://github.com/pier-web/pier/releases/latest/download/Pier-linux-x86_64.AppImage) —
  положите в удобную папку, сделайте исполняемым (`chmod +x`) и запустите.
- Ubuntu и Debian: [Pier-linux-x86_64.deb](https://github.com/pier-web/pier/releases/latest/download/Pier-linux-x86_64.deb)
  (`sudo apt install ./Pier-linux-x86_64.deb` — зависимости поставятся сами).
- Fedora и openSUSE: [Pier-linux-x86_64.rpm](https://github.com/pier-web/pier/releases/latest/download/Pier-linux-x86_64.rpm)
  (`sudo dnf install ./Pier-linux-x86_64.rpm`).
- Без установки: [Pier-linux-x86_64.tar.gz](https://github.com/pier-web/pier/releases/latest/download/Pier-linux-x86_64.tar.gz) —
  распакуйте и запустите `Pier/pier`.

При первом запуске Pier добавит себя в меню приложений и станет обработчиком ссылок
`epwa://`.

Обновления Pier ставит сам на всех платформах; выпуски подписаны ключом Ed25519 Pier
(`SHA256SUMS` и `SHA256SUMS.sig`), апдейтер проверяет подпись до установки. На Linux
AppImage и папка из `.tar.gz` обновляются заменой файла, `.deb` и `.rpm` — новым пакетом
с запросом пароля администратора.

## Как пользоваться

1. Откройте сайт, который поддерживает Pier.
2. Нажмите на нём кнопку установки приложения.
3. Подтвердите установку — Pier соберёт приложение и откроет его с того же
   места, где вы были на сайте.

На macOS приложения лежат в папке «Программы → Pier», их находят Spotlight и
Launchpad; на Windows — в меню «Пуск». Удалить приложение можно из Pier Home.

## Для сайтов

Сайту нужен web app manifest. Кнопка на странице открывает ссылку

```
epwa://launch?manifest=<URL манифеста>&handoff=<состояние страницы>
```

Pier загружает манифест, при первом запуске спрашивает разрешения на установку,
собирает приложение и открывает его, передав `handoff` странице. Уже
установленное приложение просто открывается. Внутри приложения странице
доступен `window.epwa` — меню, Dock, фоновый режим, файлы, порты и устройства,
электронная подпись, печать. Разрешения сайт заявляет в манифесте
(`epwa.permissions`), пользователь видит их в диалоге установки.

По умолчанию приложение загружает живой сайт при каждом запуске. С версии 0.10
сайт может публиковать выпуски: `version` и список файлов `epwa.release` в
манифесте. Тогда Pier хранит копию приложения (запуск без сети), предлагает
обновления и перед каждым сохраняет снимок кода и данных для отката. Подписанные
выпуски (`epwa.publisher_key`, команды `web-runtime keygen` и `web-runtime sign`)
обновляются тихо, а неподписанный или чужой выпуск не установится.Поля манифеста — в
[справочнике](https://pier.bythe.net/reference.html).

Если Pier ещё не установлен, ссылка `epwa://` ничего не откроет — покажите
пользователю ссылку на [последний релиз](https://github.com/pier-web/pier/releases/latest).
