import { usePage } from '@inertiajs/react';
import { ChevronDown, Plus } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { ButtonGroup } from '../../components/ui/button-group';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../../components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { CategoryDialog } from './category-create-dialog';
import { CurrenciesDialog } from './currencies-create-dialog';
import { WalletDialog } from './wallet-create-dialog';

type Currencies = {
    id: string;
    name: string;
    code: string;
    symbol: string;
};

export function TransactionDialog() {
    const { currencies } = usePage<{ currencies: Currencies[] }>().props;

    return (
        <Dialog>
            <ButtonGroup>
                <DialogTrigger asChild>
                    <Button variant="outline">
                        <Plus />
                        Add transaction
                    </Button>
                </DialogTrigger>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="outline">
                            <ChevronDown className="" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="-translate-x-6">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-xs font-medium text-gray-400">
                                Create
                            </DropdownMenuLabel>
                            <DropdownMenuItem
                                onClick={(e) => e.preventDefault()}
                            >
                                <WalletDialog currencies={currencies} />
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={(e) => e.preventDefault()}
                            >
                                <CurrenciesDialog />
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={(e) => e.preventDefault()}
                            >
                                <CategoryDialog />
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </ButtonGroup>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Transaction</DialogTitle>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
