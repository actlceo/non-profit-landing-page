import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { X, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect } from "react";

interface GoogleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GoogleFormModal({ isOpen, onClose }: GoogleFormModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Open the Google Form in a new window with specific dimensions
      const width = 800;
      const height = 900;
      const left = (window.screen.width - width) / 2;
      const top = (window.screen.height - height) / 2;

      const popup = window.open(
        "https://forms.gle/faFoMkpjh2UUdVMSA",
        "GoogleFormPopup",
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
      );

      // Focus the popup window
      if (popup) {
        popup.focus();
      }

      // Close the modal after opening the form
      setTimeout(() => {
        onClose();
      }, 500);
    }
  }, [isOpen, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
            <ExternalLink className="h-6 w-6 text-primary" />
            Opening Form...
          </DialogTitle>
          <DialogDescription>
            The Google Form is opening in a new window. If it doesn't open
            automatically, please check your popup blocker settings.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 text-center">
          <p className="text-muted-foreground mb-4">
            If the form didn't open, click the button below:
          </p>
          <Button
            onClick={() => {
              window.open("https://forms.gle/faFoMkpjh2UUdVMSA", "_blank");
              onClose();
            }}
            className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Open Form
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
