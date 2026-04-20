import { Text } from '@/shared/componens/ui/text';
import { StyleSheet, View } from 'react-native';

export const StatisticsPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>StatisticsPage</Text>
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
