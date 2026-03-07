import { useForm } from '@inertiajs/react';
import { ChartColumnStacked } from 'lucide-react';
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

type Type = 'Expense' | 'Income';

type Category = {
    name: string;
    icon: string;
    type: Type;
};

export function CategoryDialog() {
    const [open, setOpen] = useState(false);
    const types: Type[] = ['Expense', 'Income'];

    const { data, setData, post, processing, errors, reset } =
        useForm<Category>({
            name: '',
            icon: '',
            type: types[1],
        });

    function submit() {
        post('/category', {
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
                    <DialogTitle>Add Category</DialogTitle>
                    <DialogDescription>Create your own category </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Name</label>
                        <Input
                            name="name"
                            value={data.name}
                            onKeyDown={(e) => e.stopPropagation()}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Icon</label>
                        <Input
                            name="icon"
                            value={data.icon}
                            onChange={(e) => setData('icon', e.target.value)}
                        />
                        {errors.icon && (
                            <p className="text-sm text-destructive">
                                {errors.icon}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Type</label>
                        <Select
                            value={data.type}
                            onValueChange={(value) =>
                                setData('type', value as Type)
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                                {types.map((t) => (
                                    <SelectItem
                                        key={t}
                                        value={t}
                                        className="font-medium"
                                    >
                                        {t}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.type && (
                            <p className="text-sm text-destructive">
                                {errors.type}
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
