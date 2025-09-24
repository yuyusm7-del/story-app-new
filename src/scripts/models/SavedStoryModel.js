import StoryDb from '../utils/db-helper.js';

class SavedStoryModel {
  /**
   * Menyimpan sebuah cerita ke IndexedDB. (Create)
   * @param {object} story - Objek cerita yang akan disimpan.
   */
  async saveStory(story) {
    if (!story || !story.id) {
      throw new Error('Data cerita tidak valid.');
    }
    return StoryDb.putStory(story);
  }

  /**
   * Mengambil semua cerita yang tersimpan dari IndexedDB. (Read)
   */
  async getAllSavedStories() {
    return StoryDb.getAllStories();
  }

  /**
   * Menghapus sebuah cerita dari IndexedDB berdasarkan ID. (Delete)
   * @param {string} id - ID dari cerita yang akan dihapus.
   */
  async deleteStory(id) {
    return StoryDb.deleteStory(id);
  }

  /**
   * Memeriksa apakah sebuah cerita sudah tersimpan di IndexedDB.
   * @param {string} id - ID cerita yang akan diperiksa.
   * @returns {Promise<boolean>}
   */
  async isStorySaved(id) {
    const story = await StoryDb.getStory(id);
    return !!story; // Mengembalikan true jika cerita ada, false jika tidak
  }
}

export default new SavedStoryModel();