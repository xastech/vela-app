import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  type TabTriggerSlotProps,
  type TabListProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import { Pressable, View, StyleSheet } from 'react-native';

import { VelaColors } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="chats" href="/chats" asChild>
            <TabButton icon="bubble.left.and.bubble.right">Чаты</TabButton>
          </TabTrigger>
          <TabTrigger name="index" href="/" asChild>
            <TabButton icon="heart">Свайпы</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton icon="person.crop.circle">Профиль</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

function TabButton({
  children,
  isFocused,
  icon,
  ...props
}: TabTriggerSlotProps & { icon: string }) {
  return (
    <Pressable
      {...props}
      style={[styles.tabButton, isFocused && styles.tabButtonActive]}>
      <SymbolView
        name={{ ios: icon, web: icon }}
        tintColor={isFocused ? VelaColors.peach : VelaColors.textMuted}
        size={18}
      />
      <View>
        <View style={styles.labelWrap}>
          <View style={styles.labelText}>
            {children}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      {props.children}
    </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    borderRadius: 22,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  tabButtonActive: {
    backgroundColor: '#40334F',
  },
  labelWrap: {
    alignItems: 'center',
  },
  labelText: {
    color: VelaColors.text,
    fontSize: 12,
    fontWeight: '600',
  },
});
