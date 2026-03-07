import { useForm } from '@inertiajs/react';
import { DollarSign } from 'lucide-react';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { Spinner } from '../../components/ui/spinner';

type C = {
    name: string;
    symbol: string;
    code: string;
};

export function CurrenciesDialog() {
    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<C>({
        name: '',
        symbol: '',
        code: '',
    });

    function submit() {
        post('/currencies', {
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <span className="flex items-center gap-1 font-medium">
                    <DollarSign />
                    Currencies
                </span>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Currencies</DialogTitle>
                    <DialogDescription>
                        Create a currencies ex: USD, IDR, etc
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Name</label>
                        <Input
                            name="name"
                            value={data.name}
                            placeholder="Dollar"
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Symbol</label>
                        <Input
                            name="symbol"
                            value={data.symbol}
                            placeholder="$"
                            onChange={(e) => setData('symbol', e.target.value)}
                        />
                        {errors.symbol && (
                            <p className="text-sm text-destructive">
                                {errors.symbol}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Code</label>
                        <Input
                            name="code"
                            value={data.code}
                            placeholder="USD"
                            onChange={(e) => setData('code', e.target.value)}
                        />
                        {errors.code && (
                            <p className="text-sm text-destructive">
                                {errors.code}
                            </p>
                        )}
                    </div>
                    <DialogFooter>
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
