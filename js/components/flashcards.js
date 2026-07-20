// Flashcards Component for ISTQB CTFL SPA App (Bright & Dark Mode Ready)
import { flashcardsData } from '../data/flashcardsData.js';
import { chaptersData } from '../data/chaptersData.js';
import { storage } from '../utils/storage.js';

let selectedChapter = 'all';
let currentIndex = 0;
let isFlipped = false;

export function renderFlashcards(container) {
  const statusMap = storage.getFlashcardStatus();
  
  const filteredCards = flashcardsData.filter(card => {
    if (selectedChapter !== 'all' && card.chapterId !== selectedChapter) return false;
    return true;
  });

  if (currentIndex >= filteredCards.length) {
    currentIndex = 0;
  }

  const currentCard = filteredCards[currentIndex];
  const cardStatus = currentCard ? (statusMap[currentCard.id] || 'unlearned') : 'unlearned';

  const totalMastered = Object.values(statusMap).filter(v => v === 'mastered').length;

  container.innerHTML = `
    <div class="max-w-4xl mx-auto px-4 py-8 animate-fade-in space-y-8">
      
      <!-- Header & Stats Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <i class="fas fa-clone text-purple-600 dark:text-purple-400"></i>
            Thẻ Ghi Nhớ Thuật Ngữ (Flashcards)
          </h1>
          <p class="text-slate-600 dark:text-slate-400 text-sm mt-1">Luyện phản xạ ghi nhớ các thuật ngữ Tiếng Anh - Tiếng Việt chuẩn ISTQB CTFL.</p>
        </div>

        <div class="flex items-center gap-3 bg-white dark:bg-slate-900 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <i class="fas fa-award text-amber-500 text-xl"></i>
          <div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-semibold">Đã thuộc thuật ngữ</div>
            <div class="text-base font-extrabold text-slate-900 dark:text-white">${totalMastered} / ${flashcardsData.length} thẻ</div>
          </div>
        </div>
      </div>

      <!-- Controls: Chapter Filter -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <label class="text-sm font-bold text-slate-700 dark:text-slate-300">Lọc theo Chương:</label>
          <select id="chapter-filter" class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold rounded-xl px-3.5 py-2 focus:ring-2 focus:ring-indigo-500">
            <option value="all" ${selectedChapter === 'all' ? 'selected' : ''}>Tất cả các chương (${flashcardsData.length} thẻ)</option>
            ${chaptersData.map(ch => `
              <option value="${ch.id}" ${selectedChapter === ch.id ? 'selected' : ''}>${ch.code}: ${ch.title.split(':')[1] || ch.title}</option>
            `).join('')}
          </select>
        </div>

        <div class="text-sm font-bold text-indigo-600 dark:text-indigo-400">
          Thẻ ${filteredCards.length > 0 ? currentIndex + 1 : 0} / ${filteredCards.length}
        </div>
      </div>

      <!-- Flashcard Deck Container -->
      ${filteredCards.length === 0 ? `
        <div class="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <i class="fas fa-folder-open text-4xl text-slate-400 mb-3"></i>
          <p class="text-slate-500">Không tìm thấy thẻ ghi nhớ nào trong chương này.</p>
        </div>
      ` : `
        <div class="flex flex-col items-center space-y-6">
          
          <!-- 3D Flip Card -->
          <div id="flashcard-container" class="w-full max-w-2xl h-80 cursor-pointer perspective-1000">
            <div id="flashcard-inner" class="relative w-full h-full duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}">
              
              <!-- Front Side (English Term) -->
              <div class="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white p-8 flex flex-col justify-between items-center text-center shadow-xl backface-hidden border-2 border-indigo-400/30">
                <div class="w-full flex justify-between items-center text-xs font-bold uppercase tracking-widest text-indigo-100">
                  <span>Mặt trước (Tiếng Anh)</span>
                  <span class="px-3 py-1 rounded-full ${cardStatus === 'mastered' ? 'bg-emerald-500 text-white font-bold' : 'bg-white/20 text-white'}">
                    ${cardStatus === 'mastered' ? '<i class="fas fa-check"></i> Đã thuộc' : 'Chưa thuộc'}
                  </span>
                </div>

                <div class="my-auto space-y-3">
                  <h3 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight">${currentCard.term}</h3>
                  <p class="text-xs text-indigo-200">Click hoặc nhấn Space để lật mặt sau</p>
                </div>

                <div class="text-xs text-indigo-100 font-semibold flex items-center gap-1.5">
                  <i class="fas fa-rotate"></i> Xem giải thích Tiếng Việt
                </div>
              </div>

              <!-- Back Side (Vietnamese Definition) -->
              <div class="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-purple-950 text-white p-8 flex flex-col justify-between items-center text-center shadow-xl backface-hidden rotate-y-180 border-2 border-purple-500/40">
                <div class="w-full flex justify-between items-center text-xs font-bold uppercase tracking-widest text-purple-300">
                  <span>Mặt sau (Định nghĩa Tiếng Việt)</span>
                  <span class="px-3 py-1 rounded-full bg-purple-500/30 text-purple-200">
                    ${currentCard.term}
                  </span>
                </div>

                <div class="my-auto px-4">
                  <p class="text-lg md:text-xl font-medium text-slate-100 leading-relaxed">${currentCard.definition}</p>
                </div>

                <div class="text-xs text-purple-300 font-semibold flex items-center gap-1.5">
                  <i class="fas fa-rotate"></i> Quay lại thuật ngữ Tiếng Anh
                </div>
              </div>

            </div>
          </div>

          <!-- Bottom Controls -->
          <div class="flex flex-wrap items-center justify-center gap-4 w-full max-w-2xl">
            <button id="btn-prev-card" class="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold hover:bg-slate-100 transition-all flex items-center gap-2 shadow-sm">
              <i class="fas fa-arrow-left"></i>
              <span>Thẻ trước</span>
            </button>

            <button id="btn-toggle-mastered" class="px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${cardStatus === 'mastered' ? 'bg-emerald-600 text-white shadow-md hover:bg-emerald-700' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white'}">
              <i class="fas ${cardStatus === 'mastered' ? 'fa-check-circle' : 'fa-circle-check'}"></i>
              <span>${cardStatus === 'mastered' ? 'Đã thuộc thẻ này' : 'Đánh dấu đã thuộc'}</span>
            </button>

            <button id="btn-next-card" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2">
              <span>Thẻ tiếp theo</span>
              <i class="fas fa-arrow-right"></i>
            </button>
          </div>

        </div>
      `}

    </div>
  `;

  // Attach Listeners
  const filterSelect = document.getElementById('chapter-filter');
  if (filterSelect) {
    filterSelect.onchange = (e) => {
      selectedChapter = e.target.value;
      currentIndex = 0;
      isFlipped = false;
      renderFlashcards(container);
    };
  }

  const cardContainer = document.getElementById('flashcard-container');
  if (cardContainer) {
    cardContainer.onclick = () => {
      isFlipped = !isFlipped;
      const cardInner = document.getElementById('flashcard-inner');
      if (cardInner) {
        cardInner.classList.toggle('rotate-y-180', isFlipped);
      }
    };
  }

  const prevBtn = document.getElementById('btn-prev-card');
  if (prevBtn) {
    prevBtn.onclick = () => {
      isFlipped = false;
      currentIndex = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
      renderFlashcards(container);
    };
  }

  const nextBtn = document.getElementById('btn-next-card');
  if (nextBtn) {
    nextBtn.onclick = () => {
      isFlipped = false;
      currentIndex = (currentIndex + 1) % filteredCards.length;
      renderFlashcards(container);
    };
  }

  const masteredBtn = document.getElementById('btn-toggle-mastered');
  if (masteredBtn && currentCard) {
    masteredBtn.onclick = () => {
      const newStatus = cardStatus === 'mastered' ? 'unlearned' : 'mastered';
      storage.setFlashcardStatus(currentCard.id, newStatus);
      renderFlashcards(container);
    };
  }
}
