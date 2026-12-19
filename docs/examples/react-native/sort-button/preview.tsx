import React, {useState} from 'react';
import {Modal, View} from 'react-native';
import {PopPangSelectSheet, PopPangSortButton} from '@team-poppang/poppang-design-react-native-components';

const SORTS = [
  {value: 'newest', label: '최신순'},
  {value: 'closingSoon', label: '마감순'},
  {value: 'mostFavorited', label: '찜순'},
  {value: 'mostViewed', label: '조회순'},
];

export default function SortButtonPreview() {
  const [sort, setSort] = useState('newest');
  const [open, setOpen] = useState(false);
  return (
    <>
      <PopPangSortButton label={SORTS.find(option => option.value === sort)!.label} onPress={() => setOpen(true)} />
      <Modal animationType="slide" onRequestClose={() => setOpen(false)} transparent visible={open}>
        <View style={{flex: 1, justifyContent: 'flex-end'}}>
          <PopPangSelectSheet title="정렬" options={SORTS} selected={sort} onSelect={setSort} onClose={() => setOpen(false)} />
        </View>
      </Modal>
    </>
  );
}
