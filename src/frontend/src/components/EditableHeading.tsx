import { useState, useRef, useEffect } from 'react';
import { useEditHeading } from '../hooks/useQueries';
import { Pencil, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

interface EditableHeadingProps {
  initialHeading: string;
}

export default function EditableHeading({ initialHeading }: EditableHeadingProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [headingText, setHeadingText] = useState(initialHeading);
  const [tempText, setTempText] = useState(initialHeading);
  const inputRef = useRef<HTMLInputElement>(null);
  const editHeading = useEditHeading();

  useEffect(() => {
    setHeadingText(initialHeading);
    setTempText(initialHeading);
  }, [initialHeading]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
    setTempText(headingText);
  };

  const handleSave = async () => {
    if (tempText.trim().length === 0) {
      toast.error('Heading cannot be empty');
      return;
    }

    if (tempText === headingText) {
      setIsEditing(false);
      return;
    }

    try {
      await editHeading.mutateAsync(tempText);
      setHeadingText(tempText);
      setIsEditing(false);
      toast.success('Heading updated!');
    } catch (error) {
      toast.error('Failed to update heading');
    }
  };

  const handleCancel = () => {
    setTempText(headingText);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="flex items-center gap-2">
        <Input
          ref={inputRef}
          value={tempText}
          onChange={(e) => setTempText(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={100}
          className="text-2xl md:text-3xl font-bold h-auto py-2 px-3 bg-background/80 border-2 border-primary focus-visible:ring-2"
          disabled={editHeading.isPending}
        />
        <div className="flex gap-1 shrink-0">
          <Button
            onClick={handleSave}
            disabled={editHeading.isPending}
            size="icon"
            variant="default"
            className="h-10 w-10 rounded-lg"
          >
            {editHeading.isPending ? (
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <Check className="w-5 h-5" />
            )}
          </Button>
          <Button
            onClick={handleCancel}
            disabled={editHeading.isPending}
            size="icon"
            variant="outline"
            className="h-10 w-10 rounded-lg"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 group">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground flex-1 break-words">
        {headingText}
      </h2>
      <Button
        onClick={handleEdit}
        size="icon"
        variant="ghost"
        className="h-10 w-10 rounded-lg opacity-60 group-hover:opacity-100 transition-opacity shrink-0"
      >
        <Pencil className="w-5 h-5" />
      </Button>
    </div>
  );
}
