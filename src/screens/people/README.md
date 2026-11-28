## Десктопные экраны

Значения на экранах демонстрационные. Состояние для проверки выбирается на странице `/` или параметром `?state=`. Полный список вариантов находится в `index.tsx` рядом с этим файлом.

| Маршрут | Композиция | Основа | Макет |
| --- | --- | --- | --- |
| `/screens/team` | Список сотрудников и подчинённых с краткой матрицей. | EmployeeCard, EmployeeHeader, KpiCard, Switcher | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=107-4496) |
| `/screens/employee-matrix` | Матрица подчинённого с KPI и SMART-задачами. | MatrixRow, ResultBanner, TaskRow | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=83-729) |
| `/screens/my-matrix` | Своя матрица сотрудника. | MatrixRow, ResultBanner, TaskRow | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=228-6050) |
| `/screens/indicator-card` | Значения показателя, шкала и журнал загрузки. | KpiStatus, ScaleChart, ScreenPanel | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=276-21933) |
| `/screens/assessment` | Оценка за месяц и комментарий руководителя. | Modal, RadioLabel, Toast | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=234-7169) |
| `/screens/period-picker` | Выбор периода в контексте матрицы. | Datepicker, IconButton | [Figma](https://www.figma.com/design/g7J26Px38QrCpxkS043gXB/?node-id=238-7803) |

