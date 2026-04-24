import { HelloWidget } from '@/modules/widget/HeloWidget';
import { Text } from '@/shared/componens/ui/text';
import { StyleSheet, View } from 'react-native';
import { WidgetPreview } from 'react-native-android-widget';

export const StatisticsPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>StatisticsPage</Text>
      <View style={styles.container}>
        <WidgetPreview
          renderWidget={() => <HelloWidget />}
          width={320}
          height={200}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E6F4FE',
  },
  text: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
