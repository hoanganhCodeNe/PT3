// Main Application Entry Point & SPA Router for ISTQB CTFL App
import { storage } from './utils/storage.js';
import { renderNavbar, applyTheme } from './components/navbar.js';
import { renderStudyMode } from './components/studyMode.js';
import { renderFlashcards } from './components/flashcards.js';
import { startQuiz } from './components/quizMode.js';
import { renderDashboard } from './components/dashboard.js';

let currentView = 'study'; // 'study' | 'flashcards' | 'practice' | 'mock' | 'dashboard'

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Theme (Default to bright light mode unless dark is saved)
  const savedTheme = storage.getTheme();
  applyTheme(savedTheme);

  // 2. Initialize App Routing
  navigate(currentView);

  // 3. Global Navigation Listener
  window.addEventListener('navigate', (e) => {
    if (e.detail) {
      navigate(e.detail);
    }
  });
});

function navigate(viewName, params = {}) {
  currentView = viewName;
  
  // Render Navbar
  renderNavbar(currentView, (newView) => {
    navigate(newView);
  });

  // Render View Container
  const appRoot = document.getElementById('app-root');
  if (!appRoot) return;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (viewName) {
    case 'study':
      renderStudyMode(appRoot, (chapterId) => {
        navigate('practice_quiz', { chapterId });
      });
      break;

    case 'flashcards':
      renderFlashcards(appRoot);
      break;

    case 'practice':
      renderChapterSelectionScreen(appRoot);
      break;

    case 'practice_quiz':
      startQuiz(appRoot, { mode: 'practice', chapterId: params.chapterId || 'ch1' });
      break;

    case 'mock':
      startQuiz(appRoot, { mode: 'mock' });
      break;

    case 'dashboard':
      renderDashboard(appRoot, (targetView) => {
        navigate(targetView);
      });
      break;

    default:
      renderStudyMode(appRoot, (chapterId) => {
        navigate('practice_quiz', { chapterId });
      });
      break;
  }
}

function renderChapterSelectionScreen(container) {
  import('./data/chaptersData.js').then(({ chaptersData }) => {
    import('./data/questionsData.js').then(({ questionsData }) => {
      container.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 py-8 animate-fade-in space-y-8">
          <div class="border-b border-slate-200 dark:border-slate-800 pb-6">
            <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
              <i class="fas fa-list-check text-emerald-600 dark:text-emerald-400"></i>
              Luyện Tập Trắc Nghiệm Theo Chương
            </h1>
            <p class="text-slate-600 dark:text-slate-400 text-sm mt-1">Chọn chương bạn muốn rèn luyện để kiểm tra kiến thức ngay lập tức.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${chaptersData.map(ch => {
              const count = questionsData.filter(q => q.chapterId === ch.id).length;
              return `
                <div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4">
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="px-3 py-1 rounded-xl bg-indigo-100 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-bold">${ch.code}</span>
                      <span class="text-xs text-slate-500 dark:text-slate-400 font-bold">${count} câu trắc nghiệm</span>
                    </div>

                    <h3 class="text-xl font-extrabold text-slate-900 dark:text-white">${ch.title}</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${ch.subtitle}</p>
                  </div>

                  <button data-practice-ch="${ch.id}" class="btn-start-ch w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2">
                    <i class="fas fa-play text-xs"></i>
                    <span>Bắt Đầu Luyện Tập</span>
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('.btn-start-ch').forEach(btn => {
        btn.onclick = () => {
          const chId = btn.getAttribute('data-practice-ch');
          navigate('practice_quiz', { chapterId: chId });
        };
      });
    });
  });
}
