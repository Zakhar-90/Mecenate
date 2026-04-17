import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@mecenate/user_id";

/**
 * Simple UUID v4 generator
 * Doesn't require native modules
 */
const generateUUID = (): string => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const getUserId = async (): Promise<string> => {
  try {
    const savedId = await AsyncStorage.getItem(STORAGE_KEY);

    if (savedId) {
      console.log("📱 Using saved user ID:", savedId);
      return savedId;
    }

    const newId = generateUUID();
    await AsyncStorage.setItem(STORAGE_KEY, newId);
    console.log("🆕 Generated new user ID:", newId);

    return newId;
  } catch (error) {
    console.warn("⚠️ AsyncStorage failed, using temporary ID");
    return generateUUID();
  }
};

export const resetUserId = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    console.log("🔄 User ID reset");
  } catch (error) {
    console.error("Failed to reset user ID:", error);
  }
};
