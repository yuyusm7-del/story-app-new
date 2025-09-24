import { openDB } from 'idb';

const DATABASE_NAME = 'story-app-db';
const DATABASE_VERSION = 1;
const STORY_STORE_NAME = 'stories';
const SYNC_STORE_NAME = 'sync-posts';

// Inisialisasi database
const dbPromise = openDB(DATABASE_NAME, DATABASE_VERSION, {
  upgrade(database) {
    database.createObjectStore(STORY_STORE_NAME, { keyPath: 'id' });
    database.createObjectStore(SYNC_STORE_NAME, {
      keyPath: 'id',
      autoIncrement: true,
    });
  },
});

const StoryDb = {
  /**
   * Mengambil semua cerita dari IndexedDB. (Read)
   */
  async getAllStories() {
    return (await dbPromise).getAll(STORY_STORE_NAME);
  },

  /**
   * Mengambil satu cerita berdasarkan ID dari IndexedDB. (Read)
   */
  async getStory(id) {
    return (await dbPromise).get(STORY_STORE_NAME, id);
  },

  /**
   * Menyimpan atau memperbarui satu cerita di IndexedDB. (Create/Update)
   */
  async putStory(story) {
    if (!story || !story.id) {
        throw new Error('Data cerita tidak valid untuk disimpan.');
    }
    return (await dbPromise).put(STORY_STORE_NAME, story);
  },

  /**
   * Menghapus satu cerita berdasarkan ID dari IndexedDB. (Delete)
   * --- FUNGSI BARU YANG DITAMBAHKAN ---
   */
  async deleteStory(id) {
    return (await dbPromise).delete(STORY_STORE_NAME, id);
  },

  /**
   * Menyimpan banyak cerita sekaligus (bulk) ke IndexedDB.
   */
  async putAllStories(stories) {
    if (!stories || stories.length === 0) return;
    const tx = (await dbPromise).transaction(STORY_STORE_NAME, 'readwrite');
    for (const story of stories) {
      tx.store.put(story);
    }
    await tx.done;
  },

  // --- Fungsi untuk Outbox Sinkronisasi (sudah benar) ---

  async addPostToSync(post) {
    return (await dbPromise).add(SYNC_STORE_NAME, post);
  },
  async getAllSyncPosts() {
    return (await dbPromise).getAll(SYNC_STORE_NAME);
  },
  async deleteSyncPost(id) {
    return (await dbPromise).delete(SYNC_STORE_NAME, id);
  },
};

export default StoryDb;