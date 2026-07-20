// LocalStorage Utility Module for ISTQB CTFL SPA App

const STORAGE_KEYS = {
  THEME: 'istqb_theme',
  EXAM_HISTORY: 'istqb_exam_history',
  CHAPTER_PROGRESS: 'istqb_chapter_progress',
  BOOKMARKS: 'istqb_bookmarks',
  FLASHCARD_STATUS: 'istqb_flashcard_status'
};

export const storage = {
  // Theme Manager
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  },

  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Exam History
  getExamHistory() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EXAM_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to parse exam history', e);
      return [];
    }
  },

  saveExamResult(result) {
    const history = this.getExamHistory();
    const newEntry = {
      id: 'exam_' + Date.now(),
      date: new Date().toISOString(),
      timestamp: Date.now(),
      mode: result.mode || 'Mock Exam', // 'Mock Exam' or 'Chapter Practice'
      chapterId: result.chapterId || null,
      chapterName: result.chapterName || 'All Chapters',
      score: result.score,
      total: result.total,
      percentage: Math.round((result.score / result.total) * 100),
      passed: result.score >= Math.ceil(result.total * 0.65), // >= 65% is PASS
      timeSpentSeconds: result.timeSpentSeconds || 0,
      userAnswers: result.userAnswers || {}
    };
    history.unshift(newEntry); // Newest first
    localStorage.setItem(STORAGE_KEYS.EXAM_HISTORY, JSON.stringify(history));

    // Also update chapter progress if applicable
    if (result.chapterId) {
      this.updateChapterScore(result.chapterId, newEntry.percentage);
    }
    return newEntry;
  },

  clearExamHistory() {
    localStorage.removeItem(STORAGE_KEYS.EXAM_HISTORY);
  },

  // Chapter Progress
  getChapterProgress() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHAPTER_PROGRESS);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  updateChapterScore(chapterId, percentage) {
    const progress = this.getChapterProgress();
    if (!progress[chapterId]) {
      progress[chapterId] = {
        attempts: 0,
        bestScore: 0,
        lastScore: 0,
        scores: []
      };
    }
    progress[chapterId].attempts += 1;
    progress[chapterId].lastScore = percentage;
    if (percentage > progress[chapterId].bestScore) {
      progress[chapterId].bestScore = percentage;
    }
    progress[chapterId].scores.push(percentage);
    localStorage.setItem(STORAGE_KEYS.CHAPTER_PROGRESS, JSON.stringify(progress));
  },

  // Question Bookmarks
  getBookmarks() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  toggleBookmark(questionId) {
    const bookmarks = this.getBookmarks();
    const index = bookmarks.indexOf(questionId);
    if (index > -1) {
      bookmarks.splice(index, 1);
    } else {
      bookmarks.push(questionId);
    }
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    return bookmarks.includes(questionId);
  },

  isBookmarked(questionId) {
    return this.getBookmarks().includes(questionId);
  },

  // Flashcards Mastered Tracking
  getFlashcardStatus() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FLASHCARD_STATUS);
      return data ? JSON.parse(data) : {}; // { fc_1: 'mastered' | 'review' }
    } catch (e) {
      return {};
    }
  },

  setFlashcardStatus(cardId, status) {
    const statusMap = this.getFlashcardStatus();
    statusMap[cardId] = status;
    localStorage.setItem(STORAGE_KEYS.FLASHCARD_STATUS, JSON.stringify(statusMap));
  }
};
