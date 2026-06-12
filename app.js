let students = [];

// تحميل كل الملفات
async function loadAll() {
    const files = [
        "data/results3.csv",
        "data/results4.csv",
        "data/results5.csv",
        "data/results6.csv"
    ];

    for (let file of files) {
        let res = await fetch(file);
        let text = await res.text();
        parseCSV(text);
    }

    console.log("Loaded:", students.length);
}

// تحويل CSV + تنظيف
function parseCSV(text) {
    let rows = text.split("\n");

    for (let i = 1; i < rows.length; i++) {
        let row = rows[i].trim();
        if (!row) continue;

        let cols = row.split(",");

        if (cols.length < 6) continue;

        students.push({
            name: cols[1]?.trim(),
            seat: cols[2]?.trim(),
            arabic: fix(cols[3]),
            math: fix(cols[4]),
            english: fix(cols[5]),
            science: fix(cols[6]),
            social: fix(cols[7]),
            ict: fix(cols[8]),
            religion: fix(cols[9])
        });
    }
}

// تحويل الغياب "غ"
function fix(v){
    if(!v) return "-";
    if(v.trim() === "غ") return "غياب";
    return v;
}

// البحث
function search(){
    let val = document.getElementById("searchInput").value.trim();

    let s = students.find(x =>
        x.name?.includes(val) || x.seat == val
    );

    let out = document.getElementById("output");

    if(!s){
        out.innerHTML = "<h3>لا توجد نتيجة</h3>";
        return;
    }

    out.innerHTML = `
        <h2>${s.name}</h2>
        <table>
            <tr><th>المادة</th><th>الدرجة</th></tr>
            <tr><td>العربي</td><td>${s.arabic}</td></tr>
            <tr><td>الرياضيات</td><td>${s.math}</td></tr>
            <tr><td>الإنجليزي</td><td>${s.english}</td></tr>
            <tr><td>العلوم</td><td>${s.science || '-'}</td></tr>
            <tr><td>الدراسات</td><td>${s.social || '-'}</td></tr>
            <tr><td>ICT</td><td>${s.ict || '-'}</td></tr>
            <tr><td>الدينية</td><td>${s.religion}</td></tr>
        </table>
    `;
}

loadAll();