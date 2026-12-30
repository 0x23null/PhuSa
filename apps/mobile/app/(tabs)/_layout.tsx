import { Tabs, useRouter } from 'expo-router';
import React from 'react';
import { AtlasBottomNav, TabKey } from '@/components/AtlasBottomNav';
import { useAppState } from '@/state/AppStateContext';
import { colors } from '@/theme/tokens';

export default function TabsLayout() {
  const router = useRouter();
  const { triggerAskRipple, setMascotMood } = useAppState();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.warmIvory },
      }}
      tabBar={({ state, navigateToTab }) => {
        const currentRoute = state.routes[state.index];
        const routeName = (currentRoute?.name || 'index') as TabKey;
        return (
          <AtlasBottomNav
            activeTab={routeName}
            onSelectTab={(key) => {
              const target = state.routes.find((r) => r.name === key);
              if (target) navigateToTab(target.key);
            }}
            onPressAsk={(cx, cy) => {
              triggerAskRipple(cx, cy, () => {
                router.push('/assistant-hub');
                setTimeout(() => setMascotMood('idle'), 600);
              });
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Trang chủ' }} />
      <Tabs.Screen name="workout" options={{ title: 'Tập luyện' }} />
      <Tabs.Screen name="progress" options={{ title: 'Tiến độ' }} />
      <Tabs.Screen name="profile" options={{ title: 'Cá nhân' }} />
    </Tabs>
  );
}
