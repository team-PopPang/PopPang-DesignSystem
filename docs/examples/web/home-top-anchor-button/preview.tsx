import { PopPangHomeTopAnchorButton } from '@team-poppang/poppang-design-react/app';

export default function HomeTopAnchorButtonPreview() {
  return <PopPangHomeTopAnchorButton onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />;
}
