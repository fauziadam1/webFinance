import { useForm } from '@inertiajs/react';
import { ChartColumnStacked } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from './ui/dialog';
import { Input } from './ui/input';
import { Spinner } from './ui/spinner';

type Type = 'Expanse' | 'Income';

type Category = {
    name: string;
    icon: string;
    type: Type;
};

export function CategoryDialog() {
    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } =
        useForm<Category>({
            name: '',
            icon: '',
            type: 'Income',
        });

    function submit() {
        post('/', {
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <span className="flex items-center gap-1 text-sm font-medium">
                    <ChartColumnStacked />
                    Category
                </span>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create Category</DialogTitle>
                </DialogHeader>
                <form>
                    <div className="space-y-2">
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
                    <Button
                        type="submit"
                        onClick={() => submit}
                        disabled={processing}
                    >
                        {processing ? <Spinner /> : ''}
                        Create
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
