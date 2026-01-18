import React from 'react';
import {
	Modal,
	ModalContent,
	ModalTitle,
	ModalTrigger,
} from '@/components/modal';
import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command';

import { SearchIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';


export function SearchModal({
	children,
	data
}) {
	const { theme } = useTheme();
	const [open, setOpen] = React.useState(false);
	const [query, setQuery] = React.useState('');

	React.useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setOpen((open) => !open);
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	return (
		<Modal open={open} onOpenChange={setOpen}>
			<ModalTrigger asChild>{children}</ModalTrigger>
			<ModalContent
				className="p-1"
				style={{
					backgroundColor: 'var(--theme-bg-primary)',
					borderColor: 'var(--theme-border-secondary)'
				}}>
				<ModalTitle className="sr-only">Search</ModalTitle>
				<Command
					className="rounded-md md:border"
					style={{
						backgroundColor: 'var(--theme-bg-primary)',
						borderColor: 'var(--theme-border-primary)'
					}}>
					<CommandInput
						className={cn(
							'placeholder:text-muted-foreground flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50 ring-0 focus-visible:ring-0'
						)}
						style={{ color: 'var(--theme-text-primary)' }}
						placeholder="Search..."
						value={query}
						onValueChange={setQuery} />
					<CommandList className="max-h-[380px] min-h-[380px] px-2 md:px-0">
						<CommandEmpty className="flex min-h-[280px] flex-col items-center justify-center">
							<SearchIcon className="mb-2 size-6" style={{ color: 'var(--theme-text-tertiary)' }} />
							<p className="mb-1 text-xs" style={{ color: 'var(--theme-text-tertiary)' }}>
								No commands found for "{query}"
							</p>
							<Button onClick={() => setQuery('')} variant="ghost">
								Clear search
							</Button>
						</CommandEmpty>
						<CommandGroup>
							{data.map((item, i) => {
								return (
									<CommandItem
										key={i}
										className="flex cursor-pointer items-center gap-3"
										style={{ color: 'var(--theme-text-primary)' }}
										value={item.title}
										onSelect={() => setOpen(false)}>
										{item.icon && <item.icon className="size-5" />}
										<div className="flex flex-col">
											<p className="max-w-[250px] truncate text-sm font-medium">
												{item.title}
											</p>
											<p className="text-xs" style={{ color: 'var(--theme-text-tertiary)' }}>
												{item.description}
											</p>
										</div>
										<p className="text-muted-foreground ml-auto text-xs">
											{item.category}
										</p>
									</CommandItem>
								);
							})}
						</CommandGroup>
					</CommandList>
				</Command>
			</ModalContent>
		</Modal>
	);
}