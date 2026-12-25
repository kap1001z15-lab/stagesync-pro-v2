# StageSync Pro — Паспорт восстановления (3-2-1 Multi-Cloud)

Этот файл хранит все точки доступа и инструкции по мгновенному восстановлению проекта **StageSync Pro** при поломке ПК, утере диска, блокировке или утере Google-аккаунта или GitHub-аккаунта.

---

## 1. Адреса и идентификаторы проекта
- **Живое приложение (PWA HTTPS):** https://kap1001z15-lab.github.io/stagesync-pro-v2/
- **GitHub-репозиторий:** https://github.com/kap1001z15-lab/stagesync-pro-v2
- **Локальная папка на ПК:** `C:\StageSync_Pro`
- **Google Диск — корень (`05. Проект «StageSync Pro»`):** https://drive.google.com/drive/folders/1ZG0r-siz10Yx-G20IIgs33WFjiukdZ9x (ID: `1ZG0r-siz10Yx-G20IIgs33WFjiukdZ9x`)
  - `01_Код_и_Релизы` (ID: `1LnL05JhZk7dZRydGGLm_13I14WuJl91U`)
  - `02_Сценарии_и_Материалы` (ID: `1HC0ZvsxrqKaCFcJx2iL_RVon2ZjB0cV8`)
  - `03_Бэкапы_и_Восстановление` (ID: `1_12igmpt_J_IhHonUkQjB-J8oYak4aI_`)
- **Исходный сценарий (Google Docs):** https://docs.google.com/document/d/1ryoC_XxyWB9yyw0iRrA1-yXqQTG8J9vQ9YURSLswDG8/edit

---

## 2. Как восстановить проект за 1 минуту

### Сценарий 1: Сломался ПК / заменили SSD / новый компьютер
1. **С GitHub:**
   ```powershell
   git clone https://github.com/kap1001z15-lab/stagesync-pro-v2.git C:\StageSync_Pro
   ```
2. **Или с Google Диска (если нет доступа к GitHub):**
   - Скачайте из папки `03_Бэкапы_и_Восстановление` файл `StageSync_Pro_repo.bundle` (или `StageSync_Pro_latest.zip`).
   - Выполните:
     ```powershell
     git clone StageSync_Pro_repo.bundle C:\StageSync_Pro
     ```
   Вы получите **полную историю коммитов и все файлы проекта**.

### Сценарий 2: Утерян или заблокирован аккаунт Google
- Весь актуальный код, сценарий `scripts/ny-show-script.json` и рабочая PWA-версия сохранены на **GitHub** и локально в **`C:\StageSync_Pro`**.
- Зарегистрируйте новый Google-аккаунт → загрузите туда папку `C:\StageSync_Pro` и импортируйте сценарий из `scripts/ny-show-script.json`.

### Сценарий 3: Утерян или заблокирован аккаунт GitHub
- Весь код, ZIP-релиз и **полный `git bundle` со всей историей** сохранены в Google Диске (`03_Бэкапы_и_Восстановление/StageSync_Pro_repo.bundle`) и локально в **`C:\StageSync_Pro\backups\StageSync_Pro_repo.bundle`**.
- Создайте новый репозиторий на GitHub/GitLab → распакуйте bundle и отправьте `git push -u origin main --all`.
- Сайт PWA можно мгновенно поднять на **Cloudflare Pages** или новом **GitHub Pages**.

### Сценарий 4: Дополнительная защита (второй резервный Google-аккаунт)
Чтобы проект не зависел от одного Google-аккаунта, выдайте права на чтение папке `05. Проект «StageSync Pro»` на свой второй резервный email:
```bash
gdrive mutate share 1ZG0r-siz10Yx-G20IIgs33WFjiukdZ9x --email your-backup@gmail.com --role reader
```
