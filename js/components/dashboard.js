// Dashboard & Progress Tracking Component for ISTQB CTFL SPA App (Bright & Dark Mode Ready)
import { storage } from '../utils/storage.js';
import { chaptersData } from '../data/chaptersData.js';
import { flashcardsData } from '../data/flashcardsData.js';

export function renderDashboard(container, onViewChange) {
  const history = storage.getExamHistory();
  const chapterProgress = storage.getChapterProgress();
  const flashcardStatus = storage.getFlashcardStatus();

  // Summary Metrics
  const totalExams = history.length;
  const passedExams = history.filter(h => h.passed).length;
  const passRate = totalExams > 0 ? Math.round((passedExams / totalExams) * 100) : 0;
  
  let totalQuestionsAnswered = 0;
  history.forEach(h => {
    totalQuestionsAnswered += Object.keys(h.userAnswers || {}).length;
  });

  const masteredFlashcards = Object.values(flashcardStatus).filter(v => v === 'mastered').length;

  // Weakest Chapter Analysis
  let weakestChapter = null;
  let minAvgScore = 101;

  chaptersData.forEach(ch => {
    const prog = chapterProgress[ch.id];
    if (prog && prog.scores && prog.scores.length > 0) {
      const avg = prog.scores.reduce((a, b) => a + b, 0) / prog.scores.length;
      if (avg < minAvgScore) {
        minAvgScore = avg;
        weakestChapter = ch;
      }
    }
  });

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 py-8 animate-fade-in space-y-8">
      
      <!-- Dashboard Title Banner -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <i class="fas fa-chart-pie text-pink-600 dark:text-pink-400"></i>
            Quản Lý Tiến Độ & Thống Kê Học Tập
          </h1>
          <p class="text-slate-600 dark:text-slate-400 text-sm mt-1">Theo dõi kết quả thi thử, điểm số từng chương và lịch sử ôn luyện của bạn.</p>
        </div>

        ${history.length > 0 ? `
          <button id="btn-clear-history" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-600/20 text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-all flex items-center gap-2">
            <i class="fas fa-trash-can"></i>
            <span>Xóa Lịch Sử Luyện Thi</span>
          </button>
        ` : ''}
      </div>

      <!-- Top Summary Metrics Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-2xl shrink-0">
            <i class="fas fa-pen-to-square"></i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-500 dark:text-slate-400">Tổng bài thi đã làm</div>
            <div class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">${totalExams} bài</div>
          </div>
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-2xl shrink-0">
            <i class="fas fa-award"></i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-500 dark:text-slate-400">Tỷ lệ Đạt (Pass Rate)</div>
            <div class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">${passRate}%</div>
          </div>
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center text-2xl shrink-0">
            <i class="fas fa-circle-question"></i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-500 dark:text-slate-400">Số câu đã thực hành</div>
            <div class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">${totalQuestionsAnswered} câu</div>
          </div>
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-2xl shrink-0">
            <i class="fas fa-clone"></i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-500 dark:text-slate-400">Flashcards đã thuộc</div>
            <div class="text-2xl font-extrabold text-purple-700 dark:text-purple-300 mt-1">${masteredFlashcards} / ${flashcardsData.length}</div>
          </div>
        </div>

      </div>

      <!-- Recommendation Alert -->
      ${weakestChapter ? `
        <div class="p-6 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-500/30 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shrink-0 shadow-md">
              <i class="fas fa-triangle-exclamation"></i>
            </div>
            <div>
              <h4 class="text-base font-bold text-amber-900 dark:text-amber-300">Gợi ý ôn luyện: Chương cần học lại ngay!</h4>
              <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">
                Điểm số trung bình ở <strong>${weakestChapter.title}</strong> hiện là 
                <strong class="text-amber-700 dark:text-amber-400 font-extrabold">${Math.round(minAvgScore)}%</strong>. Hãy đọc lại lý thuyết chương này để nâng cao điểm thi!
              </p>
            </div>
          </div>

          <button id="btn-study-weakest" class="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-all shrink-0">
            Ôn Lý Thuyết Chương Này
          </button>
        </div>
      ` : ''}

      <!-- Chapter Progress Bars Grid -->
      <div class="space-y-4">
        <h3 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fas fa-bars-progress text-indigo-600 dark:text-indigo-400"></i>
          Điểm Số Trung Bình Theo Từng Chương ISTQB
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${chaptersData.map(ch => {
            const prog = chapterProgress[ch.id];
            const attempts = prog ? prog.attempts : 0;
            const bestScore = prog ? prog.bestScore : 0;
            const avgScore = prog && prog.scores.length > 0 ? Math.round(prog.scores.reduce((a,b)=>a+b,0)/prog.scores.length) : 0;

            let badgeColor = 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400';
            if (avgScore >= 75) badgeColor = 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30';
            else if (avgScore >= 65) badgeColor = 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-500/30';
            else if (attempts > 0) badgeColor = 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-500/30';

            return `
              <div class="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 text-xs font-bold">${ch.code}</span>
                    <span class="text-sm font-bold text-slate-900 dark:text-white truncate max-w-xs">${ch.title.split(':')[1] || ch.title}</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeColor}">
                    ${attempts > 0 ? `${avgScore}% (T.Bình)` : 'Chưa thi'}
                  </span>
                </div>

                <!-- Progress bar -->
                <div class="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-500 ${avgScore >= 65 ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gradient-to-r from-amber-500 to-rose-500'}" style="width: ${avgScore}%"></div>
                </div>

                <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Lần làm: ${attempts}</span>
                  <span>Điểm cao nhất: <strong class="text-slate-900 dark:text-white font-bold">${bestScore}%</strong></span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Test History Table -->
      <div class="space-y-4">
        <h3 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fas fa-history text-indigo-600 dark:text-indigo-400"></i>
          Lịch Sử Làm Bài Trắc Nghiệm
        </h3>

        ${history.length === 0 ? `
          <div class="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-500">
            Bạn chưa thực hiện bài thi thử nào. Hãy chọn "Thi Thử (40 câu)" hoặc "Luyện Theo Chương" để bắt đầu!
          </div>
        ` : `
          <div class="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                  <th class="p-4">Thời Gian</th>
                  <th class="p-4">Chế Độ / Chapter</th>
                  <th class="p-4">Điểm Số</th>
                  <th class="p-4">Tỷ Lệ</th>
                  <th class="p-4">Kết Quả</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                ${history.map(item => `
                  <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td class="p-4 text-xs text-slate-500 dark:text-slate-400">${new Date(item.date).toLocaleString('vi-VN')}</td>
                    <td class="p-4 font-bold text-slate-900 dark:text-white">${item.chapterName}</td>
                    <td class="p-4 font-extrabold text-slate-900 dark:text-white">${item.score} / ${item.total}</td>
                    <td class="p-4 font-extrabold ${item.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">${item.percentage}%</td>
                    <td class="p-4">
                      <span class="px-3 py-1 rounded-full text-xs font-bold ${item.passed ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30' : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-500/30'}">
                        ${item.passed ? 'PASS' : 'FAIL'}
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>

    </div>
  `;

  // Attach Listeners
  const clearBtn = document.getElementById('btn-clear-history');
  if (clearBtn) {
    clearBtn.onclick = () => {
      if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử thi và điểm số không?')) {
        storage.clearExamHistory();
        renderDashboard(container, onViewChange);
      }
    };
  }

  const studyWeakestBtn = document.getElementById('btn-study-weakest');
  if (studyWeakestBtn) {
    studyWeakestBtn.onclick = () => {
      onViewChange('study');
    };
  }
}
