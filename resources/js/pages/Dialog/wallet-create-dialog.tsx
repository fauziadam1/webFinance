import { useForm } from '@inertiajs/react';
import { Wallet } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../components/ui/select';
import { Spinner } from '../../components/ui/spinner';

type WalletType = {
    name: string;
    currencie_id: string;
};

type Currencies = {
    id: string;
    name: string;
    code: string;
    symbol: string;
};

type WalletDialogProps = {
    currencies: Currencies[];
};

export function WalletDialog({ currencies }: WalletDialogProps) {
    const [open, setOpen] = useState(false);

    const { data, processing, setData, errors, post, reset } =
        useForm<WalletType>({
            name: '',
            currencie_id: '',
        });

    function submit() {
        post('/wallet', {
            onSuccess: () => {
                setOpen(false);
                reset();
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <span className="flex cursor-pointer items-center gap-1 font-medium">
                    <Wallet />
                    Wallet
                </span>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Wallet</DialogTitle>
                    <DialogDescription>
                        Create your own wallet
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Name</label>
                        <Input
                            name="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Currency</label>
                        <Select
                            value={data.currencie_id}
                            onValueChange={(value) =>
                                setData('currencie_id', value)
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select Currency" />
                            </SelectTrigger>
                            <SelectContent>
                                {currencies.map((c) => (
                                    <SelectItem key={c.id} value={String(c.id)}>
                                        {c.code} ({c.symbol})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.currencie_id && (
                            <p className="text-sm text-destructive">
                                {errors.currencie_id}
                            </p>
                        )}
                    </div>
                    <DialogFooter className="flex justify-end gap-2">
                        <DialogClose>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            onClick={submit}
                            disabled={processing}
                        >
                            {processing ? <Spinner /> : ''}
                            Create
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
