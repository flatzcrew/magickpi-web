## Десктопные экраны

Значения на экранах демонстрационные. Состояние для проверки выбирается на странице `/` или параметром `?state=`. Полный список вариантов находится в `index.tsx` рядом с этим файлом.

| Маршрут | Композиция | Основа | Макет |
| --- | --- | --- | --- |
| `/screens/tasks` | Очереди согласования и закрытия. | Switcher, EmployeeGroupHeader, TaskRow, BatchBar | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=91-968) |
| `/screens/task-card` | Просмотр результата, файлов и истории задачи. | TaskCardPanel, TaskStatus | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=276-21975) |
| `/screens/task-form` | Создание, выбор исполнителей и проверка плана. | ScreenPanel, InputField, Button | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=142-5033) |
| `/screens/task-close` | Факт, подтверждающие файлы и результат отправки. | ScreenPanel, InputField, FileItem | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=290-14897) |
| `/screens/batch-status` | Смена статуса у выбранных задач одного сотрудника. | Modal, RadioLabel, TaskStatus | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=216-5413) |
| `/screens/notifications` | События по задачам, показателям и оценкам. | ScreenPanel, NotificationItem | См. карту экранов в prototype/figma.md |

