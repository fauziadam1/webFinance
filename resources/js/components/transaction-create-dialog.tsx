import { ChevronDown, Plus } from 'lucide-react';
import { CategoryDialog } from './category-create-dialog';
import { CurrenciesDialog } from './currencies-create-dialog';
import { Button } from './ui/button';
import { ButtonGroup } from './ui/button-group';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from './ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { WalletDialog } from './wallet-create-dialog';

export function TransactionDialog() {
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
                                <WalletDialog />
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
                <form></form>
            </DialogContent>
        </Dialog>
    );
}
