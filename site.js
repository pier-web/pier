// Лендинг ничего не ставит: он только подбирает ссылку «Download Pier» под систему посетителя
// и честно говорит, где выпуска нет. Без скрипта кнопки ведут на Pier.dmg.
const RELEASES = 'https://github.com/pier-web/pier/releases/latest';
const FILES = {
  macos: `${RELEASES}/download/Pier.dmg`,
  'windows-x64': `${RELEASES}/download/Pier-Setup-x64.exe`,
  'windows-arm64': `${RELEASES}/download/Pier-Setup-arm64.exe`,
  linux: `${RELEASES}/download/Pier-linux-x86_64.deb`,
};
const NOTES = {
  macos: 'Version 0.10.0 for macOS 14 and later, 8.7 MB',
  'windows-x64': 'Version 0.10.0 preview for Windows 10 and 11, x64',
  'windows-arm64': 'Version 0.10.0 preview for Windows 10 and 11, ARM64',
  linux: 'Version 0.10.0 preview for Linux x86_64: .deb for Ubuntu and Debian; .tar.gz on the release page',
  other: 'Version 0.10.0 for macOS, Windows and Linux',
};

/** 'macos', 'windows', 'linux' или '' — по platform, а UA только если platform пуст.
 *  `^win`, а не `win`: «Darwin» тоже содержит «win». */
function detectOS() {
  const platform = navigator.userAgentData?.platform || navigator.platform || '';
  if (/mac/i.test(platform)) return 'macos';
  if (/^win/i.test(platform)) return 'windows';
  if (!platform && /windows/i.test(navigator.userAgent || '')) return 'windows';
  // Android тоже сообщает «Linux», но Pier для телефона нет.
  if (/linux/i.test(platform) && !/android/i.test(navigator.userAgent || '')) return 'linux';
  return '';
}

/** ARM64 узнаётся только через userAgentData (Chromium); остальные браузеры молчат,
 *  и тогда x64 честнее — он идёт и под эмуляцией на ARM. */
async function windowsArch() {
  try {
    const data = await navigator.userAgentData?.getHighEntropyValues?.(['architecture']);
    return data?.architecture === 'arm' ? 'windows-arm64' : 'windows-x64';
  } catch {
    return 'windows-x64';
  }
}

async function main() {
  const os = detectOS();
  const key = os === 'windows' ? await windowsArch() : (os || 'other');
  // Прочие системы (телефоны) получают страницу выпуска, а не чужой установщик.
  const href = FILES[key] || RELEASES;
  document.querySelectorAll('[data-download]').forEach((a) => { a.href = href; });
  document.querySelectorAll('[data-dl-note]').forEach((el) => { el.textContent = NOTES[key] || NOTES.other; });
}

main();
