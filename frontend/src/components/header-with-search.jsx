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
				'sticky top-0 z-50 w-full border-b backdrop-blur-lg',
				'bg-background/95 supports-backdrop-filter:bg-background/80'
			)}
			style={{
				borderColor: 'var(--theme-border-primary)'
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
									className={buttonVariants({ variant: 'ghost' }) + " theme-link-hover"}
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
								className="flex py-4.25 items-center gap-2 cursor-pointer theme-logout-hover-bg">
								<LogOut className="h-4 w-4" aria-hidden="true" />
								Logout
							</Button>
						</div>
					) : (
						<div className="hidden items-center gap-6 lg:flex">
							{links.map((link) => (
								<a
									className={buttonVariants({ variant: 'ghost' }) + " theme-link-hover"}
									style={{ color: 'var(--theme-text-primary)' }}
									href={link.href}>
									{link.label}
								</a>
							))}
							<Button asChild
								style={{
									backgroundColor: 'var(--theme-navbar-signup-bg)',
									borderColor: 'var(--theme-button-border)',
									color: 'var(--theme-navbar-signup-text)',
									'--theme-button-hover-bg': 'var(--theme-navbar-signup-hover-bg)',
									'--theme-button-hover-text': 'var(--theme-navbar-signup-hover-text)'
								}}
								className="cursor-pointer theme-button-hover-bg">
								<Link to="/signup">Sign up</Link>
							</Button>
							<Button asChild
								style={{
									backgroundColor: 'var(--theme-navbar-login-bg)',
									color: 'var(--theme-navbar-login-text)',
									'--theme-button-hover-bg': 'var(--theme-navbar-login-hover-bg)',
									'--theme-button-hover-text': 'var(--theme-navbar-login-hover-text)'
								}}
								className="cursor-pointer theme-button-hover-bg">
								<Link to="/login">Log in</Link>
							</Button>
						</div>
					)}
					<SearchModal data={musicData}>
						<Button variant="outline"
							aria-label="Search"
							style={{
								backgroundColor: 'var(--theme-button-bg)',
								borderColor: 'var(--theme-button-border)',
								color: 'var(--theme-button-text)'
							}}
							className="relative size-9 cursor-pointer p-0 xl:h-9 xl:w-60 xl:justify-between xl:px-2! xl:py-1 theme-button-hover-bg">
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
								className="size-9 cursor-pointer p-0 theme-button-hover-bg">
								<Settings className="size-4" aria-hidden="true" />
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
											className="w-full flex items-center justify-center theme-logout-hover-bg gap-2 cursor-pointer">
											<LogOut className="h-4 w-4" />
											Logout
										</Button>
									</div>
								) : (
									<>
										<Button asChild
											style={{
												backgroundColor: 'var(--theme-navbar-signup-bg)',
												borderColor: 'var(--theme-button-border)',
												color: 'var(--theme-navbar-signup-text)',
												'--theme-button-hover-bg': 'var(--theme-navbar-signup-hover-bg)',
												'--theme-button-hover-text': 'var(--theme-navbar-signup-hover-text)'
											}}
											className="cursor-pointer shadow-md border theme-button-hover-bg" onClick={() => setOpen(false)}>
											<Link to="/signup">Sign up</Link>
										</Button>
										<Button asChild
											style={{
												backgroundColor: 'var(--theme-navbar-login-bg)',
												color: 'var(--theme-navbar-login-text)',
												'--theme-button-hover-bg': 'var(--theme-navbar-login-hover-bg)',
												'--theme-button-hover-text': 'var(--theme-navbar-login-hover-text)'
											}}
											className="cursor-pointer border theme-button-hover-bg" onClick={() => setOpen(false)}>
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

const musicData = [
	{
		id: 'song-1',
		title: 'Blinding Lights',
		description: 'The Weeknd • After Hours',
		category: 'Song',
	},
	{
		id: 'song-2',
		title: 'Midnight City',
		description: 'M83 • Hurry Up, We\'re Dreaming',
		category: 'Song',
	},
	{
		id: 'song-3',
		title: 'Instant Destiny',
		description: 'Tame Impala • The Slow Rush',
		category: 'Song',
	},
	{
		id: 'artist-1',
		title: 'The Weeknd',
		description: 'Artist • 85.4M Monthly Listeners',
		category: 'Artist',
	},
	{
		id: 'artist-2',
		title: 'Tame Impala',
		description: 'Artist • 22.1M Monthly Listeners',
		category: 'Artist',
	},
	{
		id: 'album-1',
		title: 'After Hours',
		description: 'The Weeknd • 2020',
		category: 'Album',
	},
	{
		id: 'album-2',
		title: 'The Slow Rush',
		description: 'Tame Impala • 2020',
		category: 'Album',
	},
	{
		id: 'song-4',
		title: 'Heat Waves',
		description: 'Glass Animals • Dreamland',
		category: 'Song',
	},
	{
		id: 'song-5',
		title: 'Levitating',
		description: 'Dua Lipa • Future Nostalgia',
		category: 'Song',
	},
	{
		id: 'song-6',
		title: 'Save Your Tears',
		description: 'The Weeknd • After Hours',
		category: 'Song',
	},
];
