import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TaskView from '@/components/ui/tasks/task-view';
import { Text } from '@/components/ui/text';
import { TaskTab } from '@/models/enum';
import { Link, Stack } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { useState } from 'react';
import { Image, type ImageStyle, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  title: 'React Native Reusables',
  headerTransparent: false,
  headerRight: () => <ThemeToggle />,
};

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};

export default function Screen() {
  const { colorScheme } = useColorScheme();
  const [currTab, setCurrTab] = useState(TaskTab.Daily.toString());
  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <SafeAreaView>
        <Tabs value={currTab} onValueChange={setCurrTab}>
          <TabsContent value={TaskTab.Daily}>
            <TaskView tab={TaskTab.Daily} />
          </TabsContent>
          <TabsContent value={TaskTab.Todo}>
            <TaskView tab={TaskTab.Todo} />
          </TabsContent>
          <TabsContent value={TaskTab.Rewards}>Change your password here.</TabsContent>
          <TabsList className="fixed bottom-0 flex h-16 w-full justify-around lg:justify-center lg:gap-4">
            {Object.values(TaskTab).map((t) => {
              return (
                <TabsTrigger value={t} className="w-1/3 lg:w-auto lg:p-16">
                  {t}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
      </SafeAreaView>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
