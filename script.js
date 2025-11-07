const gradeMap = { P: 60, M: 80, D: 100 };

function getVal(id) {
  let v = document.getElementById(id).value.trim().toUpperCase();
  if (gradeMap[v]) return gradeMap[v];
  let num = parseFloat(v);
  return (!isNaN(num) && num >= 0 && num <= 100) ? num : null;
}

function avg(list) {
  let vals = list.map(id => getVal(id));
  if (vals.some(v => v === null)) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function calculateFirst() {
  const first = avg(["f1", "f2", "f3", "f4", "f5"]);
  const output = document.getElementById("outputFirst");
  
  if (first === null) {
    output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات بشكل صحيح";
    output.classList.remove("highlight");
    return;
  }
  
  const resFirst = (first / 100) * 35;
  output.innerHTML = `معدل السنة الأولى: <span style="color: #4d7fe3;">${resFirst.toFixed(2)}</span> / 35`;
  output.classList.add("highlight");
}

function calculateSecond() {
  const second = avg(["s1", "s2", "s3", "s4"]);
  const output = document.getElementById("outputSecond");
  
  if (second === null) {
    output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات بشكل صحيح";
    output.classList.remove("highlight");
    return;
  }
  
  const resSecond = (second / 100) * 35;
  output.innerHTML = `معدل السنة الثانية: <span style="color: #4d7fe3;">${resSecond.toFixed(2)}</span> / 35`;
  output.classList.add("highlight");
}

function calculateCommon() {
  const common = avg(["c1", "c2", "c3", "c4"]);
  const output = document.getElementById("outputCommon");
  
  if (common === null) {
    output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات بشكل صحيح";
    output.classList.remove("highlight");
    return;
  }
  
  const resCommon = (common / 100) * 30;
  output.innerHTML = `معدل المواد المشتركة: <span style="color: #4d7fe3;">${resCommon.toFixed(2)}</span> / 30`;
  output.classList.add("highlight");
}

// تغيير الاقتباسات في شريط الأخبار
const quotes = [
  "🌟 النجاح يبدأ بخطوة صغيرة! استمر في السعي نحو التميز! 🚀",
  "💡 العلم هو أقوى سلاح يمكنك استخدامه لتغيير العالم! 📚",
  "🔥 لا تستسلم، فالفشل مجرد فرصة للبداية من جديد! 💪",
  "🌈 اجعل اليوم أفضل من الأمس وغدًا أفضل من اليوم! 🌟",
  "🚀 الطموح هو الوقود الذي يدفعك نحو القمة! 🌟",
  "📖 الاستثمار في المعرفة يدفع أفضل الفوائد! 💡"
];

let quoteIndex = 0;
const newsBar = document.querySelector('.news-bar span');

if (newsBar) {
  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    newsBar.style.opacity = 0;
    
    setTimeout(() => {
      newsBar.textContent = quotes[quoteIndex];
      newsBar.style.opacity = 1;
    }, 500);
  }, 5000);
}

// إضافة تأثيرات إضافية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  // إضافة تأثيرات للبطاقات
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });
  
  // إضافة تأثيرات للحقول عند التركيز
  const inputs = document.querySelectorAll('.form-control');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });
});
