import Image from 'next/image';
import Button from './components/Button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-10 space-y-10 bg-gray-100">
      <Button variant="contained" color="primary">
        Login
      </Button>
      <Button variant="outlined" color="primary">
        Login
      </Button>
      <Button variant="text" color="primary">
        Login
      </Button>

      <Button variant="contained" color="secondary">
        Login
      </Button>
      <Button variant="outlined" color="secondary">
        Login
      </Button>
      <Button variant="text" color="secondary">
        Login
      </Button>

      <Button variant="contained" color="tertiary">
        Login
      </Button>
      <Button variant="outlined" color="tertiary">
        Login
      </Button>
      <Button variant="text" color="tertiary">
        Login
      </Button>
      <button className="bg-primary text-secondary px-4 py-2 rounded">Test</button>
    </div>
  );
}
