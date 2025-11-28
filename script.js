/* script.js */

/* goBack used by Previous Page buttons */
function goBack(){
  if(window.history.length > 1) window.history.back();
  else window.location.href = 'index.html';
}

/* Quiz handlers */
function calculateScore(){
  const total = 3;
  let score = 0;
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');
  if(!q1 || !q2 || !q3){
    alert('Please answer all questions before submitting.');
    return;
  }
  score += Number(q1.value) + Number(q2.value) + Number(q3.value);
  const res = document.getElementById('quizResult');
  res.style.display = 'block';
  res.innerHTML = `Your Score: ${score} / ${total} — ${Math.round((score/total)*100)}%`;
}

/* Reset quiz */
function resetQuiz(){
  const form = document.getElementById('quizForm');
  if(form) form.reset();
  const res = document.getElementById('quizResult');
  if(res) { res.style.display='none'; res.innerHTML=''; }
}

/* Small enhancement: highlight current nav link */
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop();
  const links = document.querySelectorAll('.nav-link');
  links.forEach(a => {
    const href = a.getAttribute('href');
    if(href === path || (href === 'index.html' && (path === '' || path === 'index.html'))) {
      a.classList.add('active');
    }
  });
});
