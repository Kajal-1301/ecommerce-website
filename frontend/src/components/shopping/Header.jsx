import { HousePlug, LogOut, Menu, ShoppingCart, UserCog } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { shoppingViewHeaderMenuItems } from "@/config";
import { logoutUser } from "@/store/auth-Slice";
import { fetchCartItems } from "@/store/shop/cart-slice";
import UserCartWrapper from "./CartWrapper";

import { Label } from "../ui/label";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Search } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";

function MenuItems() {

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  function handleNavigate(getCurrentMenuItem) {
    const currentFilter =
      getCurrentMenuItem.id !== "home" &&
      getCurrentMenuItem.id !== "products" &&
      getCurrentMenuItem.id !== "search";

    if (location.pathname.includes("listing") && currentFilter) {
      setSearchParams({
        category: getCurrentMenuItem.id,
      });
    } else {
      const path = currentFilter
        ? `${getCurrentMenuItem.path}?category=${getCurrentMenuItem.id}`
        : getCurrentMenuItem.path;

      navigate(path);
    }
  }

  return (
    <nav className="flex flex-col mb-3 lg:mb-0 lg:items-center gap-6 lg:flex-row">
      {shoppingViewHeaderMenuItems.map((menuItem) => (
        <Label
          onClick={() => handleNavigate(menuItem)}
          key={menuItem.id}
          className="relative flex items-center text-sm font-medium cursor-pointer
      text-gray-700 hover:text-black transition-colors duration-300
      after:absolute after:left-0 after:-bottom-1 after:h-0.5
      after:w-0 after:bg-black after:transition-all after:duration-300
      hover:after:w-full"
        >
          {menuItem.id === "search" ? (
            <Search className="w-5 h-5 hover:scale-110 transition-transform duration-300" />
          ) : (
            menuItem.label
          )}
        </Label>
      ))}
    </nav>
  )
}

function HeaderRightContent({ user, cartItems, onLogout }) {
  const navigate = useNavigate();
  const [openCartSheet, setOpenCartSheet] = useState(false);

  return (

    <div className="flex flex-row items-center gap-3">

      {user && (
        <Sheet
          open={openCartSheet}
          onOpenChange={setOpenCartSheet}
        >
          <Button
            onClick={() => setOpenCartSheet(true)}
            variant="outline"
            size="icon"
            className="relative"
          >
            <ShoppingCart className="w-6 h-6" />

            <span className="absolute -top-1.25 right-0.5 font-bold text-sm">
              {cartItems?.items?.length || 0}
            </span>

            <span className="sr-only">User cart</span>
          </Button>

          <UserCartWrapper
            setOpenCartSheet={setOpenCartSheet}
            cartItems={cartItems?.items || []}
          />
        </Sheet>
      )}

      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button type="button" className="rounded-full outline-none">
                <Avatar className="bg-black cursor-pointer">
                  <AvatarFallback className="bg-black text-white font-extrabold">
                    {user?.userName?.[0]?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </button>
            }
          />

          <DropdownMenuContent
            side="bottom"
            align="start"
            className="w-56 max-w-[calc(100vw-2rem)]"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                Logged in as {user?.userName || user?.email}
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={() => navigate("/shop/account")}>
              <UserCog className="mr-2 h-4 w-4" />
              Account
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={onLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/auth/login")}
            className="transition-all duration-300 hover:scale-103 hover:bg-black hover:text-white hover:border-black hover:shadow-md"
          >
            Login
          </Button>

          <Button
            onClick={() => navigate("/auth/signup")}
            className="transition-all duration-300 hover:scale-103 hover:bg-gray-800 hover:shadow-lg"
          >
            Sign Up
          </Button>
        </div>
      )}

    </div>

  );
}


const ShoppingHeader = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      dispatch(fetchCartItems(user.id));
    }
  }, [dispatch, isAuthenticated, user?.id]);

  function handleLogout() {
    dispatch(logoutUser());
    navigate("/auth/login");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">

        {/* Logo */}
        <Link to="/shop/home" className="flex items-center gap-2">
          <HousePlug className="h-6 w-6" />
          <span className="font-bold">Ecommerce</span>
        </Link>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle header menu</span>
              </Button>
            }
          />

          <SheetContent
            side="left"
            className="w-[85vw] max-w-70 p-5 overflow-y-auto"
          >
            <div className="flex flex-col gap-8 mt-6">

              {/* Navigation */}
              <div className="w-full">
                <MenuItems />
              </div>

              {/* User and cart section */}
              <div className="w-full border-t pt-5">
                <HeaderRightContent
                  user={isAuthenticated ? user : null}
                  cartItems={cartItems}
                  onLogout={handleLogout}
                />
              </div>

            </div>
          </SheetContent>
        </Sheet>

        {/* Desktop Navigation */}
        <div className="hidden lg:block">
          <MenuItems />
        </div>

        {/* Desktop User Section */}
        <div className="hidden lg:block">
          <HeaderRightContent
            user={isAuthenticated ? user : null}
            cartItems={cartItems}
            onLogout={handleLogout}
          />
        </div>

      </div>
    </header>
  );
};

export default ShoppingHeader;