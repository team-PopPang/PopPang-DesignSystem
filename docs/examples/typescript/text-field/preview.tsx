import { useState } from 'react';
import { PopPangTextField } from '../../../registry/typescript/PopPangTextField';

export default function TextFieldPreview() {
  const [name, setName] = useState('팝팡');
  const status = name === '' ? 'none' : name.length >= 2 ? 'success' : 'error';
  return <PopPangTextField value={name} onChange={setName} placeholder="닉네임(두 글자 이상)" status={status} />;
}
