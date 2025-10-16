import { TaskTab } from '@/models/enum';
import { Card, CardContent, CardHeader } from '../card';
import { Text } from '../text';
import { View } from 'react-native';

type Props = {
  tab: TaskTab;
};
export default function TaskView({ tab }: Props) {
  return (
    <>
      <View className="gap-2 px-3 py-2">
        <Card className="h-[8rem] p-0">
          <CardContent className="grid h-full content-center">
            <Text className="text-center text-2xl uppercase tracking-wide">{tab}</Text>
          </CardContent>
        </Card>
        <Card className="h-[8rem] p-0">
          <CardHeader className="text-right">Actions</CardHeader>
          <CardContent className="grid content-center">
            <Text className="text-left text-2xl tracking-wide">Task</Text>
          </CardContent>
        </Card>
      </View>
    </>
  );
}
