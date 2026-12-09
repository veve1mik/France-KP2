async function showProgram() {
    const status = document.getElementById('status');
    try {
        const program = await readData('program');
        const student = program.student;
        document.getElementById('program').innerHTML = `
            <h2>Образовательная программа</h2>
            <h3>${program.title}</h3>
            <p>${program.university}<br>${program.faculty}<br>${program.degree}</p>
            <p>${program.description}</p>
            <p><a href="${program.url}">Сайт образовательной программы</a></p>`;
        document.getElementById('author').innerHTML = `
            <h2>Студент</h2>
            <img class="profile" src="${student.photo}" alt="${student.name}">
            <p><b>${student.name}</b><br><a href="mailto:${student.email}">${student.email}</a></p>
            <p><a href="${student.kr1}">КР1</a> | <a href="${student.kr2}">КР2</a></p>`;
        document.getElementById('team').innerHTML = `
            <h2>Команда программы</h2>
            <div id="people">${program.staff.map(person => `
                <article class="box">
                    <h3>${person.role}</h3>
                    <img class="profile" src="${person.photo}" alt="${person.name}">
                    <p><b>${person.name}</b><br><a href="mailto:${person.email}">${person.email}</a></p>
<!--                    <p><a href="${person.url}">Страница сотрудника ВШЭ</a></p>-->
                    <p><button onclick="location.href='${person.url}'">Страница сотрудника ВШЭ</button></p>
                </article>`).join('')}</div>
            <p>
            <a href="${program.office}">Учебный офис программы</a>
            </p>`;

        status.hidden = true;
    } catch (error) {
        status.textContent = 'Сведения не загрузились. Обновите страницу.';
    }
}

showProgram();
