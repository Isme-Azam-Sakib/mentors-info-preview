const STORAGE_KEY = "batch_schedule_recently_searched";
const MAX_ITEMS = 5;

export const saveRecentlySearched = (location, course) => {
  if (!location || !course) return;
  
  try {
    const existing = getRecentlySearched();
    const newItem = {
      location,
      course,
      timestamp: new Date().toISOString(),
      id: `${location}_${course}_${Date.now()}`
    };
    
    const filtered = existing.filter(
      item => !(item.location === location && item.course === course)
    );
    
    const updated = [newItem, ...filtered].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Error saving recently searched:", error);
  }
};

export const getRecentlySearched = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading recently searched:", error);
    return [];
  }
};
