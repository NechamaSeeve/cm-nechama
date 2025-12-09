import DynamicPage from './[...slug]/page';

export default function Page() {
  return <DynamicPage params={{ slug: ['home'] }} />;
}
