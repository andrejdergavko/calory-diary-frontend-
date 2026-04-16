import { StyleSheet, Text, View } from 'react-native';

export default function Statistics() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>statistics</Text>
    </View>
  );
}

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
