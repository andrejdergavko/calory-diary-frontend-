import {
  ListRenderItemInfo,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from 'react-native';
import { RowMap, SwipeListView, SwipeRow } from 'react-native-swipe-list-view';
import { BodyRow } from './rows/BodyRow';
import { PartOfDay } from './rows/PartOfDay';
import { FoodTableData, TableData, TableDataType } from './types';
import { Icon } from '@/shared/componens/ui/icon';
import { Edit2, Trash2 } from 'lucide-react-native';
import { ButtonSpinner } from '@/shared/componens/ui/button';

interface DiaryTableViewProps {
  data: TableData[];
  onDelete?: (entry: FoodTableData) => void;
  onEdit?: (entry: FoodTableData) => void;
  isDeleting?: boolean;
  isEditing?: boolean;
}

const getRowKey = (item: TableData) =>
  item.type === TableDataType.Category
    ? `category-${item.data.category}}`
    : `food-${item.data.id}}`;

const closeRow = (rowMap: RowMap<TableData> | undefined, rowKey: string) => {
  if (rowMap?.[rowKey]) {
    rowMap[rowKey].closeRow();
  }
};

export const DiaryTableView = ({
  data,
  onDelete,
  onEdit,
  isDeleting,
  isEditing,
}: DiaryTableViewProps) => {
  const handleDelete = (
    rowMap: RowMap<TableData> | undefined,
    rowKey: string,
    item: TableData,
  ) => {
    if (item.type === TableDataType.Food) {
      onDelete?.(item);
    }
  };

  const handleEdit = (
    rowMap: RowMap<TableData> | undefined,
    rowKey: string,
    item: TableData,
  ) => {
    closeRow(rowMap, rowKey);

    if (item.type === TableDataType.Food) {
      onEdit?.(item);
    }
  };

  const renderItem = (
    rowData: ListRenderItemInfo<TableData>,
    rowMap?: RowMap<TableData>,
  ) => {
    const { item } = rowData;
    const rowKey = getRowKey(item);
    const isCategory = item.type === TableDataType.Category;

    const hiddenContent = isCategory ? (
      <View />
    ) : (
      <View className="flex-1 flex-row items-center justify-between px-[12px]">
        <TouchableOpacity
          className="absolute inset-y-0  flex w-[70px] items-center justify-center bg-yellow-400"
          onPress={() => handleEdit(rowMap, rowKey, item)}
        >
          {isEditing ? (
            <ButtonSpinner color="white" />
          ) : (
            <Icon as={Edit2} size="xl" color="white" />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          className="absolute inset-y-0 right-0 flex w-[70px] items-center justify-center bg-red-600"
          onPress={() => handleDelete(rowMap, rowKey, item)}
        >
          {isDeleting ? (
            <ButtonSpinner color="white" />
          ) : (
            <Icon as={Trash2} size="xl" color="white" />
          )}
        </TouchableOpacity>
      </View>
    );

    return (
      // @ts-expect-error - SwipeRow is not typed correctly
      <SwipeRow
        leftOpenValue={70}
        rightOpenValue={-70}
        stopLeftSwipe={70}
        stopRightSwipe={-70}
        disableLeftSwipe={isCategory}
        disableRightSwipe={isCategory}
        closeOnRowPress={!isCategory}
        swipeToOpenPercent={50}
        preview={false}
      >
        {hiddenContent}
        <TouchableHighlight
          underlayColor="white"
          onPress={() => console.log('row pressed')}
          className="items-center justify-center"
        >
          {isCategory ? (
            <PartOfDay partOfDay={item.data.label} />
          ) : (
            <BodyRow key={item.data.id} data={item.data} />
          )}
        </TouchableHighlight>
      </SwipeRow>
    );
  };

  if (!data.length) {
    return (
      <View className="flex-1 items-center justify-center px-4 py-8">
        <Text className="text-center text-sm text-typography-500">
          Нет записей
        </Text>
      </View>
    );
  }

  return (
    <SwipeListView
      data={data}
      extraData={{ isDeleting, isEditing }}
      keyExtractor={getRowKey}
      renderItem={renderItem}
      contentContainerStyle={{ paddingBottom: 150 }}
    />
  );
};
