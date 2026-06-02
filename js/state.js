
const schoolState = {
    schoolName: "Bright Future Public School",
    totalStudents: 1500,
    totalTeachers: 80,
    session: "2026-27"
};


function saveState() {
    localStorage.setItem(
        "schoolState",
        JSON.stringify(schoolState)
    );
}


function getState() {
    return JSON.parse(
        localStorage.getItem("schoolState")
    );
}

if (!localStorage.getItem("schoolState")) {
    saveState();
}
