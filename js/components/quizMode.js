// Quiz & Exam Mode Component for ISTQB CTFL SPA App (Bright & Dark Mode Ready)
import { questionsData } from '../data/questionsData.js';
import { chaptersData } from '../data/chaptersData.js';
import { storage } from '../utils/storage.js';
import { renderQuizResult } from './quizResult.js';

let quizState = null;
let timerId = null;

export function startQuiz(container, options = {}) {
  const mode = options.mode || 'mock';
  const chapterId = options.chapterId || null;

  let questionsList = [];
  let durationSeconds = 0;

  if (mode === 'mock') {
    const shuffled = [...questionsData].sort(() => 0.5 - Math.random());
    questionsList = shuffled.slice(0, Math.min(40, shuffled.length));
    durationSeconds = 60 * 60; // 60 mins
  } else {
    questionsList = questionsData.filter(q => q.chapterId === chapterId);
    if (questionsList.length === 0) {
      questionsList = questionsData.slice(0, 10);
    }
    durationSeconds = 30 * 60; // 30 mins
  }

  const chapterObj = chaptersData.find(c => c.id === chapterId);
  const chapterName = chapterObj ? chapterObj.title : 'Tất cả các chương';

  quizState = {
    mode: mode,
    chapterId: chapterId,
    chapterName: chapterName,
    questions: questionsList,
    currentIndex: 0,
    userAnswers: {},
    flagged: {},
    startTime: Date.now(),
    timeRemaining: durationSeconds,
    totalDuration: durationSeconds
  };

  startTimer(container);
  renderQuizScreen(container);
}

function startTimer(container) {
  if (timerId) clearInterval(timerId);

  timerId = setInterval(() => {
    if (!quizState) {
      clearInterval(timerId);
      return;
    }

    quizState.timeRemaining--;

    const timerDisplay = document.getElementById('quiz-timer-display');
    if (timerDisplay) {
      timerDisplay.textContent = formatTime(quizState.timeRemaining);
      if (quizState.timeRemaining <= 300) {
        timerDisplay.classList.add('text-rose-600', 'dark:text-rose-500', 'animate-pulse');
      }
    }

    if (quizState.timeRemaining <= 0) {
      clearInterval(timerId);
      alert('Đã hết thời gian làm bài! Hệ thống sẽ tự động nộp bài.');
      finishQuiz(container);
    }
  }, 1000);
}

function renderQuizScreen(container) {
  if (!quizState) return;

  const currentQ = quizState.questions[quizState.currentIndex];
  const isFlagged = !!quizState.flagged[currentQ.id];
  const selectedOption = quizState.userAnswers[currentQ.id];

  const answeredCount = Object.keys(quizState.userAnswers).length;
  const totalQ = quizState.questions.length;

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 py-6 animate-fade-in space-y-6">
      
      <!-- Top Quiz Status Bar -->
      <div class="p-4 md:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">
        
        <div class="flex items-center space-x-3">
          <span class="px-3.5 py-1 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
            ${quizState.mode === 'mock' ? 'MOCK EXAM 40 CÂU' : quizState.chapterName}
          </span>
          <span class="text-slate-300 dark:text-slate-600 text-sm hidden sm:inline">|</span>
          <span class="text-slate-700 dark:text-slate-300 font-semibold text-sm">Đã làm: <strong class="text-emerald-600 dark:text-emerald-400 font-bold">${answeredCount}</strong> / ${totalQ} câu</span>
        </div>

        <!-- Timer Display -->
        <div class="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700">
          <i class="fas fa-stopwatch text-indigo-600 dark:text-indigo-400"></i>
          <span class="text-xs text-slate-500 dark:text-slate-400 font-semibold">Thời gian:</span>
          <span id="quiz-timer-display" class="font-mono text-base md:text-lg font-bold text-slate-900 dark:text-white">
            ${formatTime(quizState.timeRemaining)}
          </span>
        </div>

        <!-- Finish & Submit Button -->
        <button id="btn-submit-exam" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all flex items-center gap-2">
          <i class="fas fa-paper-plane text-xs"></i>
          <span>Nộp Bài Thi</span>
        </button>

      </div>

      <!-- Main Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Question Area (Left) -->
        <div class="lg:col-span-8 space-y-6">
          <div class="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            
            <!-- Question Header -->
            <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div class="flex items-center space-x-3">
                <span class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-md">
                  ${quizState.currentIndex + 1}
                </span>
                <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  ${currentQ.kLevel || 'K1/K2'} - ${currentQ.chapterName || 'ISTQB'}
                </span>
              </div>

              <!-- Flag Question Button -->
              <button id="btn-flag-q" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${isFlagged ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-500/40' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}">
                <i class="fas fa-flag ${isFlagged ? 'text-amber-500' : ''}"></i>
                <span>${isFlagged ? 'Đã Đánh Dấu' : 'Đánh Dấu Câu Hỏi'}</span>
              </button>
            </div>

            <!-- Question Stem -->
            <h3 class="text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
              ${currentQ.question}
            </h3>

            <!-- Options List -->
            <div class="space-y-3 pt-2">
              ${currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const optLetter = String.fromCharCode(65 + idx);
                return `
                  <button data-opt="${idx}" class="opt-btn w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 ${isSelected ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white font-semibold shadow-sm' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/60 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}">
                    <span class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}">
                      ${optLetter}
                    </span>
                    <span class="text-sm md:text-base mt-0.5 leading-normal">${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Navigation Controls -->
            <div class="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
              <button id="btn-prev-q" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm transition-all flex items-center gap-2 ${quizState.currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}" ${quizState.currentIndex === 0 ? 'disabled' : ''}>
                <i class="fas fa-arrow-left"></i>
                <span>Câu Trước</span>
              </button>

              <button id="btn-next-q" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 ${quizState.currentIndex === totalQ - 1 ? 'opacity-50 cursor-not-allowed' : ''}" ${quizState.currentIndex === totalQ - 1 ? 'disabled' : ''}>
                <span>Câu Tiếp</span>
                <i class="fas fa-arrow-right"></i>
              </button>
            </div>

          </div>
        </div>

        <!-- Question Palette Sidebar -->
        <div class="lg:col-span-4 space-y-4">
          <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            
            <h4 class="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
              <span>Danh Sách Câu Hỏi</span>
              <span class="text-xs text-indigo-600 dark:text-indigo-400 lowercase font-bold">(${totalQ} câu)</span>
            </h4>

            <!-- Legend -->
            <div class="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-emerald-500"></span> Đã làm
              </div>
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-amber-500"></span> Đã đánh dấu
              </div>
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-indigo-600"></span> Đang làm
              </div>
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700"></span> Chưa làm
              </div>
            </div>

            <!-- Numbers Grid -->
            <div class="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-80 overflow-y-auto pr-1">
              ${quizState.questions.map((q, idx) => {
                const isCurrent = idx === quizState.currentIndex;
                const isAns = quizState.userAnswers[q.id] !== undefined;
                const isFlag = !!quizState.flagged[q.id];

                let bgClass = 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 border-slate-200 dark:border-slate-700';
                if (isCurrent) {
                  bgClass = 'bg-indigo-600 text-white font-extrabold border-indigo-400 ring-2 ring-indigo-500/40';
                } else if (isFlag) {
                  bgClass = 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold border-amber-300 dark:border-amber-500/50';
                } else if (isAns) {
                  bgClass = 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold border-emerald-300 dark:border-emerald-500/40';
                }

                return `
                  <button data-qindex="${idx}" class="q-palette-btn relative h-10 rounded-xl font-bold text-xs border flex items-center justify-center transition-all ${bgClass}">
                    ${idx + 1}
                    ${isFlag && !isCurrent ? '<span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-500"></span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>

          </div>
        </div>

      </div>

    </div>
  `;

  // Listeners
  container.querySelectorAll('.opt-btn').forEach(btn => {
    btn.onclick = () => {
      const optIdx = parseInt(btn.getAttribute('data-opt'), 10);
      quizState.userAnswers[currentQ.id] = optIdx;
      renderQuizScreen(container);
    };
  });

  const flagBtn = document.getElementById('btn-flag-q');
  if (flagBtn) {
    flagBtn.onclick = () => {
      quizState.flagged[currentQ.id] = !quizState.flagged[currentQ.id];
      renderQuizScreen(container);
    };
  }

  const prevBtn = document.getElementById('btn-prev-q');
  if (prevBtn) {
    prevBtn.onclick = () => {
      if (quizState.currentIndex > 0) {
        quizState.currentIndex--;
        renderQuizScreen(container);
      }
    };
  }

  const nextBtn = document.getElementById('btn-next-q');
  if (nextBtn) {
    nextBtn.onclick = () => {
      if (quizState.currentIndex < quizState.questions.length - 1) {
        quizState.currentIndex++;
        renderQuizScreen(container);
      }
    };
  }

  container.querySelectorAll('.q-palette-btn').forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.getAttribute('data-qindex'), 10);
      quizState.currentIndex = idx;
      renderQuizScreen(container);
    };
  });

  const submitBtn = document.getElementById('btn-submit-exam');
  if (submitBtn) {
    submitBtn.onclick = () => {
      const answered = Object.keys(quizState.userAnswers).length;
      const total = quizState.questions.length;
      const unanswered = total - answered;

      let msg = `Bạn đã làm ${answered}/${total} câu.`;
      if (unanswered > 0) {
        msg += ` Còn ${unanswered} câu chưa trả lời.`;
      }
      msg += ` Bạn có chắc chắn muốn nộp bài ngay không?`;

      if (confirm(msg)) {
        finishQuiz(container);
      }
    };
  }
}

function finishQuiz(container) {
  if (timerId) clearInterval(timerId);

  let score = 0;
  quizState.questions.forEach(q => {
    const userAns = quizState.userAnswers[q.id];
    if (userAns === q.answer) {
      score++;
    }
  });

  const timeSpent = quizState.totalDuration - quizState.timeRemaining;

  const resultData = {
    mode: quizState.mode,
    chapterId: quizState.chapterId,
    chapterName: quizState.chapterName,
    score: score,
    total: quizState.questions.length,
    timeSpentSeconds: timeSpent,
    userAnswers: quizState.userAnswers,
    questions: quizState.questions,
    flagged: quizState.flagged
  };

  storage.saveExamResult(resultData);

  renderQuizResult(container, resultData, () => {
    startQuiz(container, { mode: quizState.mode, chapterId: quizState.chapterId });
  });
}

function formatTime(seconds) {
  if (seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
