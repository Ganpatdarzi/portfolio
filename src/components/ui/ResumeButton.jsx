import { Download } from 'lucide-react';
import Button from '../design-system/Button';
import { resume } from '../../data/site';

export default function ResumeButton({ className = '' }) {
  if (!resume) return null;

  return (
    <Button
      variant="secondary"
      as="a"
      href={resume}
      download
      leftIcon={<Download className="h-4 w-4" />}
      className={className}
    >
      Download Resume
    </Button>
  );
}
