// ===============================
// SINGLETON PATTERN
// ===============================

class UniversitySettings {

    constructor() {

        if (UniversitySettings.instance) {
            return UniversitySettings.instance;
        }

        const defaults = {
            universityName: "IITU",
            academicYear: "2026–2027",
            faculty: "Artificial Intelligence, Cybersecurity and Telecommunications",
            language: "en",
            semester: 1
        };

        let saved = {};

        try {
            saved = JSON.parse(
                localStorage.getItem("universitySettings")
            ) || {};
        } catch (error) {
            console.error(error);
        }

        this.settings = {
            ...defaults,
            ...saved
        };

        UniversitySettings.instance = this;
    }

    static getInstance() {

        if (!UniversitySettings.instance) {
            UniversitySettings.instance =
                new UniversitySettings();
        }

        return UniversitySettings.instance;
    }

    getSettings() {
        return { ...this.settings };
    }

    updateSettings(newSettings) {

        this.settings = {
            ...this.settings,
            ...newSettings
        };

        localStorage.setItem(
            "universitySettings",
            JSON.stringify(this.settings)
        );
    }
}


// Get the Singleton instance
const university = UniversitySettings.getInstance();


// ===============================
// TRANSLATIONS
// ===============================

const translations = {

    en: {
        workspace: "WORKSPACE",
        dashboard: "Dashboard",
        settings: "University Settings",
        students: "Student Module",
        teachers: "Teacher Module",
        singleton: "Singleton Test",
        online: "System Online",
        management: "UNIVERSITY MANAGEMENT",

        welcome: "WELCOME TO UNIPORTAL",
        welcomeTitle: "University Management System",
        welcomeDescription: "Manage university information, students and teachers in one place.",

        university: "University",
        academicYear: "Academic Year",
        semester: "Semester",
        totalStudents: "Total Students",
        overview: "University Overview",
        faculty: "Faculty",
        language: "Interface Language",

        settingsDescription: "Manage university information.",
        universityName: "University Name",
        save: "Save Settings",
        saved: "Settings saved successfully!",

        studentManagement: "Student Management",
        studentDescription: "Add and manage university students.",
        addStudent: "Add New Student",
        firstName: "First Name",
        lastName: "Last Name",
        group: "Group",
        specialty: "Specialty",
        studentList: "Student List",
        number: "#",
        action: "Action",
        delete: "Delete",
        noStudents: "No students added yet.",
        studentAdded: "Student added successfully!",
        studentDeleted: "Student deleted successfully!",

        teacherTitle: "Teacher Module",
        teacherDescription: "Teacher workspace and university information.",

        singletonTitle: "Singleton Pattern Test",
        singletonDescription: "Singleton ensures that a class has only one instance.",
        runTest: "Run Singleton Test",
        pressTest: "Press the button to start the test.",
        testSuccess: "SUCCESS! Both objects refer to the same instance.",
        testError: "ERROR! Different objects were created.",
        fillFields: "Please fill in all fields."
    },

    ru: {
        workspace: "РАБОЧАЯ ОБЛАСТЬ",
        dashboard: "Главная",
        settings: "Настройки университета",
        students: "Модуль студентов",
        teachers: "Модуль преподавателей",
        singleton: "Тест Singleton",
        online: "Система онлайн",
        management: "УПРАВЛЕНИЕ УНИВЕРСИТЕТОМ",

        welcome: "ДОБРО ПОЖАЛОВАТЬ В UNIPORTAL",
        welcomeTitle: "Система управления университетом",
        welcomeDescription: "Управляйте информацией университета, студентами и преподавателями.",

        university: "Университет",
        academicYear: "Учебный год",
        semester: "Семестр",
        totalStudents: "Всего студентов",
        overview: "Информация об университете",
        faculty: "Факультет",
        language: "Язык интерфейса",

        settingsDescription: "Управление информацией университета.",
        universityName: "Название университета",
        save: "Сохранить настройки",
        saved: "Настройки успешно сохранены!",

        studentManagement: "Управление студентами",
        studentDescription: "Добавление и управление студентами университета.",
        addStudent: "Добавить студента",
        firstName: "Имя",
        lastName: "Фамилия",
        group: "Группа",
        specialty: "Специальность",
        studentList: "Список студентов",
        number: "№",
        action: "Действие",
        delete: "Удалить",
        noStudents: "Студенты пока не добавлены.",
        studentAdded: "Студент успешно добавлен!",
        studentDeleted: "Студент успешно удалён!",

        teacherTitle: "Модуль преподавателей",
        teacherDescription: "Рабочее пространство преподавателей и информация университета.",

        singletonTitle: "Проверка паттерна Singleton",
        singletonDescription: "Singleton гарантирует создание только одного экземпляра класса.",
        runTest: "Запустить тест Singleton",
        pressTest: "Нажмите кнопку для начала проверки.",
        testSuccess: "УСПЕХ! Оба объекта используют один экземпляр.",
        testError: "ОШИБКА! Были созданы разные объекты.",
        fillFields: "Пожалуйста, заполните все поля."
    },

    kz: {
        workspace: "ЖҰМЫС АЙМАҒЫ",
        dashboard: "Басты бет",
        settings: "Университет баптаулары",
        students: "Студенттер модулі",
        teachers: "Оқытушылар модулі",
        singleton: "Singleton тесті",
        online: "Жүйе онлайн",
        management: "УНИВЕРСИТЕТТІ БАСҚАРУ",

        welcome: "UNIPORTAL ЖҮЙЕСІНЕ ҚОШ КЕЛДІҢІЗ",
        welcomeTitle: "Университетті басқару жүйесі",
        welcomeDescription: "Университет, студенттер және оқытушылар туралы ақпаратты басқарыңыз.",

        university: "Университет",
        academicYear: "Оқу жылы",
        semester: "Семестр",
        totalStudents: "Студенттер саны",
        overview: "Университет туралы ақпарат",
        faculty: "Факультет",
        language: "Интерфейс тілі",

        settingsDescription: "Университет ақпаратын басқару.",
        universityName: "Университет атауы",
        save: "Баптауларды сақтау",
        saved: "Баптаулар сәтті сақталды!",

        studentManagement: "Студенттерді басқару",
        studentDescription: "Университет студенттерін қосу және басқару.",
        addStudent: "Студент қосу",
        firstName: "Аты",
        lastName: "Тегі",
        group: "Топ",
        specialty: "Мамандық",
        studentList: "Студенттер тізімі",
        number: "№",
        action: "Әрекет",
        delete: "Жою",
        noStudents: "Әзірге студенттер қосылмаған.",
        studentAdded: "Студент сәтті қосылды!",
        studentDeleted: "Студент сәтті жойылды!",

        teacherTitle: "Оқытушылар модулі",
        teacherDescription: "Оқытушылар бөлімі және университет туралы ақпарат.",

        singletonTitle: "Singleton паттернін тексеру",
        singletonDescription: "Singleton класс үшін тек бір объект құрылуын қамтамасыз етеді.",
        runTest: "Singleton тестін іске қосу",
        pressTest: "Тексеруді бастау үшін батырманы басыңыз.",
        testSuccess: "СӘТТІ! Екі объект те бір экземплярды қолданады.",
        testError: "ҚАТЕ! Әртүрлі объектілер құрылды.",
        fillFields: "Барлық өрістерді толтырыңыз."
    }
};


// ===============================
// LANGUAGE SYSTEM
// ===============================

function changeLanguage(language) {

    const dictionary = translations[language] || translations.en;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });

    university.updateSettings({
        language: language
    });

    updateDashboard();
    renderStudents();
    updateTeacher();
}


// ===============================
// NAVIGATION
// ===============================

const pageTitles = {
    dashboard: {
        en: "Dashboard",
        ru: "Главная",
        kz: "Басты бет"
    },

    settings: {
        en: "University Settings",
        ru: "Настройки университета",
        kz: "Университет баптаулары"
    },

    student: {
        en: "Student Module",
        ru: "Модуль студентов",
        kz: "Студенттер модулі"
    },

    teacher: {
        en: "Teacher Module",
        ru: "Модуль преподавателей",
        kz: "Оқытушылар модулі"
    },

    singleton: {
        en: "Singleton Test",
        ru: "Тест Singleton",
        kz: "Singleton тесті"
    }
};


function showPage(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    const button = document.querySelector(
        `[data-page="${pageName}"]`
    );

    if (button) {
        button.classList.add("active");
    }

    const language = university.getSettings().language;

    document.getElementById("pageTitle").textContent =
        pageTitles[pageName][language] || pageTitles[pageName].en;

    if (pageName === "settings") {
        loadSettings();
    }

    updateDashboard();
}


// ===============================
// DASHBOARD
// ===============================

function updateDashboard() {

    const data = university.getSettings();

    document.getElementById("dashUniversity").textContent =
        data.universityName;

    document.getElementById("dashYear").textContent =
        data.academicYear;

    document.getElementById("dashSemester").textContent =
        data.semester;

    document.getElementById("dashFaculty").textContent =
        data.faculty;

    document.getElementById("overviewYear").textContent =
        data.academicYear;

    document.getElementById("overviewSemester").textContent =
        data.semester;

    document.getElementById("dashLanguage").textContent =
        data.language.toUpperCase();

    document.getElementById("dashStudents").textContent =
        students.length;
}


// ===============================
// UNIVERSITY SETTINGS
// ===============================

function loadSettings() {

    const data = university.getSettings();

    document.getElementById("universityName").value =
        data.universityName;

    document.getElementById("academicYear").value =
        data.academicYear;

    document.getElementById("faculty").value =
        data.faculty;

    document.getElementById("language").value =
        data.language;

    document.getElementById("semester").value =
        data.semester;
}


function saveSettings() {

    const universityName =
        document.getElementById("universityName").value.trim();

    const academicYear =
        document.getElementById("academicYear").value.trim();

    const faculty =
        document.getElementById("faculty").value.trim();

    const language =
        document.getElementById("language").value;

    const semester =
        Number(document.getElementById("semester").value);

    if (!universityName || !academicYear || !faculty) {

        alert(translations[language].fillFields);
        return;
    }

    university.updateSettings({
        universityName,
        academicYear,
        faculty,
        language,
        semester
    });

    changeLanguage(language);
    updateDashboard();

    document.getElementById("saveMessage").textContent =
        translations[language].saved;
}


// ===============================
// STUDENT MODULE
// ===============================

let students = [];

try {
    students = JSON.parse(
        localStorage.getItem("universityStudents")
    ) || [];
} catch (error) {
    students = [];
}


function saveStudents() {

    localStorage.setItem(
        "universityStudents",
        JSON.stringify(students)
    );
}


document.getElementById("studentForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const firstName =
            document.getElementById("firstName").value.trim();

        const lastName =
            document.getElementById("lastName").value.trim();

        const group =
            document.getElementById("studentGroup").value.trim();

        const specialty =
            document.getElementById("specialty").value.trim();

        if (!firstName || !lastName || !group || !specialty) {
            return;
        }

        const student = {
            id: Date.now(),
            firstName,
            lastName,
            group,
            specialty
        };

        students.push(student);

        saveStudents();
        renderStudents();
        updateDashboard();

        const language = university.getSettings().language;

        document.getElementById("studentMessage").textContent =
            translations[language].studentAdded;

        this.reset();
    }
);


// Display students in the table
function renderStudents() {

    const table = document.getElementById("studentTable");

    const emptyMessage = document.getElementById("emptyStudents");

    const language = university.getSettings().language;

    table.innerHTML = "";

    emptyMessage.style.display =
        students.length === 0 ? "block" : "none";

    students.forEach((student, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            student.firstName,
            student.lastName,
            student.group,
            student.specialty
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent =
            translations[language].delete;

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);
    });

    updateDashboard();
}


// Delete student
function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    saveStudents();
    renderStudents();

    const language = university.getSettings().language;

    document.getElementById("studentMessage").textContent =
        translations[language].studentDeleted;
}


// ===============================
// TEACHER MODULE
// ===============================

function updateTeacher() {

    const data = university.getSettings();

    const container = document.getElementById("teacherInfo");

    const language = university.getSettings().language;

    const labels = {
        en: ["University", "Academic Year", "Faculty", "Semester"],
        ru: ["Университет", "Учебный год", "Факультет", "Семестр"],
        kz: ["Университет", "Оқу жылы", "Факультет", "Семестр"]
    };

    const values = [
        data.universityName,
        data.academicYear,
        data.faculty,
        data.semester
    ];

    container.innerHTML = "";

    values.forEach((value, index) => {

        const div = document.createElement("div");

        div.className = "info-item";

        div.textContent = labels[language][index] + ": " + value;

        container.appendChild(div);
    });
}


// ===============================
// SINGLETON TEST
// ===============================

function testSingleton() {

    const object1 = UniversitySettings.getInstance();

    const object2 = UniversitySettings.getInstance();

    const result = object1 === object2;

    const language = university.getSettings().language;

    const output = document.getElementById("testResult");

    output.textContent = result
        ? translations[language].testSuccess
        : translations[language].testError;

    output.style.color = result ? "#26966a" : "#d34f49";
}


// ===============================
// EVENT LISTENERS
// ===============================

document.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });
});


document.getElementById("saveSettings").addEventListener(
    "click",
    saveSettings
);


document.getElementById("language").addEventListener(
    "change",
    function() {

        changeLanguage(this.value);

    }
);


document.getElementById("runTest").addEventListener(
    "click",
    testSingleton
);


// ===============================
// START APPLICATION
// ===============================

function initializeApplication() {

    const language = university.getSettings().language;

    document.getElementById("language").value = language;

    changeLanguage(language);

    loadSettings();

    renderStudents();

    updateTeacher();

    updateDashboard();
}

initializeApplication();