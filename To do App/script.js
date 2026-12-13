//Navigations
function showPage(pageId){
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
}

document.getElementById('alltasks').addEventListener('click', ()=>{
    showPage('homepage')
});

document.getElementById('calender').addEventListener('click', ()=>{
    showPage('calendarpage')
})

document.querySelectorAll('.cat').forEach((button)=>{
    button.addEventListener('click',()=>{
        const id=button.dataset.page;
        showPage(id);
    })
})

//Default screen: shown only when there are no categories and no tasks
function updateWelcome() {
    var isEmpty = !document.querySelector('.cat') && !document.querySelector('.task');
    document.getElementById('welcome').classList.toggle('hidden', !isEmpty);
    document.getElementById('buttons').classList.toggle('hidden', isEmpty);
    document.getElementById('tasklist').classList.toggle('hidden', isEmpty);
}
updateWelcome();

//Add category
document.getElementById('addcat').addEventListener('click', function () {
    var name = prompt('Category name?');
    if (!name || !name.trim()) return;
    name = name.trim();

    var slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'category';
    var pageId = slug + 'page';
    var counter = 2;
    while (document.getElementById(pageId)) {
        pageId = slug + counter + 'page';
        counter++;
    }

    var row = document.createElement('div');
    row.className = 'catrow';
    var catBtn = document.createElement('button');
    catBtn.className = 'cat';
    catBtn.textContent = name;
    catBtn.setAttribute('data-page', pageId);
    var deleteBtn = document.createElement('span');
    deleteBtn.className = 'delcat';
    deleteBtn.title = 'Delete category';
    deleteBtn.textContent = '\u00d7';
    row.appendChild(catBtn);
    row.appendChild(deleteBtn);
    document.getElementById('sidemain').appendChild(row);

    var section = document.createElement('section');
    section.id = pageId;
    section.className = 'page hidden';
    section.innerHTML = '<div class="page-content"><div class="pageheading"><h2></h2><span class="addtask" title="Add task">+</span></div><div class="pagelist"></div></div>';
    section.querySelector('h2').textContent = name;
    document.body.appendChild(section);

    showPage(pageId);
    updateWelcome();
});

//Open a category page, or delete a category
document.getElementById('sidemain').addEventListener('click', function (event) {
    if (event.target.classList.contains('delcat')) {
        deleteCategory(event.target);
    } else if (event.target.classList.contains('cat')) {
        showPage(event.target.dataset.page);
    }
});

function deleteCategory(deleteBtn) {
    var row = deleteBtn.parentElement;
    var catBtn = row.querySelector('.cat');
    var page = document.getElementById(catBtn.dataset.page);
    if (!confirm('Delete "' + catBtn.textContent.trim() + '" category?')) return;
    var wasVisible = page && !page.classList.contains('hidden');
    if (page) {
        page.querySelectorAll('.task').forEach(function (task) {
            var syncTask = getSyncTask(task);
            if (syncTask) syncTask.remove();
        });
    }
    row.remove();
    if (page) page.remove();
    if (wasVisible) showPage('homepage');
    updateWelcome();
    updateCalendarMarks();
}

//Add a task
function createTask(name, date) {
    var task = document.createElement('div');
    task.className = 'task enter';
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    var nameEl = document.createElement('p');
    nameEl.className = 'taskname';
    nameEl.textContent = name;
    var dateEl = document.createElement('p');
    dateEl.className = 'taskdate';
    dateEl.textContent = date;
    task.appendChild(checkbox);
    task.appendChild(nameEl);
    task.appendChild(dateEl);
    return task;
}

//A task added in a category also appears in All Tasks; link the two copies
var syncCounter = 0;
function getSyncTask(task) {
    if (!task || !task.dataset.syncId) return null;
    var copies = document.querySelectorAll('.task[data-sync-id="' + task.dataset.syncId + '"]');
    for (var i = 0; i < copies.length; i++) {
        if (copies[i] !== task) return copies[i];
    }
    return null;
}

document.addEventListener('click', function (event) {
    if (!event.target.classList.contains('addtask')) return;
    var page = event.target.closest('.page');
    var list = page.id === 'homepage' ? document.getElementById('pendings') : page.querySelector('.pagelist');
    var name = prompt('Task name?');
    if (!name || !name.trim()) return;
    var now = new Date();
    var todayText = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    var date = prompt('Task date (YYYY-MM-DD)?', todayText);
    if (date === null) return;
    var taskName = name.trim();
    var taskDate = date.trim() || todayText;
    var task = createTask(taskName, taskDate);
    list.appendChild(task);
    if (page.id !== 'homepage') {
        syncCounter++;
        task.dataset.syncId = syncCounter;
        var allTasksCopy = createTask(taskName, taskDate);
        allTasksCopy.dataset.syncId = syncCounter;
        document.getElementById('pendings').appendChild(allTasksCopy);
    }
    updateWelcome();
    updateCalendarMarks();
});

//Filters: Completed / Pending / Overdue. (click again to show all)
var activeFilter = null;
document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
        activeFilter = activeFilter === btn.dataset.filter ? null : btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(function (b) {
            b.classList.toggle('active', b.dataset.filter === activeFilter);
        });
        document.querySelectorAll('[data-group]').forEach(function (group) {
            group.classList.toggle('hidden', activeFilter !== null && group.dataset.group !== activeFilter);
        });
    });
});

//Complete a task: move it to Completed (unticking moves it back to Pending)
document.querySelectorAll('.task-checkbox:checked').forEach(function (checkbox) {
    checkbox.closest('.task').classList.add('done');
});

document.addEventListener('change', function (event) {
    if (!event.target.classList.contains('task-checkbox')) return;
    var checkbox = event.target;
    var task = checkbox.closest('.task');
    if (checkbox.checked) {
        task.classList.add('completing');
        setTimeout(function () {
            task.classList.remove('completing');
            if (!checkbox.checked) return;
            task.classList.add('done');
            if (task.closest('#homepage')) {
                document.querySelector('[data-group="completed"]').appendChild(task);
            }
            var syncTask = getSyncTask(task);
            if (syncTask) {
                syncTask.querySelector('.task-checkbox').checked = true;
                syncTask.classList.add('done');
                if (syncTask.closest('#homepage')) {
                    document.querySelector('[data-group="completed"]').appendChild(syncTask);
                }
            }
        }, 500);
    } else {
        task.classList.remove('done', 'completing');
        if (task.closest('#homepage')) {
            document.querySelector('[data-group="pending"]').appendChild(task);
        }
        var syncTask = getSyncTask(task);
        if (syncTask) {
            syncTask.querySelector('.task-checkbox').checked = false;
            syncTask.classList.remove('done', 'completing');
            if (syncTask.closest('#homepage')) {
                document.querySelector('[data-group="pending"]').appendChild(syncTask);
            }
        }
    }
});

//Calendar marks: a small label in a day cell showing the category of each task due that day
function getTaskCategory(task) {
    var page = task.closest('.page');
    if (page && page.id !== 'homepage') {
        var heading = page.querySelector('.pageheading h2');
        return heading ? heading.textContent.trim() : '';
    }
    var syncTask = getSyncTask(task);
    if (syncTask) {
        var syncPage = syncTask.closest('.page');
        if (syncPage && syncPage.id !== 'homepage') {
            var syncHeading = syncPage.querySelector('.pageheading h2');
            if (syncHeading) return syncHeading.textContent.trim();
        }
    }
    return 'All Tasks';
}

function updateCalendarMarks() {
    document.querySelectorAll('.daymark').forEach(function (mark) {
        mark.remove();
    });
    var cellsByDate = {};
    document.querySelectorAll('.day[data-date]').forEach(function (cell) {
        cellsByDate[cell.dataset.date] = cell;
    });
    var shown = {};
    document.querySelectorAll('.task').forEach(function (task) {
        var dateEl = task.querySelector('.taskdate');
        if (!dateEl) return;
        var taskDate = dateEl.textContent.trim();
        var cell = cellsByDate[taskDate];
        if (!cell) return;
        var categoryName = getTaskCategory(task);
        if (!categoryName) return;
        var key = taskDate + '|' + categoryName;
        if (shown[key]) return;
        shown[key] = true;
        var mark = document.createElement('div');
        mark.className = 'daymark';
        mark.textContent = categoryName;
        cell.appendChild(mark);
    });
}

// Fill the calendar with the current month's days
var today = new Date();
var totalDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
var firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
var daysContainer = document.getElementById('days');

document.getElementById('calendar-title').textContent =
    today.toLocaleString('default', { month: 'long' }) + ' ' + today.getFullYear();

for (var i = 0; i < firstDay; i++) {
    var emptyDay = document.createElement('div');
    emptyDay.className = 'day';
    daysContainer.appendChild(emptyDay);
}

for (var day = 1; day <= totalDays; day++) {
    var dayDiv = document.createElement('div');
    dayDiv.className = 'day';
    dayDiv.textContent = day;
    dayDiv.dataset.date = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
    if (day === today.getDate()) {
        dayDiv.classList.add('today');
    }
    daysContainer.appendChild(dayDiv);
}

updateCalendarMarks();