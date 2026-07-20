// Navbar Component for ISTQB CTFL SPA App with Public Internet & LAN Sharing
import { storage } from '../utils/storage.js';

let lanIpInfo = null;

fetch('/api/info')
  .then(res => res.json())
  .then(data => {
    lanIpInfo = data;
  })
  .catch(() => {
    lanIpInfo = { ip: window.location.hostname || 'localhost', port: window.location.port || 3000, lanUrl: window.location.origin };
  });

export function renderNavbar(currentView, onViewChange) {
  const navElement = document.getElementById('main-navbar');
  if (!navElement) return;

  const theme = storage.getTheme();

  navElement.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        
        <!-- Brand Logo & Title -->
        <div class="flex items-center space-x-3 cursor-pointer" id="nav-brand">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-indigo-500/20">
            <i class="fas font-sans">IQ</i>
          </div>
          <div>
            <span class="text-lg font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:to-purple-400">ISTQB CTFL</span>
            <span class="hidden lg:inline-block ml-2 text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
              Official Syllabus v4.0
            </span>
          </div>
        </div>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center space-x-1 lg:space-x-2">
          <button data-view="study" class="nav-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${currentView === 'study' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 nav-btn-active' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-white'}">
            <i class="fas fa-book-open text-xs"></i>
            <span>Học Lý Thuyết</span>
          </button>
          
          <button data-view="flashcards" class="nav-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${currentView === 'flashcards' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 nav-btn-active' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-white'}">
            <i class="fas fa-clone text-xs"></i>
            <span>Flashcards</span>
          </button>

          <button data-view="practice" class="nav-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${currentView === 'practice' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 nav-btn-active' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-white'}">
            <i class="fas fa-list-check text-xs"></i>
            <span>Luyện Theo Chương</span>
          </button>

          <button data-view="mock" class="nav-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${currentView === 'mock' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/30' : 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20'}">
            <i class="fas fa-clock-rotate-left text-xs"></i>
            <span>Thi Thử (40 Câu)</span>
          </button>

          <button data-view="dashboard" class="nav-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${currentView === 'dashboard' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 nav-btn-active' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-white'}">
            <i class="fas fa-chart-pie text-xs"></i>
            <span>Tiến Độ</span>
          </button>
        </nav>

        <!-- Right Action Controls (LAN Sharing & Theme Switcher) -->
        <div class="flex items-center space-x-2">
          
          <!-- Share Link Button -->
          <button id="btn-share-lan" class="px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 text-xs font-bold transition-all flex items-center gap-2" title="Chia sẻ đường dẫn cho máy khác vào học cùng">
            <i class="fas fa-globe text-sm text-indigo-500"></i>
            <span class="hidden sm:inline">Chia Sẻ Link Học</span>
          </button>

          <!-- Theme Switcher Button -->
          <button id="theme-toggle" class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-all flex items-center gap-2" title="Chuyển chế độ Sáng / Tối">
            <i class="fas ${theme === 'dark' ? 'fa-sun text-amber-400' : 'fa-moon text-indigo-600'} text-base"></i>
            <span class="text-xs font-semibold hidden lg:inline">${theme === 'dark' ? 'Chế độ Tối' : 'Chế độ Sáng'}</span>
          </button>

          <!-- Mobile menu toggle -->
          <button id="mobile-menu-btn" class="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none">
            <i class="fas fa-bars text-lg"></i>
          </button>

        </div>

      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-menu" class="hidden md:hidden px-4 pt-2 pb-4 space-y-1 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 shadow-lg">
      <button data-view="study" class="mobile-nav-btn w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition-all flex items-center space-x-3">
        <i class="fas fa-book-open w-5 text-indigo-500"></i>
        <span>Học Lý Thuyết</span>
      </button>

      <button data-view="flashcards" class="mobile-nav-btn w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition-all flex items-center space-x-3">
        <i class="fas fa-clone w-5 text-purple-500"></i>
        <span>Thẻ Ghi Nhớ Flashcards</span>
      </button>

      <button data-view="practice" class="mobile-nav-btn w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition-all flex items-center space-x-3">
        <i class="fas fa-list-check w-5 text-emerald-500"></i>
        <span>Luyện Tập Theo Chương</span>
      </button>

      <button data-view="mock" class="mobile-nav-btn w-full text-left px-4 py-3 rounded-xl text-sm font-bold text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition-all flex items-center space-x-3">
        <i class="fas fa-clock-rotate-left w-5 text-amber-500"></i>
        <span>Thi Thử Ngẫu Nhiên (40 câu / 60 phút)</span>
      </button>

      <button data-view="dashboard" class="mobile-nav-btn w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition-all flex items-center space-x-3">
        <i class="fas fa-chart-pie w-5 text-pink-500"></i>
        <span>Bảng Tiến Độ & Lịch Sử</span>
      </button>
    </div>
  `;

  // Attach Navigation Listeners
  document.getElementById('nav-brand').onclick = () => onViewChange('study');

  navElement.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
    btn.onclick = () => {
      const view = btn.getAttribute('data-view');
      if (view) {
        onViewChange(view);
        document.getElementById('mobile-menu').classList.add('hidden');
      }
    };
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.onclick = () => {
      document.getElementById('mobile-menu').classList.toggle('hidden');
    };
  }

  // Theme Toggle Listener
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.onclick = () => {
      const currentTheme = storage.getTheme();
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      storage.setTheme(newTheme);
      applyTheme(newTheme);
      renderNavbar(currentView, onViewChange);
    };
  }

  // Share Link Listener
  const shareBtn = document.getElementById('btn-share-lan');
  if (shareBtn) {
    shareBtn.onclick = () => {
      openShareModal();
    };
  }
}

export function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function openShareModal() {
  const modalRoot = document.getElementById('share-modal-root');
  if (!modalRoot) return;

  const currentHost = window.location.hostname;
  const currentPort = window.location.port || 3000;
  
  const lanUrl = lanIpInfo ? lanIpInfo.lanUrl : `http://${currentHost}:${currentPort}`;
  const publicUrl = 'https://wise-radios-beg.loca.lt';

  modalRoot.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 modal-backdrop animate-fade-in">
      <div class="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
        
        <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-lg font-bold">
              <i class="fas fa-globe"></i>
            </div>
            <div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">Chia Sẻ Đường Dẫn Học Tập</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Gửi link cho bạn bè cùng mạng Wi-Fi hoặc khác mạng truy cập</p>
            </div>
          </div>

          <button id="btn-close-share" class="text-slate-400 hover:text-slate-600 dark:hover:text-white p-2 rounded-lg">
            <i class="fas fa-xmark text-xl"></i>
          </button>
        </div>

        <div class="space-y-4">
          
          <!-- Public Internet Link Box -->
          <div class="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 space-y-2">
            <div class="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-2">
              <i class="fas fa-earth-americas text-emerald-600 dark:text-emerald-400"></i>
              <span>Link KHÁC MẠNG (4G, 5G, Wi-Fi khác):</span>
            </div>
            
            <div class="flex items-center justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-950 border border-emerald-400 dark:border-emerald-800">
              <span id="text-public-url" class="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 truncate">
                ${publicUrl}
              </span>
              <button id="btn-copy-public" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all shrink-0 flex items-center gap-1.5">
                <i class="fas fa-copy"></i>
                <span id="copy-public-label">Sao Chép</span>
              </button>
            </div>
          </div>

          <!-- LAN Link Box -->
          <div class="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2">
            <div class="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-2">
              <i class="fas fa-wifi"></i>
              <span>Link cùng mạng Wi-Fi (LAN):</span>
            </div>
            
            <div class="flex items-center justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-950 border border-indigo-300 dark:border-indigo-800">
              <span id="text-lan-url" class="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400 truncate">
                ${lanUrl}
              </span>
              <button id="btn-copy-lan" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all shrink-0 flex items-center gap-1.5">
                <i class="fas fa-copy"></i>
                <span id="copy-label">Sao Chép</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  `;

  document.getElementById('btn-close-share').onclick = () => {
    modalRoot.innerHTML = '';
  };

  document.getElementById('btn-copy-public').onclick = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      const label = document.getElementById('copy-public-label');
      if (label) {
        label.textContent = 'Đã Sao Chép!';
        setTimeout(() => { label.textContent = 'Sao Chép'; }, 2000);
      }
    });
  };

  document.getElementById('btn-copy-lan').onclick = () => {
    navigator.clipboard.writeText(lanUrl).then(() => {
      const label = document.getElementById('copy-label');
      if (label) {
        label.textContent = 'Đã Sao Chép!';
        setTimeout(() => { label.textContent = 'Sao Chép'; }, 2000);
      }
    });
  };
}
