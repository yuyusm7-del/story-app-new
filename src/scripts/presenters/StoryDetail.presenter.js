import storyApi from '../../services/api.js';
import { showToast } from '../../utils/index.js';

export default class StoryDetailPresenter {
  constructor({ page, model }) {
    this._page = page;
    this._model = model; // model di sini adalah SavedStoryModel
    this._story = null;
  }

  async init(storyId) {
    this._page.showLoading();
    try {
      // --- LOGIKA ONLINE ---
      const response = await storyApi.getStoryDetail(storyId);
      if (response.error) throw new Error(response.message);
      this._story = response.story;
    } catch (error) {
      // --- LOGIKA FALLBACK OFFLINE ---
      console.warn('Gagal fetch dari API, mencoba mengambil dari DB.', error);
      this._story = await this._model.isStorySaved(storyId); // Ambil data dari DB
      if (!this._story) {
        this._page.showError('Gagal memuat cerita. Periksa koneksi internet atau data simpanan Anda.');
        return;
      }
    }

    // Lanjutkan render setelah mendapatkan data (baik dari API maupun DB)
    const isSaved = await this._model.isStorySaved(storyId);
    this._page.renderStory(this._story, isSaved);
    this._page.bindSaveButtonListener(() => this._handleSaveStory());
  }

  async _handleSaveStory() {
    try {
      await this._model.saveStory(this._story);
      this._page.updateSaveButtonState(true);
      showToast('Cerita berhasil disimpan!');
    } catch (error) {
      showToast('Gagal menyimpan cerita: ' + error.message, 'error');
    }
  }
}