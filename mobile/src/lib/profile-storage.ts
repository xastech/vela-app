import AsyncStorage from '@react-native-async-storage/async-storage';

import type { VelaProfileDraft } from '@/components/profile-onboarding';

const PROFILE_STORAGE_KEY = '@vela/profile-draft/v1';

export async function loadProfile(): Promise<VelaProfileDraft | null> {
  const stored = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
  if (!stored) return null;

  try {
    const parsed = JSON.parse(stored) as Partial<VelaProfileDraft>;
    if (
      typeof parsed.name !== 'string' ||
      typeof parsed.age !== 'string' ||
      typeof parsed.city !== 'string'
    ) {
      return null;
    }

    return {
      name: parsed.name,
      age: parsed.age,
      city: parsed.city,
      height: typeof parsed.height === 'string' ? parsed.height : '',
      bodyType: typeof parsed.bodyType === 'string' ? parsed.bodyType : '',
      religion: typeof parsed.religion === 'string' ? parsed.religion : typeof parsed.worldview === 'string' ? parsed.worldview : '',
      about: typeof parsed.about === 'string' ? parsed.about : '',
      interests: Array.isArray(parsed.interests)
        ? parsed.interests.filter((item): item is string => typeof item === 'string')
        : [],
      intentions: Array.isArray(parsed.intentions)
        ? parsed.intentions.filter((item): item is string => typeof item === 'string')
        : [],
      photos: Array.isArray(parsed.photos)
        ? parsed.photos.filter((item): item is string => typeof item === 'string')
        : [],
    };
  } catch {
    return null;
  }
}

export async function saveProfile(profile: VelaProfileDraft): Promise<void> {
  await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

export async function removeSavedProfile(): Promise<void> {
  await AsyncStorage.removeItem(PROFILE_STORAGE_KEY);
}
