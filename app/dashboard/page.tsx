import { redirect } from 'next/navigation';
import { getUser } from '../lib/dal';
export default async function Page() {
  const session = await getUser();
  const userRole = session?.role;

  if (userRole === 'admin') {
    redirect('/adminDashBoard');
  } else if (userRole === 'user') {
    redirect('/userDashBoard');
  } else {
    redirect('/login');
  }
}
