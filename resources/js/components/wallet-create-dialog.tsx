import { Wallet } from 'lucide-react';
import { Dialog, DialogTrigger } from './ui/dialog';

export function WalletDialog() {
    return (
        <Dialog>
            <DialogTrigger>
                <span className="flex items-center gap-1 font-medium">
                    <Wallet />
                    Wallet
                </span>
            </DialogTrigger>
        </Dialog>
    );
}
