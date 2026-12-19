import React, {useState} from 'react';
import {PopPangCalendar} from '@team-poppang/poppang-design-react-native-components';

const COUNTS = {'2025-12-03': 4, '2025-12-12': 12, '2025-12-15': 7, '2025-12-24': 21, '2025-12-25': 18};

export default function CalendarPreview() {
  const [date, setDate] = useState('2025-12-15');
  return <PopPangCalendar selected={date} onSelect={setDate} counts={COUNTS} />;
}
