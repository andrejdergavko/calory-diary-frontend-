import { Pressable, StyleSheet, Text, View } from 'react-native';

export const Button = (props: { label: string }) => {
  return (
    <View>
      <Pressable
        onPress={() => {
          alert('Button pressed');
        }}
        style={styles.button}
      >
        <Text>{props.label}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'lightsteelblue',
    width: 120,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});
