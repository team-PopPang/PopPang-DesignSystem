import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangDropdownMenu, PopPangFilterChip} from '@team-poppang/poppang-design-react-native-components';

const CATEGORIES = [
  {value: 'fashion', label: '패션'},
  {value: 'beauty', label: '뷰티'},
  {value: 'food', label: '음식'},
  {value: 'character', label: '캐릭터'},
];

export default function DropdownMenuPreview() {
  const [open, setOpen] = useState(true);
  const [applied, setApplied] = useState(['fashion']);
  return (
    <View style={{gap: 6}}>
      <PopPangFilterChip label="카테고리" selected={applied.length > 0} expanded={open} onPress={() => setOpen(!open)} />
      {open && (
        <PopPangDropdownMenu
          label="카테고리"
          options={CATEGORIES}
          selected={applied}
          onApply={values => {
            setApplied(values);
            setOpen(false);
          }}
        />
      )}
    </View>
  );
}
