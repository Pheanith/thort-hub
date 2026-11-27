// Storage helper with IndexedDB for storing temporary photo strips and BTS videos reliably
const DB_NAME = 'thorthub_booth_db';
const DB_VERSION = 1;
const STORE_PHOTOS = 'photos';
const STORE_VIDEOS = 'videos';

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_VIDEOS)) {
        db.createObjectStore(STORE_VIDEOS, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function savePhotoStrip({ id, dataUrl, themeId, themeName, layout, timestamp, caption }) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    const store = tx.objectStore(STORE_PHOTOS);
    const item = {
      id: id || `photo_${Date.now()}`,
      dataUrl,
      themeId,
      themeName,
      layout,
      timestamp: timestamp || new Date().toISOString(),
      caption: caption || ''
    };
    await new Promise((res, rej) => {
      const req = store.put(item);
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
    return item;
  } catch (err) {
    console.error('Failed to save photo strip in IndexedDB:', err);
    // fallback to localStorage for light metadata
    return null;
  }
}

export async function getAllSavedPhotos() {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_PHOTOS, 'readonly');
    const store = tx.objectStore(STORE_PHOTOS);
    return new Promise((res, rej) => {
      const req = store.getAll();
      req.onsuccess = () => {
        const results = req.result || [];
        results.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        res(results);
      };
      req.onerror = () => rej(req.error);
    });
  } catch (err) {
    console.error('Failed to get photos from IndexedDB:', err);
    return [];
  }
}

export async function deleteSavedPhoto(id) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    const store = tx.objectStore(STORE_PHOTOS);
    await new Promise((res, rej) => {
      const req = store.delete(id);
      req.onsuccess = () => res();
      req.onerror = () => rej(req.error);
    });
    return true;
  } catch (err) {
    console.error('Failed to delete photo from IndexedDB:', err);
    return false;
  }
}

export async function saveSessionVideo({ id, videoBlob, timestamp, duration }) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_VIDEOS, 'readwrite');
    const store = tx.objectStore(STORE_VIDEOS);
    const item = {
      id: id || `video_${Date.now()}`,
      videoBlob,
      timestamp: timestamp || new Date().toISOString(),
      duration: duration || 0
    };
    await new Promise((res, rej) => {
      const req = store.put(item);
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
    return item;
  } catch (err) {
    console.error('Failed to save session video in IndexedDB:', err);
    return null;
  }
}

export async function getAllSavedVideos() {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_VIDEOS, 'readonly');
    const store = tx.objectStore(STORE_VIDEOS);
    return new Promise((res, rej) => {
      const req = store.getAll();
      req.onsuccess = () => {
        const results = req.result || [];
        results.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        res(results);
      };
      req.onerror = () => rej(req.error);
    });
  } catch (err) {
    console.error('Failed to get videos from IndexedDB:', err);
    return [];
  }
}

export async function deleteSavedVideo(id) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_VIDEOS, 'readwrite');
    const store = tx.objectStore(STORE_VIDEOS);
    await new Promise((res, rej) => {
      const req = store.delete(id);
      req.onsuccess = () => res();
      req.onerror = () => rej(req.error);
    });
    return true;
  } catch (err) {
    console.error('Failed to delete video from IndexedDB:', err);
    return false;
  }
}
