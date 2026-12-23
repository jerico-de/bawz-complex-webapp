import { Menu, ShoppingBag } from "lucide-react"
import { useState } from "react"
import { Link, NavLink, Outlet } from "react-router-dom"
import { Logo } from "@/components/brand/Logo"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { roleHome, useAuth } from "@/features/auth/auth-context"
import { cn } from "@/lib/utils"
import { publicNav } from "./nav"
import { useCart } from "@/features/cart/cart-context"
import { CartSheet } from "@/features/cart/CartSheet"

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn("text-sm transition-colors hover:text-foreground", isActive ? "text-foreground" : "text-muted-foreground")

export function PublicLayout() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)

  const cart = useCart()  

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
          <Link to="/" aria-label="Bawz Complex home">
            <Logo />
          </Link>

          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label="Main"
          >
            {publicNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">

            {/* Cart button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label={`Cart, ${cart.count} item${cart.count === 1 ? "" : "s"}`}
              onClick={() => cart.setOpen(true)}
            >
              <ShoppingBag />
              {cart.count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-brand text-[10px] font-semibold text-brand-foreground">
                  {cart.count}
                </span>
              )}
            </Button>

            {/* Login / My account */}
            {user ? (
              <Button
                variant="outline"
                size="sm"
                render={<Link to={roleHome[user.role]} />}
              >
                My account
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                render={<Link to="/login" />}
              >
                Log in
              </Button>
            )}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  >
                    <Menu />
                  </Button>
                }
              />

              <SheetContent side="right" className="w-72">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation
                </SheetDescription>

                <nav
                  className="mt-10 flex flex-col gap-4 px-4"
                  aria-label="Mobile"
                >
                  {publicNav.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={linkClass}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t py-8 text-sm text-muted-foreground">
        <div className="mx-auto max-w-6xl px-4">
          Bawz Complex · Quezon City, Philippines
        </div>
      </footer>

      {/* Cart sidebar */}
      <CartSheet />
    </div>
  )
}