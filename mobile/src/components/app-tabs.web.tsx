import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, Text, StyleSheet } from 'react-native';

import { VelaColors } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList style={styles.tabListContainer}>
          <TabTrigger name="chats" href="/chats" asChild>
            <TabButton>Чаты</TabButton>
          </TabTrigger>
          <TabTrigger name="index" href="/" asChild>
            <TabButton>Свайпы</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton>Профиль</TabButton>
          </TabTrigger>
      </TabList>
    </Tabs>
  );
}

function TabButton({ children, isFocused, ref: _tabRef, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable
      {...props}
      style={[styles.tabButton, isFocused && styles.tabButtonActive]}>
      <Text style={[styles.label, isFocused && styles.labelActive]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
  },
  tabListContainer: {
    position: 'absolute',
    bottom: 14,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 7,
    gap: 4,
    width: '92%',
    maxWidth: 440,
    borderRadius: 28,
    backgroundColor: '#282133',
    borderWidth: 1,
    borderColor: VelaColors.border,
  },
  tabButton: {
    flex: 1,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  tabButtonActive: {
    backgroundColor: '#40334F',
  },
  label: {
    color: VelaColors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  labelActive: {
    color: VelaColors.peach,
  },
});
