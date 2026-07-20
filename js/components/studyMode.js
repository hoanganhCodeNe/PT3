// Study Mode Component for ISTQB CTFL SPA App (Deep Content & Improved Markdown Formatter)
import { chaptersData } from '../data/chaptersData.js';

let activeChapterId = 'ch1';
let activeTab = 'summary'; // 'summary' | 'concepts' | 'tables' | 'formulas'

export function renderStudyMode(container, onStartPractice) {
  const currentChapter = chaptersData.find(c => c.id === activeChapterId) || chaptersData[0];

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-8">
      
      <!-- Page Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <i class="fas fa-graduation-cap text-indigo-600 dark:text-indigo-400"></i>
            Chế Độ Học Lý Thuyết ISTQB CTFL
          </h1>
          <p class="mt-1.5 text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Nội dung chi tiết chuyên sâu, tóm tắt lý thuyết, bảng so sánh và công thức rút ra từ 7 bài giảng slide.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <button id="btn-start-ch-practice" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2">
            <i class="fas fa-play text-xs"></i>
            <span>Luyện Trắc Nghiệm ${currentChapter.code}</span>
          </button>
        </div>
      </div>

      <!-- Main Layout: Sidebar & Content Area -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Chapter Selector Sidebar -->
        <div class="lg:col-span-4 xl:col-span-3 space-y-2">
          <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 mb-3">Danh Sách Chương (Modules)</h2>
          
          <div class="space-y-2" id="chapter-list">
            ${chaptersData.map(ch => `
              <button data-ch="${ch.id}" class="ch-btn w-full text-left p-3.5 rounded-2xl transition-all duration-200 flex items-start gap-3.5 border ${activeChapterId === ch.id ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-900 dark:text-white shadow-md shadow-indigo-500/10 font-bold' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'}">
                <div class="p-2.5 rounded-xl ${activeChapterId === ch.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'} flex items-center justify-center shrink-0">
                  <i class="fas ${ch.icon} text-sm"></i>
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-indigo-600 dark:text-indigo-400">${ch.code}</div>
                  <div class="text-sm font-bold truncate">${ch.title.split(':')[1] || ch.title}</div>
                  <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">${ch.subtitle}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Main Chapter Theory Viewer -->
        <div class="lg:col-span-8 xl:col-span-9 space-y-6">
          
          <!-- Chapter Banner Card -->
          <div class="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white shadow-xl relative overflow-hidden">
            <div class="flex items-center gap-3 text-indigo-200 text-xs font-bold tracking-wider uppercase">
              <span class="px-3 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/20">${currentChapter.code}</span>
              <span>ISTQB CTFL Syllabus v4.0</span>
            </div>
            <h2 class="text-2xl md:text-3xl font-extrabold text-white mt-3">${currentChapter.title}</h2>
            <p class="text-indigo-100 mt-1.5 text-sm md:text-base">${currentChapter.subtitle}</p>
          </div>

          <!-- Section Tabs -->
          <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <button data-tab="summary" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'summary' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'}">
              <i class="fas fa-file-lines text-xs"></i>
              <span>Lý Thuyết Chuyên Sâu</span>
            </button>

            <button data-tab="concepts" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'concepts' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'}">
              <i class="fas fa-key text-xs"></i>
              <span>Khái Niệm Cốt Lõi (${currentChapter.keyConcepts ? currentChapter.keyConcepts.length : 0})</span>
            </button>

            <button data-tab="tables" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'tables' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'}">
              <i class="fas fa-table-list text-xs"></i>
              <span>Bảng So Sánh (${currentChapter.tables ? currentChapter.tables.length : 0})</span>
            </button>

            <button data-tab="formulas" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'formulas' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'}">
              <i class="fas fa-calculator text-xs"></i>
              <span>Công Thức & Metrics (${currentChapter.formulas ? currentChapter.formulas.length : 0})</span>
            </button>
          </div>

          <!-- Tab Content Renderer -->
          <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
            ${renderTabContent(currentChapter, activeTab)}
          </div>

        </div>

      </div>

    </div>
  `;

  // Event Listeners
  container.querySelectorAll('.ch-btn').forEach(btn => {
    btn.onclick = () => {
      activeChapterId = btn.getAttribute('data-ch');
      activeTab = 'summary';
      renderStudyMode(container, onStartPractice);
    };
  });

  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      activeTab = btn.getAttribute('data-tab');
      renderStudyMode(container, onStartPractice);
    };
  });

  const practiceBtn = document.getElementById('btn-start-ch-practice');
  if (practiceBtn) {
    practiceBtn.onclick = () => {
      onStartPractice(currentChapter.id);
    };
  }
}

function renderTabContent(chapter, tab) {
  if (tab === 'summary') {
    return `
      <div class="prose max-w-none text-slate-800 dark:text-slate-200 space-y-2 text-sm md:text-base leading-relaxed">
        ${formatMarkdown(chapter.summary)}
      </div>
    `;
  }

  if (tab === 'concepts') {
    if (!chapter.keyConcepts || chapter.keyConcepts.length === 0) {
      return `<p class="text-slate-500 text-center py-8">Không có khái niệm riêng cho chương này.</p>`;
    }
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${chapter.keyConcepts.map(c => `
          <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 hover:border-indigo-500 transition-all space-y-2">
            <h4 class="text-base font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <i class="fas fa-circle-check text-xs text-indigo-500"></i>
              ${c.term}
            </h4>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${c.desc}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (tab === 'tables') {
    if (!chapter.tables || chapter.tables.length === 0) {
      return `<p class="text-slate-500 text-center py-8">Không có bảng so sánh trong chương này.</p>`;
    }
    return chapter.tables.map(tbl => `
      <div class="space-y-4 mb-8 last:mb-0">
        <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fas fa-table text-indigo-600 dark:text-indigo-400"></i>
          ${tbl.title}
        </h3>
        <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-indigo-50 dark:bg-slate-800 text-indigo-900 dark:text-indigo-300 font-bold border-b border-slate-200 dark:border-slate-700">
                ${tbl.headers.map(h => `<th class="p-3.5">${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              ${tbl.rows.map(row => `
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  ${row.map((cell, idx) => `<td class="p-3.5 ${idx === 0 ? 'font-bold text-slate-900 dark:text-white' : ''}">${cell}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');
  }

  if (tab === 'formulas') {
    if (!chapter.formulas || chapter.formulas.length === 0) {
      return `<p class="text-slate-500 text-center py-8">Không có công thức toán học riêng trong chương này.</p>`;
    }
    return `
      <div class="space-y-6">
        ${chapter.formulas.map(f => `
          <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 class="text-base md:text-lg font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2">
              <i class="fas fa-calculator"></i>
              ${f.name}
            </h4>
            <div class="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-indigo-600 dark:text-indigo-300 text-center text-base md:text-lg font-bold shadow-inner">
              ${f.formula}
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-300">${f.desc}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  return '';
}

function formatMarkdown(text) {
  if (!text) return '';

  const lines = text.split('\n');
  const htmlResult = [];

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) return;

    // Check H3 header: ### Title
    if (trimmed.startsWith('### ')) {
      const title = trimmed.replace('### ', '').trim();
      htmlResult.push(`
        <h3 class="text-xl font-extrabold text-slate-900 dark:text-white mt-8 mb-4 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-sm shrink-0 shadow-sm">
            <i class="fas fa-bookmark"></i>
          </span>
          <span>${parseInline(title)}</span>
        </h3>
      `);
      return;
    }

    // Check H2 header: ## Title
    if (trimmed.startsWith('## ')) {
      const title = trimmed.replace('## ', '').trim();
      htmlResult.push(`
        <h2 class="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-10 mb-4 tracking-tight">
          ${parseInline(title)}
        </h2>
      `);
      return;
    }

    // Handle numbered or bullet list items (including concatenated ones like "1. **A** 2. **B**")
    if (/^(\d+\.|\-)\s+/.test(trimmed) || /(\d+\.\s+\*\*)/.test(trimmed)) {
      const subItems = trimmed.split(/(?=\d+\.\s+\*\*)/g);
      
      subItems.forEach(sub => {
        const cleanSub = sub.trim();
        if (!cleanSub) return;

        const isNumbered = /^\d+\.\s+/.test(cleanSub);
        const itemText = cleanSub.replace(/^(\d+\.|\-)\s+/, '');
        const numMatch = cleanSub.match(/^\d+/);
        const numVal = numMatch ? numMatch[0] : '';
        
        htmlResult.push(`
          <div class="p-4 my-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex items-start gap-3.5 shadow-sm">
            <span class="w-7 h-7 rounded-xl ${isNumbered ? 'bg-indigo-600 text-white font-extrabold shadow-sm' : 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold'} flex items-center justify-center text-xs shrink-0 mt-0.5">
              ${isNumbered ? numVal : '<i class="fas fa-check"></i>'}
            </span>
            <div class="text-sm md:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              ${parseInline(itemText)}
            </div>
          </div>
        `);
      });
      return;
    }

    // Normal Paragraph
    htmlResult.push(`
      <p class="my-3 text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        ${parseInline(trimmed)}
      </p>
    `);
  });

  return htmlResult.join('');
}

function parseInline(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-700 dark:text-indigo-300 font-extrabold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-slate-600 dark:text-slate-400">$1</em>')
    .replace(/`(.*?)`/g, '<code class="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-200 dark:border-indigo-800">$1</code>');
}
