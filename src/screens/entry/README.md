## Десктопные экраны

Значения на экранах демонстрационные. Состояние для проверки выбирается на странице `/` или параметром `?state=`. Полный список вариантов находится в `index.tsx` рядом с этим файлом.

| Маршрут | Композиция | Основа | Макет |
| --- | --- | --- | --- |
| `/screens/login` | Две колонки с приветствием и формой. Контакт для сброса пароля уточняется. | KipiAvatar, LogomarkKpi, InputField, Button, Modal | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=96-1923) |
| `/screens/kipi` | Главная руководителя и сотрудника. Ответы в чате показаны как образцы состояний. | KipiMessage, KipiAvatar, DashboardInfo, Chip, Sidebar | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=95-2136) |
| `/screens/service` | Уведомления об окончании сессии, отсутствии доступа, страницы и связи. | KipiAvatar, Button | См. карту экранов в prototype/figma.md |

