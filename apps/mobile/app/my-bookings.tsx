import { Redirect } from 'expo-router';
export default function PreviousRoute() {
  return <Redirect href={{ pathname: '/booking', params: { section: '2' } }} />;
}
