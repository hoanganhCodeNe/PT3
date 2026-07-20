// Quiz Result Component for ISTQB CTFL SPA App (Bright & Dark Mode Ready)

let currentFilter = 'all'; // 'all' | 'correct' | 'incorrect' | 'flagged'

export function renderQuizResult(container, result, onRestart) {
  const percentage = Math.round((result.score / result.total) * 100);
  const isPassed = result.score >= Math.ceil(result.total * 0.65); // PASS >= 65%

  container.innerHTML = `
    <div class="max-w-5xl mx-auto px-4 py-8 animate-fade-in space-y-8">
      
      <!-- Summary Result Card -->
      <div class="p-8 md:p-10 rounded-3xl ${isPassed ? 'bg-gradient-to-br from-emerald-600 via-teal-700 to-indigo-800 text-white shadow-xl' : 'bg-gradient-to-br from-rose-600 via-rose-700 to-slate-900 text-white shadow-xl'} relative overflow-hidden text-center space-y-6">
        
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 text-4xl shadow-lg">
          <i class="fas ${isPassed ? 'fa-trophy text-amber-300' : 'fa-circle-xmark text-white'}"></i>
        </div>

        <div>
          <div class="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-md border border-white/30">
            ${isPassed ? 'ĐẠT YÊU CẦU (PASS)' : 'CHƯA ĐẠT (FAIL)'}
          </div>
          <h2 class="text-3xl md:text-4xl font-extrabold text-white mt-3">
            ${isPassed ? 'Chúc Mừng! Bạn Đã Vượt Qua Bài Thi!' : 'Rất Tiếc! Hãy Ôn Lại Lý Thuyết Và Thử Lại!'}
          </h2>
          <p class="text-indigo-100 text-sm md:text-base mt-2">
            ${result.chapterName} • Standard PASS: 65% (từ 26/40 câu)
          </p>
        </div>

        <!-- Score Breakdown Stats Grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/20 max-w-3xl mx-auto">
          <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <div class="text-xs text-indigo-100 font-semibold">Điểm số</div>
            <div class="text-2xl font-extrabold text-white mt-1">${result.score} / ${result.total}</div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <div class="text-xs text-indigo-100 font-semibold">Tỷ lệ chính xác</div>
            <div class="text-2xl font-extrabold text-white mt-1">${percentage}%</div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <div class="text-xs text-indigo-100 font-semibold">Thời gian làm</div>
            <div class="text-2xl font-extrabold text-white mt-1">${formatDuration(result.timeSpentSeconds)}</div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <div class="text-xs text-indigo-100 font-semibold">Số câu bỏ trống</div>
            <div class="text-2xl font-extrabold text-white mt-1">
              ${result.total - Object.keys(result.userAnswers).length}
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button id="btn-retake-quiz" class="px-6 py-3 rounded-xl bg-white text-indigo-900 hover:bg-slate-100 font-extrabold shadow-lg transition-all flex items-center gap-2">
            <i class="fas fa-rotate-right"></i>
            <span>Làm Lại Bài Thi Này</span>
          </button>

          <button id="btn-goto-dashboard" class="px-6 py-3 rounded-xl bg-slate-900/40 hover:bg-slate-900/60 text-white font-bold border border-white/30 transition-all flex items-center gap-2">
            <i class="fas fa-chart-pie"></i>
            <span>Xem Bảng Tiến Độ</span>
          </button>
        </div>

      </div>

      <!-- Review Section Header & Filter Tabs -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <h3 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fas fa-list-check text-indigo-600 dark:text-indigo-400"></i>
          Chi Tiết Đáp Án & Giải Thích Lí Do
        </h3>

        <div class="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          <button data-filter="all" class="res-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${currentFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}">
            Tất cả (${result.questions.length})
          </button>

          <button data-filter="correct" class="res-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${currentFilter === 'correct' ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}">
            Đúng (${result.score})
          </button>

          <button data-filter="incorrect" class="res-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${currentFilter === 'incorrect' ? 'bg-rose-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}">
            Sai / Bỏ qua (${result.total - result.score})
          </button>

          <button data-filter="flagged" class="res-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${currentFilter === 'flagged' ? 'bg-amber-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}">
            Đánh dấu (${Object.keys(result.flagged || {}).filter(k => result.flagged[k]).length})
          </button>
        </div>
      </div>

      <!-- Question Review List -->
      <div class="space-y-6">
        ${renderReviewQuestions(result)}
      </div>

    </div>
  `;

  // Attach Listeners
  const retakeBtn = document.getElementById('btn-retake-quiz');
  if (retakeBtn) {
    retakeBtn.onclick = onRestart;
  }

  const dashBtn = document.getElementById('btn-goto-dashboard');
  if (dashBtn) {
    dashBtn.onclick = () => {
      const event = new CustomEvent('navigate', { detail: 'dashboard' });
      window.dispatchEvent(event);
    };
  }

  container.querySelectorAll('.res-filter-btn').forEach(btn => {
    btn.onclick = () => {
      currentFilter = btn.getAttribute('data-filter');
      renderQuizResult(container, result, onRestart);
    };
  });
}

function renderReviewQuestions(result) {
  const filteredQ = result.questions.filter((q) => {
    const userAns = result.userAnswers[q.id];
    const isCorrect = userAns === q.answer;
    const isFlagged = !!(result.flagged && result.flagged[q.id]);

    if (currentFilter === 'correct') return isCorrect;
    if (currentFilter === 'incorrect') return !isCorrect;
    if (currentFilter === 'flagged') return isFlagged;
    return true;
  });

  if (filteredQ.length === 0) {
    return `<div class="text-center py-12 text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">Không có câu hỏi nào theo bộ lọc này.</div>`;
  }

  return filteredQ.map((q) => {
    const origIndex = result.questions.findIndex(item => item.id === q.id) + 1;
    const userAns = result.userAnswers[q.id];
    const isCorrect = userAns === q.answer;
    const isAnswered = userAns !== undefined;

    return `
      <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border ${isCorrect ? 'border-emerald-300 dark:border-emerald-500/30' : 'border-rose-300 dark:border-rose-500/30'} space-y-4 shadow-sm">
        
        <!-- Header -->
        <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div class="flex items-center space-x-3">
            <span class="w-8 h-8 rounded-xl ${isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'} flex items-center justify-center font-extrabold text-sm shadow-md">
              ${origIndex}
            </span>
            <span class="text-xs font-bold px-2.5 py-1 rounded-lg ${isCorrect ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/20' : 'bg-rose-100 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-500/20'}">
              ${isCorrect ? 'ĐÚNG' : isAnswered ? 'SAI' : 'CHƯA TRẢ LỜI'}
            </span>
          </div>

          <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${q.chapterName || 'ISTQB'}</span>
        </div>

        <!-- Stem -->
        <h4 class="text-base md:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">${q.question}</h4>

        <!-- Options Review -->
        <div class="space-y-2.5 pt-1">
          ${q.options.map((opt, optIdx) => {
            const optLetter = String.fromCharCode(65 + optIdx);
            const isUserChoice = userAns === optIdx;
            const isCorrectAnswer = q.answer === optIdx;

            let optClass = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300';
            let iconMarkup = '';

            if (isCorrectAnswer) {
              optClass = 'bg-emerald-50 dark:bg-emerald-500/20 border-emerald-400 dark:border-emerald-500/50 text-emerald-950 dark:text-emerald-200 font-bold';
              iconMarkup = '<i class="fas fa-circle-check text-emerald-600 dark:text-emerald-400 text-lg ml-auto"></i>';
            } else if (isUserChoice && !isCorrectAnswer) {
              optClass = 'bg-rose-50 dark:bg-rose-500/20 border-rose-400 dark:border-rose-500/50 text-rose-950 dark:text-rose-200 font-bold';
              iconMarkup = '<i class="fas fa-circle-xmark text-rose-600 dark:text-rose-400 text-lg ml-auto"></i>';
            }

            return `
              <div class="p-3.5 rounded-2xl border flex items-center gap-3 ${optClass}">
                <span class="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-xs shrink-0 ${isCorrectAnswer ? 'text-emerald-700 dark:text-emerald-400' : isUserChoice ? 'text-rose-700 dark:text-rose-400' : 'text-slate-600 dark:text-slate-400'}">
                  ${optLetter}
                </span>
                <span class="text-sm leading-normal">${opt}</span>
                ${iconMarkup}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Explanation Box -->
        <div class="p-4 rounded-2xl bg-indigo-50/70 dark:bg-slate-950 border border-indigo-200 dark:border-indigo-500/20 space-y-2 mt-4">
          <div class="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-2">
            <i class="fas fa-lightbulb text-amber-500"></i>
            <span>Giải Thích Chi Tiết Dựa Trên Slide ISTQB CTFL</span>
          </div>
          <p class="text-sm text-slate-800 dark:text-slate-300 leading-relaxed font-medium">${q.explanation || 'Không có giải thích chi tiết.'}</p>
        </div>

      </div>
    `;
  }).join('');
}

function formatDuration(seconds) {
  if (!seconds || seconds <= 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m} phút ${s} giây`;
}
