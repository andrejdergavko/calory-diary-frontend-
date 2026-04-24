'use no memo';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import { WIDGET_ADD_MEAL_URI, WIDGET_OPEN_URI_ACTION } from '../../constants';

const WAddMealButton = () => {
  return (
    <FlexWidget
      clickAction={WIDGET_OPEN_URI_ACTION}
      clickActionData={{ uri: WIDGET_ADD_MEAL_URI }}
      style={{
        width: 80,
        height: 'match_parent',
        borderRadius: 19,
        backgroundColor: '#191919',
        borderWidth: 1,
        borderColor: '#151515',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <TextWidget
        text="+"
        style={{
          fontSize: 24,
          color: '#FFFFFF',
          fontWeight: '200',
        }}
      />
    </FlexWidget>
  );
};

export default WAddMealButton;
