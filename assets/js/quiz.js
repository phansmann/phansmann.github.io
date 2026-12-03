// Self-assessment: checks multiple-choice answers in the browser. Nothing is stored or sent.
(function () {
  document.querySelectorAll('[data-quiz]').forEach(function (quiz) {
    var qs = Array.prototype.slice.call(quiz.querySelectorAll('fieldset.q'));
    var score = quiz.querySelector('.score');

    // Answer order is shuffled in the browser (Fisher-Yates), at page load and on "Start again",
    // so the position of an option says nothing about whether it is correct.
    function shuffle(q) {
      var opts = Array.prototype.slice.call(q.querySelectorAll('.opt'));
      var anchor = q.querySelector('.q-actions');
      for (var i = opts.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = opts[i]; opts[i] = opts[j]; opts[j] = t;
      }
      opts.forEach(function (o) { q.insertBefore(o, anchor); });
    }
    qs.forEach(shuffle);

    function update() {
      var done = qs.filter(function (q) { return q.dataset.result; });
      var right = done.filter(function (q) { return q.dataset.result === 'right'; });
      score.textContent = done.length ? right.length + ' of ' + done.length + ' checked answers correct (' + qs.length + ' questions).' : '';
    }

    function clear(q) {
      q.querySelectorAll('.opt').forEach(function (l) { l.classList.remove('is-right', 'is-wrong', 'is-missed'); });
      q.querySelectorAll('input').forEach(function (i) { i.disabled = false; });
      q.querySelector('.feedback').hidden = true;
      q.querySelector('[data-check]').textContent = 'Check';
      delete q.dataset.result;
    }

    qs.forEach(function (q) {
      var btn = q.querySelector('[data-check]');
      var fb = q.querySelector('.feedback');
      var verdict = q.querySelector('.verdict');
      btn.addEventListener('click', function () {
        if (q.dataset.result) { clear(q); q.querySelectorAll('input').forEach(function (i) { i.checked = false; }); update(); return; }
        var inputs = Array.prototype.slice.call(q.querySelectorAll('input'));
        if (!inputs.some(function (i) { return i.checked; })) {
          verdict.textContent = 'Select an answer first.'; fb.hidden = false; return;
        }
        var ok = true;
        inputs.forEach(function (i) {
          var good = i.hasAttribute('data-ok'), l = i.closest('.opt');
          if (i.checked && good) l.classList.add('is-right');
          else if (i.checked) { l.classList.add('is-wrong'); ok = false; }
          else if (good) { l.classList.add('is-missed'); ok = false; }
          i.disabled = true;
        });
        q.dataset.result = ok ? 'right' : 'wrong';
        verdict.textContent = ok ? 'Correct.' : 'Not quite. The correct answers are marked.';
        fb.hidden = false;
        btn.textContent = 'Try again';
        update();
      });
    });

    quiz.querySelector('[data-reset]').addEventListener('click', function () {
      qs.forEach(function (q) { clear(q); q.querySelectorAll('input').forEach(function (i) { i.checked = false; }); shuffle(q); });
      update();
      qs[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
