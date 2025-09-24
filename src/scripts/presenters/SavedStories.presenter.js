import { showToast } from '../utils/index.js';

class SavedStoriesPresenter {
  constructor({ page, model }) {
    this._page = page; // Berinteraksi dengan 'Page'
    this._model = model;

    // Daftarkan handler untuk event dari Page
    this._page.bindDeleteStoryListener((id) => this._handleDeleteStory(id));
  }

  async init() {
    await this._loadStories();
  }

  async _loadStories() {
    const stories = await this._model.getAllSavedStories();
    this._page.renderStories(stories);
  }

  async _handleDeleteStory(id) {
    if (confirm('Apakah Anda yakin ingin menghapus cerita ini dari daftar simpan?')) {
      try {
        await this._model.deleteStory(id);
        showToast('Cerita berhasil dihapus.');
        // Muat ulang daftar cerita setelah menghapus
        await this._loadStories();
      } catch (error) {
        showToast('Gagal menghapus cerita.', 'error');
      }
    }
  }
}

export default SavedStoriesPresenter;