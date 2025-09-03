const year = 2025
const months = [
	'Январь',
	'Февраль',
	'Март',
	'Апрель',
	'Май',
	'Июнь',
	'Июль',
	'Август',
	'Сентябрь',
	'Октябрь',
	'Ноябрь',
	'Декабрь',
]

const daysOfWeek = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

//календарь
const calendarContainer = document.getElementById('calendar')

months.forEach((month, index) => {
	const firstDay = new Date(year, index, 1).getDay()
	const lastDate = new Date(year, index + 1, 0).getDate()

	//месяц
	const monthDiv = document.createElement('div')
	monthDiv.className =
		'month bg-white rounded-2xl shadow-xl p-4 transition transform hover:scale-105 hover:shadow-9xl hover:bg-blue-500'

	//заголовок
	const title = document.createElement('h2')
	title.className = 'hover:text-white text-2xl font-bold text-center mb-4'
	title.textContent = month
	monthDiv.appendChild(title)

	//недели
	const daysRow = document.createElement('div')
	daysRow.className = 'grid grid-cols-7 text-center font-semibold mb-2'
	daysOfWeek.forEach(day => {
		const d = document.createElement('div')
		d.textContent = day
		daysRow.appendChild(d)
	})
	monthDiv.appendChild(daysRow)

	//дни
	const grid = document.createElement('div')
	grid.className = 'hover:text-white grid grid-cols-7 gap-2 text-center'

	let emptyCells = (firstDay + 6) % 7
	for (let i = 0; i < emptyCells; i++) {
		grid.appendChild(document.createElement('div'))
	}

	//ччч
	for (let day = 1; day <= lastDate; day++) {
		const cell = document.createElement('div')
		cell.textContent = day
		cell.className =
			'p-2 rounded-lg hover:bg-indigo-200 transition cursor-pointer hover:bg-yellow-500'
		grid.appendChild(cell)
	}

	monthDiv.appendChild(grid)
	calendarContainer.appendChild(monthDiv)
})

//промпт
function findDate() {
	let input = prompt('Введите дату в формате: ДД.ММ (например, 14.02):')

	if (!input) {
		alert('Вы ничего не ввели!')
		return
	}

	const parts = input.split('.')
	if (parts.length !== 2) {
		alert('Неверный формат. Попробуйте снова (ДД.ММ)')
		return
	}

	const day = parseInt(parts[0])
	const month = parseInt(parts[1])

	//проверка
	if (isNaN(day) || isNaN(month) || month < 1 || month > 12) {
		alert('Ошибка: введите дату!')
		return
	}

	const lastDay = new Date(year, month, 0).getDate()
	if (day < 1 || day > lastDay) {
		alert('Такого дня нет в этом месяце!')
		return
	}

	//д неделии
	const date = new Date(year, month - 1, day)
	const weekdayIndex = date.getDay()
	const weekdays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']

	//свич кейс
	let message = ''
	switch (weekdayIndex) {
		case 0:
			message = 'Воскресенье'
			break
		case 1:
			message = 'Понедельник'
			break
		case 2:
			message = 'Вторник'
			break
		case 3:
			message = 'Среда'
			break
		case 4:
			message = 'Четверг'
			break
		case 5:
			message = 'Пятница'
			break
		case 6:
			message = 'Суббота'
			break
		default:
			message = 'Неизвестный день'
	}

	alert(`📅 Дата: ${day} ${months[month - 1]} ${year}\nДень недели: ${message}`)
}
