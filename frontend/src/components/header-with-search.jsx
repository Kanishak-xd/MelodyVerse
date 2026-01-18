import React from 'react';
import { MenuIcon, SearchIcon, LogOut, User as UserIcon, Settings } from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SearchModal } from '@/components/search-modal';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Header() {
	const [open, setOpen] = React.useState(false);
	const { user, isAuthenticated, logout } = useAuth();
	const { theme } = useTheme();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	const links = [
		{
			label: 'Pricing',
			href: '#',
		},
		{
			label: 'Support',
			href: '#',
		},
	];

	return (
		<header
			className={cn(
				'sticky top-0 z-50 w-full border-b backdrop-blur-lg')}
			style={{
				backgroundColor: 'var(--theme-bg-secondary)',
				borderColor: 'var(--theme-border-primary)',
				opacity: 0.95
			}}>
			<nav
				role="navigation"
				aria-label="Main navigation"
				className="mx-auto flex h-14 w-full max-w-8xl items-center justify-between px-2! sm:px-4!">
				<Link to="/"
					aria-label="MelodyVerse home"
					className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 duration-100">
					<p className="text-lg font-bold" style={{ color: 'var(--theme-text-primary)' }}>MelodyVerse</p>
				</Link>
				<div className="flex items-center gap-2 sm:gap-4 xl:gap-6">
					{isAuthenticated ? (
						<div className="hidden lg:flex items-center gap-3">
							{links.map((link) => (
								<a
									className={buttonVariants({ variant: 'ghost' })}
									style={{ color: 'var(--theme-text-primary)' }}
									href={link.href}>
									{link.label}
								</a>
							))}
							<div className="flex items-center gap-2 px-3 py-1.5">
								<Avatar className="h-7 w-7">
									<AvatarImage src={user?.profilePicture} alt={user?.username || user?.email} />
									<AvatarFallback style={{ backgroundColor: 'var(--theme-avatar-bg)' }}>
										<UserIcon className="h-4 w-4" style={{ color: 'var(--theme-avatar-icon)' }} />
									</AvatarFallback>
								</Avatar>
								<span className="text-sm font-medium" style={{ color: 'var(--theme-text-primary)' }}>
									{user?.username || user?.email}
								</span>
							</div>
							<Button
								variant="outline"
								size="sm"
								onClick={handleLogout}
								aria-label="Log out of your account"
								style={{
									backgroundColor: 'var(--theme-button-bg)',
									borderColor: 'var(--theme-button-border)',
									color: 'var(--theme-button-text)'
								}}
								className="flex py-4.25 items-center gap-2 cursor-pointer theme-button-hover">
								<LogOut className="h-4 w-4" aria-hidden="true" />
								Logout
							</Button>
						</div>
					) : (
						<div className="hidden items-center gap-6 lg:flex">
							{links.map((link) => (
								<a
									className={buttonVariants({ variant: 'ghost' })}
									style={{ color: 'var(--theme-text-primary)' }}
									href={link.href}>
									{link.label}
								</a>
							))}
							<Button asChild
								style={{
									backgroundColor: 'var(--theme-button-bg)',
									borderColor: 'var(--theme-button-border)',
									color: 'var(--theme-button-text)'
								}}
								className="cursor-pointer theme-button-hover">
								<Link to="/signup">Sign up</Link>
							</Button>
							<Button asChild className="bg-black text-white hover:bg-neutral-800 cursor-pointer">
								<Link to="/login">Log in</Link>
							</Button>
						</div>
					)}
					<SearchModal data={blogs}>
						<Button variant="outline"
							aria-label="Search"
							style={{
								backgroundColor: 'var(--theme-button-bg)',
								borderColor: 'var(--theme-button-border)',
								color: 'var(--theme-button-text)'
							}}
							className="relative size-9 cursor-pointer p-0 xl:h-9 xl:w-60 xl:justify-between xl:px-2! xl:py-1 theme-button-hover">
							<span className="hidden xl:inline-flex">Search...</span>
							<span className="sr-only">Search</span>
							<SearchIcon className="size-4" aria-hidden="true" />
						</Button>
					</SearchModal>

					{isAuthenticated && (
						<Link to="/settings">
							<Button
								size="icon"
								aria-label="Settings"
								style={{
									backgroundColor: 'var(--theme-button-bg)',
									borderColor: 'var(--theme-button-border)'
								}}
								className="size-9 cursor-pointer p-0 theme-button-hover">
								<Settings className="size-4" aria-hidden="true" style={{ color: 'var(--theme-button-text)' }} />
							</Button>
						</Link>
					)}

					<Sheet open={open} onOpenChange={setOpen}>
						<Button
							size="icon"
							variant="outline"
							onClick={() => setOpen(!open)}
							aria-label={open ? "Close menu" : "Open menu"}
							aria-expanded={open}
							className="lg:hidden">
							<MenuIcon className="size-4" aria-hidden="true" />
						</Button>
						<SheetContent
							className="gap-0 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80"
							style={{ backgroundColor: 'var(--theme-bg-secondary)', borderColor: 'var(--theme-border-primary)' }}
							showClose={false}
							side="left">
							<div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
								{links.map((link) => (
									<a
										className={buttonVariants({
											variant: 'ghost',
											className: 'justify-start',
										})}
										href={link.href}>
										{link.label}
									</a>
								))}
							</div>
							<SheetFooter className="border-t" style={{ borderColor: 'var(--theme-border-primary)' }}>
								{isAuthenticated ? (
									<div className="flex flex-col gap-3 w-full">
										<div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-primary)' }}>
											<Avatar className="h-10 w-10">
												<AvatarImage src={user?.profilePicture} alt={user?.username || user?.email} />
												<AvatarFallback style={{ backgroundColor: 'var(--theme-avatar-bg)' }}>
													<UserIcon className="h-5 w-5" style={{ color: 'var(--theme-avatar-icon)' }} />
												</AvatarFallback>
											</Avatar>
											<div className="flex-1">
												<p className="text-sm font-medium" style={{ color: 'var(--theme-text-primary)' }}>
													{user?.username || user?.email}
												</p>
												<p className="text-xs" style={{ color: 'var(--theme-text-tertiary)' }}>
													{user?.email}
												</p>
											</div>
										</div>
										<Button
											variant="outline"
											onClick={handleLogout}
											style={{
												backgroundColor: 'var(--theme-button-bg)',
												borderColor: 'var(--theme-button-border)',
												color: 'var(--theme-button-text)'
											}}
											className="w-full flex items-center justify-center gap-2 cursor-pointer theme-button-hover">
											<LogOut className="h-4 w-4" />
											Logout
										</Button>
									</div>
								) : (
									<>
										<Button asChild
											style={{
												backgroundColor: 'var(--theme-button-bg)',
												borderColor: 'var(--theme-button-border)',
												color: 'var(--theme-button-text)'
											}}
											className="hover:bg-neutral-300 cursor-pointer shadow-md border theme-button-hover" onClick={() => setOpen(false)}>
											<Link to="/signup">Sign up</Link>
										</Button>
										<Button asChild className="bg-black text-white hover:bg-neutral-800 cursor-pointer" onClick={() => setOpen(false)}>
											<Link to="/login">Log in</Link>
										</Button>
									</>
								)}
							</SheetFooter>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}

const blogs = [
	{
		id: 'blog-1',
		title: 'The Future of Web Dev',
		description: 'A quick look at upcoming web technologies.',
		category: 'Web Dev',
	},
	{
		id: 'blog-2',
		title: 'Minimalist Design Tips',
		description: 'Learn how less can often be more in UI design.',
		category: 'Design',
	},
	{
		id: 'blog-3',
		title: 'Boosting Page Speed',
		description: 'Simple tricks to make your site load faster.',
		category: 'Performance',
	},
	{
		id: 'blog-4',
		title: 'Intro to TypeScript',
		description: 'Why TypeScript makes JavaScript safer and clearer.',
		category: 'Programming',
	},
	{
		id: 'blog-5',
		title: 'Dark Mode Design',
		description: 'Best practices for building a dark theme UI.',
		category: 'Design',
	},
	{
		id: 'blog-6',
		title: 'Understanding APIs',
		description: 'Breaking down REST and GraphQL for beginners.',
		category: 'Backend',
	},
	{
		id: 'blog-7',
		title: 'CSS Grid Basics',
		description: 'A quick guide to building layouts with CSS Grid.',
		category: 'Frontend',
	},
	{
		id: 'blog-8',
		title: 'React State Management',
		description: 'Exploring useState, Redux, and other options.',
		category: 'Frontend',
	},
	{
		id: 'blog-9',
		title: 'SEO in 2025',
		description: 'Trends and tips to rank higher on Google.',
		category: 'SEO',
	},
	{
		id: 'blog-10',
		title: 'Debugging Like a Pro',
		description: 'Tools and techniques to fix bugs faster.',
		category: 'Programming',
	},
];
